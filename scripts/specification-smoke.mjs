#!/usr/bin/env node
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { stringify } from 'yaml';
import { createReader, parseText, schemaTuple, sha256, summary } from './specification/reader.mjs';
import { prepareMigration, restoreMigration } from './specification/migration.mjs';
import { discoverManifestAssembly } from './lib/manifest-discovery.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = p => readFileSync(path.join(root, p));
const json = p => JSON.parse(read(p));
const index = json('specification/1.0/index.json'), reader = createReader();
const observations = [];
let assertions = 0;
function check(id, fn) { fn(); assertions++; observations.push({ id, status: 'passed' }); }
const refs = new Set(index.schemas.map(row => index.schemaIdPrefix + row.file));
check('eighteen-complete-schema-projections', () => {
  assert.equal(index.schemas.length, 18);
  for (const row of index.schemas) {
    const bytes = read('schemas/' + row.file), targetBytes = read('specification/1.0/' + row.file);
    const source = JSON.parse(bytes), target = JSON.parse(targetBytes);
    assert.equal(sha256(bytes), row.sourceSha256); assert.equal(sha256(targetBytes), row.sha256);
    assert.equal(sha256(execFileSync('git', ['show', index.sourceRevision + ':schemas/' + row.file], { cwd: root })), row.sourceSha256);
    source.$id = index.schemaIdPrefix + row.file;
    if (row.file === 'common.schema.json') source.$defs.specVersion.enum = ['1.0'];
    assert.deepEqual(target, source);
    function closure(value) {
      if (!value || typeof value !== 'object') return;
      if (value.$ref) assert(refs.has(new URL(value.$ref, target.$id).href.split('#')[0]), value.$ref);
      for (const child of Object.values(value)) closure(child);
    }
    closure(target);
  }
});

function files(directory) {
  return readdirSync(directory, { withFileTypes: true }).sort((a,b) => a.name < b.name ? -1 : 1)
    .flatMap(entry => entry.isDirectory() ? files(path.join(directory, entry.name)) : [path.join(directory, entry.name)]);
}
const kinds = new Set(); let examples = 0;
for (const file of files(path.join(root, 'examples')).filter(p => /\.ya?ml$/u.test(p))) {
  const bytes = readFileSync(file), parsed = parseText(bytes.toString());
  assert(!parsed.error);
  if (!parsed.value.kind || !parsed.value.specVersion) continue;
  const value = parsed.value, source = 'example.yaml'; kinds.add(value.kind);
  check('example-' + path.relative(root, file).split(path.sep).join('/'), () => {
    assert(reader.readSources([{ source, text: bytes.toString() }], { assembly: false }).schemaValid);
    value.specVersion = '1.0';
    assert(reader.readSources([{ source, text: stringify(value) }], { assembly: false }).schemaValid);
    assert.deepEqual(readFileSync(file), bytes);
  }); examples++;
}
assert.equal(kinds.size, 17); assert.equal(examples, 109);
const supplemental = json('fixtures/interoperability/v1/supplemental.json');
let negativeAndCompatibilityCases = 0;
for (const item of supplemental.schemaCases) {
  const value = structuredClone(item.input.value);
  if (value.specVersion !== '0.1' || !kinds.has(value.kind)) continue;
  check('retained-schema-case-' + item.id, () => {
    const original = reader.readSources([{ source: 'fixture.yaml', text: stringify(value) }], { assembly: false });
    assert.equal(original.schemaValid, item.expected.valid);
    value.specVersion = '1.0';
    const projected = reader.readSources([{ source: 'fixture.yaml', text: stringify(value) }], { assembly: false });
    assert.equal(projected.schemaValid, original.schemaValid);
  }); negativeAndCompatibilityCases++;
}
const fixture = json('fixtures/specification/1.0/migration.json');
const originals = fixture.sources;
let record;
check('forward-originals-unchanged', () => {
  const before = JSON.stringify(originals);
  record = prepareMigration(originals);
  assert.equal(record.status, 'prepared'); assert.equal(record.profile, fixture.profile);
  assert.equal(JSON.stringify(originals), before);
  for (const row of record.files) {
    const old = parseText(Buffer.from(row.originalBase64, 'base64').toString()).value;
    const after = parseText(Buffer.from(row.targetBase64, 'base64').toString()).value;
    old.specVersion = '1.0'; assert.deepEqual(after, old);
    assert.equal(read('specification/1.0/examples/minimal/' + row.source).toString('base64'), row.targetBase64);
  }
});
check('rollback-exact-bytes-and-complete-tuples', () => {
  assert.deepEqual(restoreMigration(JSON.parse(JSON.stringify(record))).sources, originals);
  assert.equal(record.executionAuthorized, false); assert.equal(record.fullSemanticConformance, false);
  assert.equal(record.before.checks.semantic, 'not-evaluated');
});
for (const [id, mutate] of [
  ['source-integrity', r => r.files[0].originalSha256 = '0'.repeat(64)],
  ['target-integrity', r => r.files[0].targetBase64 = Buffer.from('tampered').toString('base64')],
  ['source-tool-tuple', r => r.sourceTuple.readerSha256 = '0'.repeat(64)],
  ['target-schema-tuple', r => r.targetTuple.schemas[0].sha256 = '0'.repeat(64)],
  ['restore-scope', r => r.files[0].source = '../escape.yaml'],
]) check('reject-' + id, () => { const changed = structuredClone(record); mutate(changed); assert.throws(() => restoreMigration(changed)); });
function edited(index, fn) {
  const sources = structuredClone(originals), value = parseText(sources[index].text).value;
  fn(value); sources[index].text = stringify(value); return sources;
}
for (const [id, sources] of [
  ['policy', edited(0, v => v.project.policies = { networkAccess: 'deny' })],
  ['opaque-data', edited(0, v => v.unknownControl = 'do-not-guess')],
  ['deprecated-permissions', edited(1, v => v.agents[0].permissions = ['read_docs'])],
]) check('unsupported-migration-' + id, () => {
  assert(reader.readSources(sources).schemaValid);
  assert.equal(prepareMigration(sources).status, 'unsupported');
});
check('prompt-appliesTo-is-not-guessed', () => {
  const prompt = files(path.join(root, 'examples')).find(p => p.endsWith('prompt-sets.yaml'));
  assert.equal(prepareMigration([...originals, { source: 'prompt-sets.yaml', text: readFileSync(prompt, 'utf8') }]).status, 'invalid-source');
  const data = parseText(readFileSync(prompt, 'utf8')).value; data.metadata.project = 'schema-demo';
  const sources = [...originals, { source: 'prompt-sets.yaml', text: stringify(data) }];
  assert.equal(prepareMigration(sources).status, 'unsupported');
});
for (const [id, sources] of [
  ['mixed-dialects', edited(1, v => v.specVersion = '1.0')],
  ['project-mismatch', edited(1, v => v.metadata.project = 'other-project')],
  ['duplicate-source', [...originals, originals[1]]],
  ['duplicate-participant', edited(1, v => v.agents.push(structuredClone(v.agents[0])))],
  ['duplicate-singleton', [...originals, { ...originals[1], source: 'other.yaml' }]],
]) check('reject-' + id, () => assert.notEqual(prepareMigration(sources).status, 'prepared'));
for (const text of ['specVersion: "1.0"\nspecVersion: "0.1"\nkind: Project\n', 'x: &anchor [one]\ny: *anchor\n', 'x: 1\n---\nx: 2\n']) {
  check('reject-unsafe-yaml-' + observations.length, () => assert(!reader.readSources([{ source: 'project.yaml', text }]).schemaValid));
}
check('unsupported-dialect-and-kind', () => {
  for (const value of [{ specVersion: '9.0', kind: 'Project' }, { specVersion: '1.0', kind: 'NotKnown' }]) {
    assert.equal(reader.readSources([{ source: 'input.yaml', text: stringify(value) }], { assembly: false }).status, 'unsupported');
  }
});
check('document-and-byte-limits', () => {
  assert.equal(reader.readSources(Array.from({ length: 129 }, () => originals[0])).schemaValid, false);
  assert.equal(reader.readSources([{ source: 'oversized.yaml', text: ' '.repeat(1024 * 1024 + 1) }]).schemaValid, false);
});
check('source-accessors-not-invoked', () => {
  let invoked = false;
  const entry = { text: originals[0].text, get source() { invoked = true; return 'project.yaml'; } };
  assert.equal(reader.readSources([entry]).schemaValid, false); assert.equal(invoked, false);
});
check('schema-diagnostics-do-not-print-authored-values', () => {
  const value = parseText(originals[0].text).value;
  value.project.id = 'PRIVATE-SYNTHETIC-CANARY';
  const output = summary(reader.readSources([{ source: 'input.yaml', text: stringify(value) }], { assembly: false }));
  assert.equal(output.schemaValid, false); assert(!JSON.stringify(output).includes('PRIVATE-SYNTHETIC-CANARY'));
});
check('pure-migration-runtime-write-denials', () => {
  const code = `import {readFileSync} from 'node:fs'; import {prepareMigration,restoreMigration} from ${JSON.stringify(pathToFileURL(path.join(root, 'scripts/specification/migration.mjs')).href)}; const f=JSON.parse(readFileSync(${JSON.stringify(path.join(root, 'fixtures/specification/1.0/migration.json'))})); const r=prepareMigration(f.sources); if(r.status!=='prepared'||restoreMigration(r).status!=='restored')throw Error('migration'); console.log('passed');`;
  const run = spawnSync(process.execPath, ['--import', pathToFileURL(path.join(root, 'scripts/test/no-runtime-deny.mjs')).href, '--input-type=module', '-e', code], { encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr); assert.equal(run.stdout.trim(), 'passed'); assert(!run.stderr.includes('FORBIDDEN'));
});

const scratch = realpathSync(mkdtempSync(path.join(tmpdir(), 'nexflow-specification-')));
const native = { os: process.platform, architecture: process.arch, node: process.version };
const targetArg = process.argv.indexOf('--target');
if (targetArg !== -1) {
  const targets = { 'linux-amd64': ['linux', 'x64'], 'macos-arm64': ['darwin', 'arm64'], 'windows-amd64': ['win32', 'x64'] };
  assert.deepEqual([process.platform, process.arch], targets[process.argv[targetArg + 1]], 'Native target mismatch');
  assert.equal(process.versions.node, '26.13.1', 'Exact source target toolchain');
}
try {
  for (const { source, text } of originals) writeFileSync(path.join(scratch, source), text);
  function cli(args, deny = false) {
    const prefix = deny ? ['--import', pathToFileURL(path.join(root, 'scripts/test/no-runtime-deny.mjs')).href] : [];
    return spawnSync(process.execPath, [...prefix, path.join(root, 'scripts/specification/cli.mjs'), ...args], { encoding: 'utf8', env: { ...process.env, NEXFLOW_TEST_WRITE_ROOT: '' } });
  }
  for (const command of ['validate', 'inspect']) check('offline-read-only-cli-' + command, () => {
    const run = cli([command, '--root', scratch, '--project', 'project.yaml'], true);
    assert.equal(run.status, 0, run.stderr); const output = JSON.parse(run.stdout);
    assert.equal(output.status, 'schema-valid'); assert.equal(output.checks.semantic, 'not-evaluated');
    assert(!run.stderr.includes('FORBIDDEN')); assert(!run.stdout.includes(scratch));
  });
  check('cli-forward-and-rollback', () => {
    const artifact = path.join(scratch, 'migration.json'), restored = path.join(scratch, 'restored');
    const forward = cli(['migrate', '--root', scratch, '--project', 'project.yaml', '--output', artifact]);
    assert.equal(forward.status, 0, forward.stdout + forward.stderr);
    assert.deepEqual(JSON.parse(readFileSync(artifact)), record);
    const backward = cli(['rollback', '--record', artifact, '--output', restored]);
    assert.equal(backward.status, 0, backward.stdout + backward.stderr);
    for (const row of originals) assert.equal(readFileSync(path.join(restored, row.source), 'utf8'), row.text);
    assert.notEqual(cli(['rollback', '--record', artifact, '--output', scratch]).status, 0);
    assert.notEqual(cli(['migrate', '--root', scratch, '--project', 'project.yaml', '--output', artifact]).status, 0);
  });
  check('old-reader-rejects-one-zero', () => {
    for (const row of record.files) writeFileSync(path.join(scratch, row.source), Buffer.from(row.targetBase64, 'base64'));
  });
  const old = await discoverManifestAssembly({ root: scratch, sources: originals.map(row => ({ path: row.source })) });
  assert.equal(old.valid, false); assert(old.diagnostics.some(d => d.code === 'NF-DISCOVERY-UNSUPPORTED-VERSION'));
  for (const command of ['validate', 'inspect']) check('one-zero-cli-' + command, () => assert.equal(cli([command, '--root', scratch, '--project', 'project.yaml'], true).status, 0));
  check('root-escape-and-redaction', () => {
    const run = cli(['validate', '--root', scratch, '--project', '../private-canary.yaml']);
    assert.notEqual(run.status, 0); assert(!run.stdout.includes('private-canary')); assert(!run.stdout.includes(scratch));
  });
  check('symlink-source-rejected', () => {
    symlinkSync(path.join(scratch, 'project.yaml'), path.join(scratch, 'linked.yaml'));
    assert.notEqual(cli(['validate', '--root', scratch, '--project', 'linked.yaml']).status, 0);
  });
  for (const row of record.files) assert.equal(readFileSync(path.join(scratch, row.source)).toString('base64'), row.targetBase64);
} finally { rmSync(scratch, { recursive: true, force: true }); }

const report = { task: 'NF-125', sourceRevision: execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim(),
  native, tuple: schemaTuple(), schemaCount: 18, kinds: kinds.size, examples, negativeAndCompatibilityCases, assertions, observations,
  migrationProfile: fixture.profile, migrationRecordSha256: sha256(JSON.stringify(record)),
  beforeAfterRollback: 'passed', fullSemanticConformance: false, independentQualification: 'not-run-NF-126',
  runtime: 'not-run', installerOrStateRollback: 'not-tested', signing: 'not-tested', releasePublished: false };
const reportArg = process.argv.indexOf('--report');
if (reportArg !== -1) writeFileSync(process.argv[reportArg + 1], JSON.stringify(report, null, 2) + '\n', { flag: 'wx' });
console.log(JSON.stringify({ ...report, observations: undefined }, null, 2));
