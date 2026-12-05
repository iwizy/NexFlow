// Source authoring reader. No network resolution, execution or permission grant.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { parseAllDocuments } from 'yaml';
import { compileSchemaRegistry } from '../lib/schema-validation.mjs';
import { sourceEntriesFromProject } from '../lib/manifest-discovery.mjs';

export const sha256 = value => createHash('sha256').update(value).digest('hex');
export const safeSource = value => typeof value === 'string' && value.length <= 240
  && /^[A-Za-z0-9._/-]+$/u.test(value) && !value.startsWith('/')
  && value.split('/').every(part => part && part !== '.' && part !== '..');
export const issue = (code, source = null, path = null) => ({ code, severity: 'error', source, path });
const read = relative => readFileSync(new URL(relative, import.meta.url));

export function schemaTuple() {
  const indexBytes = read('../../specification/1.0/index.json');
  const index = JSON.parse(indexBytes);
  return {
    sourceRevision: index.sourceRevision,
    indexSha256: sha256(indexBytes),
    readerSha256: sha256(read('./reader.mjs')),
    migrationSha256: sha256(read('./migration.mjs')),
    workspaceSha256: sha256(read('./workspace.mjs')),
    cliSha256: sha256(read('./cli.mjs')),
    schemaCompilerSha256: sha256(read('../lib/schema-validation.mjs')),
    discoverySha256: sha256(read('../lib/manifest-discovery.mjs')),
    lockSha256: sha256(read('../../package-lock.json')),
    buildNpmPinsSha256: sha256(read('../build-npm/pins.json')),
    buildNpmProvisionerSha256: sha256(read('../build-npm/provision.mjs')),
    schemas: index.schemas.map(row => ({ file: row.file, sourceSha256: row.sourceSha256, sha256: row.sha256 })),
  };
}

// Text is the only manifest input: no caller getters, schema injection or URLs.
export function parseText(text) {
  if (typeof text !== 'string' || Buffer.byteLength(text) > 1024 * 1024) return { error: 'NF-INPUT-LIMIT' };
  try {
    const docs = parseAllDocuments(text, { version: '1.2', uniqueKeys: true, stringKeys: true, logLevel: 'silent' });
    if (docs.length !== 1 || docs[0].errors.length || docs[0].warnings.length) return { error: 'NF-YAML' };
    const value = docs[0].toJS({ maxAliasCount: 0 });
    let nodes = 0;
    function bounded(item, depth = 0) {
      if (++nodes > 10000 || depth > 80) return false;
      if (item === null || typeof item === 'string' || typeof item === 'boolean') return true;
      if (typeof item === 'number') return Number.isFinite(item);
      return typeof item === 'object' && (Array.isArray(item) || Object.getPrototypeOf(item) === Object.prototype)
        && Object.values(item).every(child => bounded(child, depth + 1));
    }
    if (!value || Array.isArray(value) || typeof value !== 'object' || !bounded(value)) return { error: 'NF-YAML' };
    return { value, document: docs[0] };
  } catch { return { error: 'NF-YAML' }; }
}

export function createReader() {
  const index = JSON.parse(read('../../specification/1.0/index.json'));
  const registries = new Map();
  for (const version of ['0.1', '1.0']) {
    const schemas = index.schemas.map(row => {
      const bytes = read(version === '0.1' ? '../../schemas/' + row.file : '../../specification/1.0/' + row.file);
      if (sha256(bytes) !== (version === '0.1' ? row.sourceSha256 : row.sha256)) throw new Error('Schema integrity failed');
      const schema = JSON.parse(bytes);
      // Equivalent bounded compilation of the unchanged sourcePath pattern.
      if (schema.$defs?.sourcePath?.pattern === '.*\\S.*') schema.$defs.sourcePath.pattern = '\\S';
      return schema;
    });
    registries.set(version, compileSchemaRegistry(schemas));
  }
  function readSources(sources, { assembly = true } = {}) {
    const diagnostics = [], documents = [];
    const finish = () => ({
      status: diagnostics.length ? (diagnostics.every(d => d.code.startsWith('NF-UNSUPPORTED')) ? 'unsupported' : 'invalid') : 'schema-valid',
      claim: 'NF-SCHEMA', schemaValid: !diagnostics.length, executionAuthorized: false,
      checks: { schema: diagnostics.length ? 'failed-or-not-run' : 'passed', semantic: 'not-evaluated', runtime: 'not-run' },
      diagnostics: diagnostics.slice(0, 200), truncated: diagnostics.length > 200, documents,
    });
    if (!Array.isArray(sources) || Object.getPrototypeOf(sources) !== Array.prototype
      || Object.getOwnPropertySymbols(sources).length || !sources.length || sources.length > 128) {
      diagnostics.push(issue('NF-INPUT-LIMIT')); return finish();
    }
    const descriptors = Object.getOwnPropertyDescriptors(sources), entries = [];
    for (let i = 0; i < sources.length; i++) {
      const descriptor = descriptors[i];
      if (!descriptor || !Object.hasOwn(descriptor, 'value')) { diagnostics.push(issue('NF-INPUT-SOURCE')); return finish(); }
      const entry = descriptor.value;
      if (!entry || typeof entry !== 'object' || Object.getPrototypeOf(entry) !== Object.prototype) {
        diagnostics.push(issue('NF-INPUT-SOURCE')); return finish();
      }
      const fields = Object.getOwnPropertyDescriptors(entry);
      if (!fields.source || !fields.text || !Object.hasOwn(fields.source, 'value') || !Object.hasOwn(fields.text, 'value')) {
        diagnostics.push(issue('NF-INPUT-SOURCE')); return finish();
      }
      entries.push({ source: fields.source.value, text: fields.text.value });
    }
    const seen = new Set(); let total = 0;
    for (const entry of entries) {
      if (!entry || !safeSource(entry.source) || typeof entry.text !== 'string') { diagnostics.push(issue('NF-INPUT-SOURCE')); continue; }
      if (seen.has(entry.source)) { diagnostics.push(issue('NF-DUPLICATE-SOURCE', entry.source)); continue; }
      seen.add(entry.source); total += Buffer.byteLength(entry.text);
      if (total > 4 * 1024 * 1024) { diagnostics.push(issue('NF-INPUT-LIMIT')); break; }
      const parsed = parseText(entry.text);
      if (parsed.error) { diagnostics.push(issue(parsed.error, entry.source)); continue; }
      const { value } = parsed;
      const registry = registries.get(value.specVersion);
      if (!registry) { diagnostics.push(issue('NF-UNSUPPORTED-VERSION', entry.source, '/specVersion')); continue; }
      const validate = registry.byKind.get(value.kind);
      if (!validate) { diagnostics.push(issue('NF-UNSUPPORTED-KIND', entry.source, '/kind')); continue; }
      if (!validate(value)) {
        for (const error of (validate.errors ?? []).slice(0, 200)) {
          const parts = (error.instancePath || '').split('/').map(part => /^\d+$/u.test(part) || registry.propertyNames.has(part) ? part : '<redacted>');
          diagnostics.push(issue('NF-SCHEMA', entry.source, parts.join('/').slice(0, 512)));
        }
        continue;
      }
      documents.push({ source: entry.source, value });
    }
    if (diagnostics.length || !assembly) return finish();
    const versions = new Set(documents.map(d => d.value.specVersion));
    if (versions.size !== 1) diagnostics.push(issue('NF-MIXED-VERSIONS'));
    const projects = documents.filter(d => d.value.kind === 'Project');
    if (projects.length !== 1) { diagnostics.push(issue('NF-PROJECT-COUNT')); return finish(); }
    const project = projects[0].value;
    const kinds = new Set(), workflows = new Set();
    for (const { source, value } of documents) {
      if (value.metadata.project !== project.project.id) diagnostics.push(issue('NF-PROJECT-MISMATCH', source, '/metadata/project'));
      if (value.kind === 'Workflow') {
        if (workflows.has(value.workflow.id)) diagnostics.push(issue('NF-DUPLICATE-WORKFLOW', source));
        workflows.add(value.workflow.id);
      } else {
        if (kinds.has(value.kind)) diagnostics.push(issue('NF-DUPLICATE-KIND', source));
        kinds.add(value.kind);
      }
    }
    if (!kinds.has('ActorSet') && !kinds.has('AgentSet')) diagnostics.push(issue('NF-MISSING-PARTICIPANTS'));
    const hints = sourceEntriesFromProject(project);
    if (hints.diagnostics.length) diagnostics.push(issue('NF-UNSUPPORTED-HINT'));
    for (const hint of hints.entries) {
      if (!safeSource(hint.path)) { diagnostics.push(issue('NF-INPUT-SOURCE')); continue; }
      const match = documents.find(d => d.source === hint.path);
      if (!match) diagnostics.push(issue('NF-MISSING-SOURCE', hint.path));
      else if (match.value.kind !== hint.expectedKind) diagnostics.push(issue('NF-KIND-MISMATCH', hint.path));
    }
    return finish();
  }
  return Object.freeze({ readSources });
}

// Safe diagnostics/inspection: manifest values never enter command output.
export function summary(result) {
  return { ...result, documents: result.documents.map(({ source, value }) => ({ source, specVersion: value.specVersion, kind: value.kind })) };
}
