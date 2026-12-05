// A deliberately bounded authoring route, not a general semantic converter.
import { createReader, parseText, schemaTuple, sha256, summary } from './reader.mjs';
const keys = (value, allowed) => value && typeof value === 'object' && !Array.isArray(value)
  && Object.keys(value).every(key => allowed.includes(key));

export function minimalIdentityProfile(documents) {
  if (documents.length !== 2) return false;
  const project = documents.find(d => d.value.kind === 'Project')?.value;
  const agents = documents.find(d => d.value.kind === 'AgentSet')?.value;
  if (!project || !agents || !keys(project, ['specVersion', 'kind', 'metadata', 'project', 'manifests'])
    || !keys(project.project, ['id', 'displayName', 'description']) || !keys(project.metadata, ['project'])
    || !keys(project.manifests ?? {}, ['agents']) || !keys(agents, ['specVersion', 'kind', 'metadata', 'agents'])
    || !keys(agents.metadata, ['project'])) return false;
  const ids = new Set();
  for (const agent of agents.agents) {
    if (!keys(agent, ['id', 'displayName', 'role', 'description', 'responsibilities', 'skills']) || ids.has(agent.id)) return false;
    ids.add(agent.id);
  }
  return true;
}

export function prepareMigration(sources) {
  const reader = createReader(), before = reader.readSources(sources);
  if (!before.schemaValid) return { status: 'invalid-source', before: summary(before), executionAuthorized: false };
  if (before.documents.some(d => d.value.specVersion !== '0.1') || !minimalIdentityProfile(before.documents)) {
    return { status: 'unsupported', reason: 'outside-qualified-minimal-inert-identity-profile', executionAuthorized: false };
  }
  const afterSources = sources.map(({ source, text }) => {
    const parsed = parseText(text);
    parsed.document.set('specVersion', '1.0');
    return { source, text: parsed.document.toString() };
  });
  const after = reader.readSources(afterSources);
  if (!after.schemaValid || !minimalIdentityProfile(after.documents)) throw new Error('Target qualification failed');
  const tuple = schemaTuple();
  return {
    formatVersion: '1', status: 'prepared', profile: 'minimal-inert-identity',
    sourceTuple: { authoredVersion: '0.1', ...tuple }, targetTuple: { authoredVersion: '1.0', ...tuple },
    before: summary(before), after: summary(after),
    files: sources.map((entry, i) => ({ source: entry.source,
      originalBase64: Buffer.from(entry.text).toString('base64'), originalSha256: sha256(entry.text),
      targetBase64: Buffer.from(afterSources[i].text).toString('base64'), targetSha256: sha256(afterSources[i].text) })),
    semanticCoverage: 'minimal-inert-identity-only', fullSemanticConformance: false,
    executionAuthorized: false, externalEffectsUndone: false,
  };
}

export function restoreMigration(record) {
  if (!record || record.formatVersion !== '1' || record.status !== 'prepared' || !Array.isArray(record.files) || record.files.length !== 2) {
    throw new Error('Unsupported migration record');
  }
  const originals = record.files.map(file => {
    if (typeof file.originalBase64 !== 'string' || file.originalBase64.length > 1500000) throw new Error('Invalid original input');
    const bytes = Buffer.from(file.originalBase64, 'base64');
    if (bytes.toString('base64') !== file.originalBase64 || sha256(bytes) !== file.originalSha256) throw new Error('Original integrity failed');
    const text = bytes.toString('utf8');
    if (!Buffer.from(text).equals(bytes)) throw new Error('Non-UTF8 original');
    return { source: file.source, text };
  });
  // Rebuild every target and tuple with this exact tool. This rejects changed
  // schemas, locks, source names, target bytes or unsupported authority intent.
  const expected = prepareMigration(originals);
  if (JSON.stringify(expected) !== JSON.stringify(record)) throw new Error('Migration tuple or content changed');
  return { status: 'restored', sources: originals, executionAuthorized: false, externalEffectsUndone: false };
}
