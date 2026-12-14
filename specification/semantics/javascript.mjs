// Static 1.0 declaration interpreter. No host, provider, credentials or effects.
import { readFileSync } from 'node:fs';
import { createReader, summary } from '../../scripts/specification/reader.mjs';

const fields = JSON.parse(readFileSync(new URL('./fields.json', import.meta.url)));
const reader = createReader();
const compare = (a, b) => a < b ? -1 : a > b ? 1 : 0;
export function at(value, segments, pointer = '') {
  if (!segments.length) return [{ value, path: pointer }];
  const [key, ...tail] = segments;
  if (key === '*') return Array.isArray(value) ? value.flatMap((v, i) => at(v, tail, `${pointer}/${i}`)) : [];
  return value && typeof value === 'object' && Object.hasOwn(value, key) ? at(value[key], tail, `${pointer}/${key}`) : [];
}

export function validateSources(sources, { effective = false } = {}) {
  const parsed = reader.readSources(sources);
  if (!parsed.schemaValid) return { ...summary(parsed), semantic: 'not-evaluated', runtime: 'not-run' };
  const diagnostics = [], unsupported = [], resources = [], references = [], index = new Map();
  const documents = parsed.documents, actorMode = documents.some(d => d.value.kind === 'ActorSet');
  const add = (code, record, suffix = '') => diagnostics.push({ code, severity: 'error', source: record?.source ?? null, path: record ? record.path + suffix : null });
  const exclude = (code, record, suffix = '') => unsupported.push({ code, severity: 'error', source: record.source, path: record.path + suffix });
  if (documents.some(d => d.value.specVersion !== '1.0')) {
    return { status: 'unsupported', claim: 'NF-SEMANTIC', semantic: 'unsupported', executionAuthorized: false,
      runtime: 'not-run', diagnostics: [{ code: 'NF-UNSUPPORTED-SEMANTIC-DIALECT', severity: 'error', source: null, path: null }] };
  }
  const key = (kind, scope, id) => JSON.stringify([kind, scope, id]);
  const insert = (kind, scope, id, row) => {
    const k = key(kind, scope, id), bucket = index.get(k) ?? [];
    bucket.push(row); index.set(k, bucket);
  };
  for (const document of documents) for (const rule of fields.resources) {
    if (rule.document !== document.value.kind) continue;
    for (const item of at(document.value, rule.path)) {
      const scope = rule.scope === 'workflow' ? document.value.workflow.id : rule.scope === 'prompt-set'
        ? at(document.value, item.path.split('/').slice(1, 3))[0].value.id : null;
      resources.push({ source: document.source, path: item.path, value: item.value, kind: rule.namespace, scope, id: item.value[rule.identity] });
    }
  }
  if (resources.length > 1000) return { status: 'invalid', claim: 'NF-SEMANTIC', semantic: 'failed', runtime: 'not-run', executionAuthorized: false,
    diagnostics: [{ code: 'NF-SEMANTIC-LIMIT', severity: 'error', source: null, path: null }] };
  resources.sort((a, b) => compare(a.source, b.source) || compare(a.path, b.path));
  for (const row of resources) insert(row.kind, row.scope, row.id, row);
  for (const bucket of index.values()) if (bucket.length > 1) for (const row of bucket) add('NF-DUPLICATE-IDENTITY', row);
  const participantKinds = actorMode ? ['actor'] : ['legacy-human', 'agent'];
  const lookup = (kind, id, scope = null) => {
    const buckets = (kind === 'participant' ? participantKinds : [kind]).map(k => index.get(key(k, scope, id)) ?? []);
    const matches = buckets.flat();
    // Legacy participant membership is the documented union of names, not an
    // ActorSet bridge or human-authentication claim. Preserve within-kind duplicates.
    return kind === 'participant' && !actorMode && buckets.every(b => b.length <= 1) ? matches.slice(0, 1) : matches;
  };
  const one = (kind, id, scope = null) => { const matches = lookup(kind, id, scope); return matches.length === 1 ? matches[0] : null; };
  for (const row of resources) for (const rule of fields.references) {
    if (rule.owner !== row.kind || (!actorMode && row.kind === 'project' && rule.path[0] === 'maintainers')) continue;
    for (const item of at(row.value, rule.path, row.path)) references.push({ row, rule, ...item });
  }
  if (references.length > 4000) add('NF-SEMANTIC-LIMIT');
  else for (const ref of references) {
    const { row, rule, value } = ref;
    let target = rule.target, id = value, scope = ['workflow-stage', 'workflow-step'].includes(target) ? row.kind === 'workflow' ? row.id : row.scope : null;
    if (rule.shape !== 'scalar') {
      id = value?.id;
      if (rule.shape === 'target') {
        target = value?.kind;
        scope = value?.scope?.id ?? null;
        if (['workflow-stage', 'workflow-step'].includes(target)) {
          if (value?.scope?.kind !== 'workflow' || !one('workflow', scope)) { add('NF-REFERENCE-SCOPE', { ...row, path: ref.path }); continue; }
        } else if (value?.scope !== undefined) { add('NF-REFERENCE-SCOPE', { ...row, path: ref.path }); continue; }
      } else if (value?.kind !== target || value?.scope !== undefined) {
        add('NF-REFERENCE-KIND-OR-SCOPE', { ...row, path: ref.path }); continue;
      }
    }
    const matches = lookup(target, id, scope);
    ref.target = matches.length === 1 ? matches[0] : null;
    if (!matches.length) add('NF-REFERENCE-MISSING', { ...row, path: ref.path });
    else if (matches.length > 1) add('NF-REFERENCE-AMBIGUOUS', { ...row, path: ref.path });
  }
  // Graph algorithms operate on declared identities; missing/ambiguous targets
  // cannot supply edges or downstream eligibility conclusions.
  function acyclic(nodes, links, location) {
    const adjacency = new Map(nodes.map(n => [n, new Set()]));
    for (const [from, to] of links) if (adjacency.has(from) && adjacency.has(to)) adjacency.get(from).add(to);
    const color = new Map(); let cycle = false;
    function visit(node) {
      if (color.get(node) === 1) { cycle = true; return; }
      if (color.has(node)) return;
      color.set(node, 1); for (const next of adjacency.get(node)) visit(next); color.set(node, 2);
    }
    for (const node of nodes) visit(node);
    if (cycle) add('NF-GRAPH-CYCLE', location);
    return { nodes: nodes.length, edges: [...adjacency.values()].reduce((n, targets) => n + targets.size, 0), acyclic: !cycle };
  }
  const byKind = kind => resources.filter(r => r.kind === kind);
  const graphResults = [];
  for (const [kind, field, rootPath] of [['task', 'dependsOn', '/tasks'], ['actor', null, '/actors']]) {
    const nodes = byKind(kind), links = references.filter(r => r.row.kind === kind && (field ? r.rule.path[0] === field : ['operatedBy', 'representedBy'].includes(r.rule.path[0])) && r.target).map(r => [r.target, r.row]);
    if (nodes.length) graphResults.push({ kind, ...acyclic(nodes, links, { ...nodes[0], path: rootPath }) });
  }
  for (const workflow of byKind('workflow')) {
    const nodes = byKind('workflow-step').filter(r => r.scope === workflow.id), links = [];
    for (const ref of references.filter(r => r.target && r.rule.target === 'workflow-step')) {
      if (ref.row.kind === 'workflow-step' && ref.row.scope === workflow.id) links.push([ref.target, ref.row]);
    }
    for (const edge of workflow.value.dependencies ?? []) {
      const from = one('workflow-step', edge.from, workflow.id), to = one('workflow-step', edge.to, workflow.id);
      if (from && to) links.push([from, to]);
    }
    graphResults.push({ kind: 'workflow-step', source: workflow.source, ...acyclic(nodes, links, workflow) });
  }
  for (const kind of ['agent-definition', 'prompt-set', 'retrieval-profile']) {
    const nodes = byKind(kind), links = [];
    for (const ref of references.filter(r => r.row.kind === kind && r.rule.target === kind && r.target)) {
      if (kind === 'agent-definition' && ref.row.value.agentRef !== ref.target.value.agentRef) add('NF-REPLACEMENT-OWNER', { ...ref.row, path: ref.path });
      links.push([ref.target, ref.row]);
    }
    if (nodes.length) graphResults.push({ kind: `${kind}-replacement`, ...acyclic(nodes, links, { ...nodes[0], path: nodes[0].path.split('/').slice(0, 2).join('/') }) });
  }
  const bridges = new Map();
  for (const row of byKind('actor').filter(r => r.value.kind === 'agent')) {
    const target = one('agent', row.value.agentRef.id);
    if (!target) continue;
    if (bridges.has(target)) { add('NF-DUPLICATE-BRIDGE', row, '/agentRef'); add('NF-DUPLICATE-BRIDGE', bridges.get(target), '/agentRef'); }
    bridges.set(target, row);
  }
  if (actorMode) for (const agent of byKind('agent')) if (!bridges.has(agent)) add('NF-MISSING-BRIDGE', agent);
  // Cache completed actors for this validation only. Shared DAG branches must
  // not be expanded once per path; the active set still refuses back edges.
  const humanResults = new Map(), humanActive = new Set();
  function human(row) {
    if (!row || humanActive.has(row)) return false;
    if (humanResults.has(row)) return humanResults.get(row);
    let result = false;
    if (row.value.kind === 'human') result = true;
    else if (row.value.kind === 'authority' && row.value.representedBy?.length) {
      humanActive.add(row);
      // Evaluate every representative, including branches after a bad one.
      const branches = row.value.representedBy.map(ref => human(one('actor', ref.id)));
      humanActive.delete(row);
      result = branches.every(Boolean);
    }
    humanResults.set(row, result);
    return result;
  }
  for (const ref of references.filter(r => r.rule.path.join('.') === 'policies.humanOverride.authorities.*')) {
    if (!actorMode) add('NF-AUTHORITY-ACTORSET-REQUIRED', { ...ref.row, path: ref.path });
    else if (ref.target && !human(ref.target)) add('NF-AUTHORITY-NOT-HUMAN', { ...ref.row, path: ref.path });
  }
  for (const row of byKind('prompt')) if (row.value.appliesTo?.length) exclude('NF-UNSUPPORTED-PROMPT-TARGET', row, '/appliesTo');
  for (const row of byKind('approval-gate')) if (row.value.appliesTo?.length) exclude('NF-UNSUPPORTED-LEGACY-GATE-BINDING', row, '/appliesTo');
  const selections = [];
  for (const agent of byKind('agent')) {
    const active = byKind('agent-definition').filter(r => r.value.agentRef === agent.id && r.value.status === 'active');
    if (active.length > 1 || (effective && !active.length)) add('NF-EFFECTIVE-SELECTION', agent);
    selections.push({ source: agent.source, path: agent.path, state: active.length === 1 ? 'declaration-only' : active.length ? 'ambiguous' : 'no-active-definition', runtimeEligibility: 'not-evaluated' });
  }
  for (const definition of byKind('agent-definition').filter(r => r.value.status === 'active')) {
    if (Object.hasOwn(definition.value, 'scope') || Object.hasOwn(definition.value, 'activationScope')) exclude('NF-UNSUPPORTED-SCOPED-ACTIVATION', definition);
    for (const [field, kind] of [['modelProfileRef', 'model-profile'], ['promptSetRef', 'prompt-set'], ['retrievalProfileRef', 'retrieval-profile']]) {
      const resource = one(kind, definition.value.components[field]);
      if (!resource) continue;
      if (['prompt-set', 'retrieval-profile'].includes(kind) && resource.value.status !== 'active') add('NF-COMPONENT-INELIGIBLE', definition, '/components/' + field);
      if (resource.value.review?.required === true) {
        if (kind === 'prompt-set' && resource.value.review.safetyReviewStatus !== 'approved') add('NF-COMPONENT-REVIEW', definition, '/components/' + field);
        else if (kind !== 'prompt-set') exclude('NF-UNSUPPORTED-COMPONENT-REVIEW', definition, '/components/' + field);
      }
    }
    for (const id of definition.value.components.extensionRefs) {
      const extension = one('extension', id);
      if (extension && ['deprecated', 'removed'].includes(extension.value.lifecycle)) add('NF-COMPONENT-INELIGIBLE', definition, '/components/extensionRefs');
    }
  }
  const sorted = rows => [...new Map(rows.map(d => [JSON.stringify(d), d])).values()].sort((a, b) => compare(a.source ?? '', b.source ?? '') || compare(a.path ?? '', b.path ?? '') || compare(a.code, b.code));
  const all = sorted([...diagnostics, ...unsupported]);
  return { status: diagnostics.length ? 'invalid' : unsupported.length ? 'unsupported' : 'semantic-valid', claim: 'NF-SEMANTIC',
    semantic: diagnostics.length ? 'failed' : unsupported.length ? 'unsupported' : 'passed-scoped', schemaValid: true,
    executionAuthorized: false, runtime: 'not-run', diagnostics: all.slice(0, 200), truncated: all.length > 200,
    resources: resources.length, references: references.length, graphs: graphResults, selections,
    scope: '1.0 static declarations, exact references, graph and declared authority; no authenticated approval, dynamic provider eligibility or enforcing runtime' };
}
