// Extend the frozen two-document route without changing its record or reader.
import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { createReader, parseText, schemaTuple, sha256, summary } from '../specification/reader.mjs';
import { prepareMigration as preparePair, restoreMigration as restorePair } from '../specification/migration.mjs';
import { validateSources } from '../../specification/semantics/javascript.mjs';

const reader = createReader();
const only = (item, fields) => Object.keys(item).every(field => fields.includes(field));
const unsupported = reason => ({ status: 'unsupported', reason, executionAuthorized: false });
const digest = file => sha256(readFileSync(new URL(file, import.meta.url)));
const actorFields = ['id', 'kind', 'displayName', 'description', 'roles', 'responsibilities', 'skills'];
const agentFields = ['id', 'displayName', 'role', 'description', 'responsibilities', 'skills'];
const duplicates = rows => new Set(rows.map(row => row.id)).size !== rows.length;

// Classify by owning field. A provider feature and an agent capability are distinct.
function reviewReasons(documents) {
  const reasons = new Set();
  const agentKeys = ['permissions', 'capabilities', 'contextAccess', 'memoryAccess',
    'autonomyLevel', 'providerPreferences', 'extensions'];
  for (const {value} of documents) {
    if (value.kind === 'AgentSet') {
      agentKeys.forEach((key, index) => {
        if (value.agents.some(agent => Object.hasOwn(agent, key))) reasons.add('D0' + (index + 1));
      });
    }
    if (value.kind === 'Project' && value.project.approvalGates?.some(g => Object.hasOwn(g, 'appliesTo'))) reasons.add('D08');
    if (value.kind === 'ProviderSet') {
      if (value.providers.some(p => Object.hasOwn(p.constraints ?? {}, 'allowTrainingUse'))) reasons.add('D09');
      if (value.providers.some(p => Object.hasOwn(p, 'capabilities'))) reasons.add('D10');
    }
  }
  const project = documents.find(d => d.value.kind === 'Project').value;
  if (project.manifests?.workflow) reasons.add('workflow-review');
  if (documents.some(d => !['Project','ActorSet','AgentSet'].includes(d.value.kind))) reasons.add('additional-modules');
  if (project.project.policies || project.project.approvalGates || project.project.defaultAutonomy)
    reasons.add('policy-review');
  return [...reasons].sort();
}

// Recompute this relation in each dialect. Never infer a bridge from equal IDs.
function identity(documents) {
  const get = kind => documents.find(d => d.value.kind === kind)?.value;
  const project = get('Project'), actors = get('ActorSet').actors, agents = get('AgentSet')?.agents ?? [];
  const maintainers = project.project.maintainers ?? [];
  const lists = { Project:'project', ActorSet:'actors', AgentSet:'agents' };
  for (const {value} of documents) {
    const allowed = ['specVersion','kind','metadata',lists[value.kind]];
    if (value.kind === 'Project') allowed.push('manifests');
    if (!only(value, allowed) || !only(value.metadata, ['project','name'])) return null;
  }
  if (!only(project.project, ['id','displayName','description','license','maintainers']) ||
      !only(project.manifests ?? {}, ['actors','agents']) ||
      !project.manifests?.actors || (agents.length && !project.manifests.agents) ||
      !maintainers.every(m => only(m, ['id','name','role'])) ||
      !agents.every(a => only(a, agentFields)) ||
      duplicates(actors) || duplicates(agents) || duplicates(maintainers)) return null;

  const humans = new Set(), pending = new Set(agents.map(a => a.id)), bridges = [];
  for (const actor of actors) {
    if (actor.kind === 'human' && only(actor, actorFields)) humans.add(actor.id);
    else if (actor.kind === 'agent' && only(actor, [...actorFields,'agentRef']) &&
        actor.agentRef.kind === 'agent' && only(actor.agentRef, ['kind','id']) && pending.delete(actor.agentRef.id))
      bridges.push([actor.id, actor.agentRef.id]);
    else return null;
  }
  if (pending.size || !humans.size || maintainers.some(m => !humans.has(m.id))) return null;
  return { project: project.project.id, humans: [...humans], maintainers: maintainers.map(m => m.id), bridges };
}

// Reserve distinct file names even on case-insensitive targets.
function portable(sources) {
  const paths = sources.map(({source}) => source.toLowerCase());
  return paths.every(name => name.endsWith('.yaml') || name.endsWith('.yml')) &&
    paths.every((name,i) => name.split('/').every(part => !part.endsWith('.') &&
      !/^(?:con|prn|aux|nul|com[0-9]|lpt[0-9])(?:\.|$)/u.test(part)) &&
      !paths.some((other,j) => i !== j && (other === name || other.startsWith(name+'/'))));
}

function convert({source,text}) {
  const scalar = parseText(text).document.get('specVersion', true);
  const [start,end] = scalar.range;
  const token = text.slice(start,end);
  if (!['"0.1"', "'0.1'"].includes(token)) return null;
  return { source, text: text.slice(0,start) + token.replace('0.1','1.0') + text.slice(end) };
}

export function prepareMigration(sources) {
  const before = reader.readSources(sources);
  if (!before.schemaValid) return { status: 'invalid-source', before: summary(before), executionAuthorized: false };
  if (before.documents.some(d => d.value.specVersion !== '0.1')) return unsupported('source-version');
  const reasons = reviewReasons(before.documents);
  if (reasons.length) return {...unsupported(reasons[0]), reasons};
  if (sources.some(({text}) => !text.isWellFormed())) return unsupported('invalid-utf8');
  if (!before.documents.some(d => d.value.kind === 'ActorSet')) {
    const pair = preparePair(sources);
    return pair.status === 'prepared' ? pair : unsupported('outside-identity');
  }
  if (!portable(sources)) return unsupported('nonportable-path');
  const relation = identity(before.documents);
  if (!relation) return unsupported('outside-identity');
  const targets = sources.map(convert);
  if (targets.some(t => !t)) return unsupported('version-spelling');
  const after = reader.readSources(targets);
  if (!after.schemaValid || !isDeepStrictEqual(identity(after.documents), relation) ||
      !before.documents.every(({source,value}, i) => after.documents[i].source === source &&
        isDeepStrictEqual({...value, specVersion:'1.0'}, after.documents[i].value)) ||
      validateSources(targets).semantic !== 'passed-scoped') return unsupported('target-mismatch');

  const tuple = { ...schemaTuple(), authoringSha256:digest('./migration.mjs'), entrySha256:digest('./cli.mjs'),
    semanticsSha256:digest('../../specification/semantics/javascript.mjs'),
    fieldsSha256:digest('../../specification/semantics/fields.json') };
  return {
    formatVersion:'2', status:'prepared', profile:relation.bridges.length ? 'actor-team' : 'human-team',
    sourceTuple:{authoredVersion:'0.1', ...tuple}, targetTuple:{authoredVersion:'1.0', ...tuple},
    before:summary(before), after:summary(after), relation,
    files:sources.map(({source,text},i) => ({ source,
      originalBase64:Buffer.from(text).toString('base64'), originalSha256:sha256(text),
      targetBase64:Buffer.from(targets[i].text).toString('base64'), targetSha256:sha256(targets[i].text) })),
    semanticCoverage:'identity-both-dialects-and-scoped-target', fullSemanticConformance:false,
    executionAuthorized:false, externalEffectsUndone:false,
  };
}

export function restoreMigration(record) {
  if (record?.formatVersion === '1') return restorePair(record);
  if (record?.formatVersion !== '2' || record.status !== 'prepared' ||
      !Array.isArray(record.files) || ![2,3].includes(record.files.length)) throw Error('Unsupported record');
  const sources = record.files.map(({source,originalBase64}) => {
    if (typeof originalBase64 !== 'string' || originalBase64.length > 1500000) throw Error('Invalid original');
    return {source, text:Buffer.from(originalBase64,'base64').toString('utf8')};
  });
  // Rebuild every byte, digest, identity relation and tool binding before any write.
  if (!isDeepStrictEqual(prepareMigration(sources), record)) throw Error('Migration mismatch');
  return {status:'restored', sources, executionAuthorized:false, externalEffectsUndone:false};
}
