// Collect actual scoped observations. Green collection never means full conformance.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { parse, stringify } from 'yaml';
import { createReader, parseText, sha256, summary, schemaTuple } from '../specification/reader.mjs';
import { prepareMigration, restoreMigration } from '../specification/migration.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const read = p => readFileSync(path.join(root, p));
const json = p => JSON.parse(read(p));
const git = (...args) => execFileSync('git', args, { cwd: root, maxBuffer: 8 * 1024 * 1024 });
export const corpus = json('conformance/stable-core/corpus.json');
const reader = createReader();
const sourceValue = file => parse(read(file).toString());

export function materialize(item) {
  if (item.profile === 'parser') return { id: item.id, profile: item.profile, text: item.text };
  if (!['schema', 'semantic', 'dispatch'].includes(item.profile)) return { id: item.id, profile: item.profile };
  let documents;
  if (item.assembly) {
    documents = item.assembly.map(file => ({ source: path.basename(file), value: sourceValue(file) }));
    for (const patch of item.patches) {
      let value = documents.find(d => d.source === patch.file).value;
      for (const part of patch.path.slice(0, -1)) {
        assert(!['__proto__', 'constructor', 'prototype'].includes(String(part))); value = value[part];
      }
      value[patch.path.at(-1)] = structuredClone(patch.value);
    }
  } else {
    const value = item.migrationDocument ? parse(json('fixtures/specification/1.0/migration.json').sources.find(s => s.source === item.migrationDocument).text)
      : item.supplementalId ? structuredClone(json('fixtures/interoperability/v1/supplemental.json').schemaCases.find(c => c.id === item.supplementalId).input.value) : sourceValue(item.sourceFile);
    if (item.removeRootField) delete value[item.removeRootField];
    if (item.valuePatch) {
      let target = value;
      for (const part of item.valuePatch.path.slice(0, -1)) target = target[part];
      target[item.valuePatch.path.at(-1)] = structuredClone(item.valuePatch.value);
    }
    documents = [{ source: 'input.yaml', value }];
  }
  for (const document of documents) document.value.specVersion = item.dialect;
  return { id: item.id, profile: item.profile, dialect: item.dialect, documents };
}
export function reference(entry) {
  if (entry.profile === 'parser') {
    const parsed = parseText(entry.text);
    return { caseId: entry.id, state: 'observed', schemaValid: null, diagnostics: [],
      native: { valid: !parsed.error, error: parsed.error ?? null }, semantic: 'not-evaluated', runtime: 'not-run', executionAuthorized: false };
  }
  if (!entry.documents) return { caseId: entry.id, state: 'unsupported', schemaValid: null, diagnostics: [], native: { reason: 'separate-interface-probe' } };
  const native = summary(reader.readSources(entry.documents.map(d => ({ source: d.source, text: stringify(d.value) })), { assembly: entry.profile === 'semantic' }));
  return { caseId: entry.id, state: native.status === 'unsupported' ? 'unsupported' : 'observed',
    schemaValid: native.schemaValid, diagnostics: native.diagnostics, native,
    semantic: 'not-evaluated', runtime: 'not-run', executionAuthorized: false };
}
export function normalize(diagnostic) {
  let pointer = diagnostic.path ?? diagnostic.instancePath ?? null;
  if (diagnostic.missingProperty !== undefined) pointer = (pointer ?? '') + '/' + diagnostic.missingProperty.replaceAll('~', '~0').replaceAll('/', '~1');
  return { category: diagnostic.category ?? null, code: diagnostic.code ?? null,
    source: diagnostic.source ?? null, path: pointer, severity: diagnostic.severity ?? null, meaning: diagnostic.meaning ?? null };
}
export function verifyInputs() {
  assert.equal(json('conformance/conformance-claim.schema.json').properties.claimVersion.const, '0.1');
  assert.equal(json('packages/validation/package.json').version, '0.5.0-alpha.1');
  assert.equal(json('packages/cli/package.json').version, '0.5.0-alpha.1');
  assert.equal(json('packages/validation/schema-snapshot.json').specVersion, '0.1');
  assert.equal(sha256(read(corpus.normativeSource.path)), corpus.normativeSource.sha256);
  for (const pin of corpus.sources) {
    assert.equal(sha256(read(pin.path)), pin.sha256, pin.path);
    assert.equal(sha256(git('show', corpus.subjectRevision + ':' + pin.path)), pin.sha256, pin.path);
  }
  assert.equal(sha256(read(corpus.retainedCorpus.path)), corpus.retainedCorpus.sha256);
  assert.equal(sha256(read(corpus.retainedCorpus.report)), corpus.retainedCorpus.reportSha256);
  const previous = json(corpus.retainedCorpus.report);
  for (const pin of [...previous.implementationPins, ...previous.adapterSources]) assert.equal(sha256(read(pin.file)), pin.sha256, pin.file);
  const reused = json('conformance/stable-core/reused-evidence.json').nf125;
  assert.equal(reused.sourceRevision, corpus.subjectRevision);
  const repair = json('conformance/stable-core/tool-repair.json'), currentTuple = schemaTuple();
  assert.equal(repair.baseRevision, corpus.subjectRevision);
  assert.equal(repair.priorPinsSha256, reused.tuple.buildNpmPinsSha256);
  assert.equal(currentTuple.buildNpmPinsSha256, repair.pinsSha256);
  assert.equal(currentTuple.buildNpmProvisionerSha256, repair.provisionerSha256);
  assert.equal(sha256(git('show', repair.revision + ':scripts/build-npm/pins.json')), repair.pinsSha256);
  assert.deepEqual({ ...currentTuple, buildNpmPinsSha256: repair.priorPinsSha256 }, reused.tuple,
    'Only the explicitly repaired build-tool pins may differ; schema/reader/migration evidence remains immutable');
  const paths = git('ls-tree', '-r', '--name-only', corpus.subjectRevision, '--', 'scripts/specification', 'specification/1.0', 'fixtures/specification/1.0',
    'scripts/specification-smoke.mjs', 'scripts/test/no-runtime-deny.mjs', 'prototype/host', 'prototype/host-contracts', 'prototype/tests/fixture.mjs').toString().trim().split('\n');
  const pins = paths.map(file => ({ file, sha256: sha256(read(file)) }));
  for (const pin of pins) assert.equal(pin.sha256, sha256(git('show', corpus.subjectRevision + ':' + pin.file)), pin.file);
  return { pins, previous, reused, repair };
}
const command = (executable, args, input) => {
  const env = Object.fromEntries(['PATH','SystemRoot','WINDIR','TEMP','TMP','TMPDIR','LANG','LC_ALL'].filter(key => process.env[key]).map(key => [key,process.env[key]]));
  const result = spawnSync(executable, args, { cwd: root, input, encoding: 'utf8', shell: false, timeout: 120000, maxBuffer: 8 * 1024 * 1024,
    env: { ...env, PYTHONDONTWRITEBYTECODE: '1', PYTHONUTF8: '1' } });
  assert(!result.error, 'Subject process unavailable'); assert.equal(result.stderr, '', 'Subject emitted unexpected stderr');
  return result;
};
const inventory = directory => readdirSync(directory).sort().flatMap(name => {
  const file = path.join(directory, name);
  return [[name, sha256(readFileSync(file))]];
});

async function main() {
  const [python, output, mode] = process.argv.slice(2);
  assert(python && output, 'Use: collect.mjs PYTHON NEW_DIRECTORY [--canonical|--reference-only]');
  const canonical = mode === '--canonical', referenceOnly = mode === '--reference-only';
  if (canonical) { assert.equal(process.versions.node, '26.13.1'); assert.equal(git('status', '--porcelain').toString(), ''); }
  const { pins, previous, reused, repair } = verifyInputs();
  mkdirSync(output);
  const entries = corpus.cases.map(materialize), packet = JSON.stringify(entries), before = sha256(packet);
  assert(!packet.includes('expectedSchemaValid') && !packet.includes('requiredSemanticOutcome'), 'Oracle must not enter subject packet');
  const referenceRuns = [entries.map(reference), entries.map(reference)];
  assert.deepEqual(referenceRuns[0], referenceRuns[1]); assert.equal(sha256(JSON.stringify(entries)), before);
  let pythonRuns = [], environment = null;
  if (!referenceOnly) for (let attempt = 0; attempt < 2; attempt++) {
    const run = command(python, ['-I', '-B', 'scripts/conformance/python-schema.py'], packet);
    assert.equal(run.status, 0, 'Python schema subject failed');
    const result = JSON.parse(run.stdout); environment = { version: result.python, dependencies: result.dependencies };
    assert.equal(result.results.length, entries.length); assert(!result.results.some(r => r.state === 'error'));
    pythonRuns.push(result.results);
  }
  if (!referenceOnly) {
    assert.deepEqual(pythonRuns[0], pythonRuns[1]);
    if (canonical) assert.equal(environment.version, '3.12.15');
    assert.equal(environment.dependencies.jsonschema, '4.26.0'); assert.equal(environment.dependencies.PyYAML, '6.0.3');
    assert.equal(environment.dependencies.referencing, '0.37.0');
    const name = value => value.toLowerCase().replaceAll('_', '-');
    const installed = Object.fromEntries(Object.entries(environment.dependencies).map(([k,v]) => [name(k),v]));
    const locked = Object.fromEntries([...read('evaluation/prototypes/python/requirements.lock').toString().matchAll(/^([A-Za-z0-9_.-]+)==([^\s]+) /gmu)].map(m => [name(m[1]),m[2]]));
    assert.deepEqual(installed, locked, 'Complete Python graph must equal the unchanged lock');
  }
  const observations = corpus.cases.map((item, index) => {
    const left = referenceRuns[0][index], right = pythonRuns[0]?.[index] ?? { state: 'not-tested', schemaValid: null, diagnostics: [], native: null };
    assert.equal(left.caseId, item.id); if (right.caseId) assert.equal(right.caseId, item.id);
    const common = ['schema', 'semantic'].includes(item.profile) && left.state === 'observed' && right.state === 'observed';
    const schemas = common ? (left.schemaValid === right.schemaValid ? 'match' : 'different') : 'outside-common-scope';
    const diagnostics = common ? (isDeepStrictEqual(left.diagnostics.map(normalize), right.diagnostics.map(normalize)) ? 'match' : 'different') : 'outside-common-scope';
    const oracle = ['schema', 'semantic'].includes(item.profile) ? {
      reference: left.schemaValid === item.expectedSchemaValid ? 'passed' : 'failed',
      python: right.state !== 'observed' ? 'not-tested' : right.schemaValid === item.expectedSchemaValid ? 'passed' : 'failed',
    } : null;
    return { caseId: item.id, profile: item.profile, slices: item.slices, reference: left, python: right,
      comparison: { schemaValidity: schemas, diagnostics }, schemaOracle: oracle,
      semanticQualification: item.profile === 'semantic' ? 'not-tested-no-participating-1.0-semantic-interface' : 'not-applicable-to-this-operation' };
  });
  const scratch = mkdtempSync(path.join(tmpdir(), 'nexflow-conformance-inputs-'));
  const compatibility = [], migration = [], runtime = [];
  try {
    const fixture = json('fixtures/specification/1.0/migration.json'), prepared = prepareMigration(fixture.sources);
    assert.equal(prepared.status, 'prepared'); assert.equal(sha256(JSON.stringify(prepared)), repair.migrationRecordSha256);
    assert.deepEqual(restoreMigration(prepared).sources, fixture.sources);
    migration.push({ state: 'observed', profile: prepared.profile, before: prepared.before.status, after: prepared.after.status, exactRollback: true,
      recordSha256: sha256(JSON.stringify(prepared)), priorRecordSha256: repair.priorMigrationRecordSha256, toolTupleRequalified: true, generalMigration: 'unsupported', restoresAuthority: false });
    for (const dialect of ['0.1', '1.0']) {
      const directory = path.join(scratch, dialect); mkdirSync(directory);
      for (const [i, source] of fixture.sources.entries()) writeFileSync(path.join(directory, source.source), dialect === '0.1' ? source.text : Buffer.from(prepared.files[i].targetBase64, 'base64'));
      const unchanged = inventory(directory), rows = [];
      const subjects = [ ['source-cli', process.execPath, ['scripts/specification/cli.mjs']],
        ...(!referenceOnly ? [['preview-cli', process.execPath, ['packages/cli/dist/main.js']], ['python-cli', python, ['-I', '-B', 'evaluation/prototypes/python/cli.py']]] : []) ];
      for (const [subject, executable, prefix] of subjects) for (const operation of ['validate', 'inspect']) {
        const args = [...prefix, operation, '--root', directory, '--project', 'project.yaml', ...(subject === 'source-cli' ? [] : ['--format', 'json'])];
        const runs = [command(executable, args), command(executable, args)];
        assert.equal(runs[0].status, runs[1].status); assert.equal(runs[0].stdout, runs[1].stdout);
        const native = JSON.parse(runs[0].stdout); assert.equal(native.executionAuthorized, false);
        assert.deepEqual(inventory(directory), unchanged);
        rows.push({ subject, operation, exitCode: runs[0].status, native });
      }
      compatibility.push({ dialect, observations: rows, state: referenceOnly ? 'partial-local-preflight' : 'observed' });
    }
    if (!referenceOnly) {
      const { createFixtureHost, compatibility: hostCompatibility } = await import(pathToFileURL(path.join(root, 'prototype/dist/host/src/index.js')));
      const { fixtureDocuments, fixtureRequest, fixtureFacts } = await import(pathToFileURL(path.join(root, 'prototype/tests/fixture.mjs')));
      const request = fixtureRequest(), facts = fixtureFacts(request);
      const host = createFixtureHost({ compatibility: hostCompatibility, readFacts: () => facts });
      const baseline = host.preflight(request); assert.equal(baseline.state, 'ready');
      const pending = structuredClone(facts); pending.approval.state = 'pending';
      const blocked = createFixtureHost({ compatibility: hostCompatibility, readFacts: () => pending }).preflight(request);
      assert.notEqual(blocked.state, 'ready');
      const unknown = createFixtureHost({ compatibility: hostCompatibility, readFacts: () => null }).preflight(request);
      assert.notEqual(unknown.state, 'ready');
      const documents = fixtureDocuments(); for (const value of Object.values(documents)) value.specVersion = '1.0';
      let factsCalls = 0;
      const unsupportedHost = createFixtureHost({ compatibility: hostCompatibility, readFacts: () => { factsCalls++; throw new Error('must not reach facts'); } });
      const unsupported = unsupportedHost.preflight(fixtureRequest(2, documents));
      assert.equal(unsupported.state, 'unsupported'); assert.equal(unsupported.reason, 'version-unsupported');
      assert.equal(factsCalls, 0); assert.equal(unsupportedHost.evidence().adapterCalls, 0);
      runtime.push({ subject: 'internal 0.1 fixture host sharing the preview validator', interface: 'preflight only',
        declaredDialect: hostCompatibility.specVersion, baseline, pendingApproval: blocked, unknownFacts: unknown, oneZero: unsupported,
        factsCallsForOneZero: factsCalls, adapterCalls: 0, effectsExecuted: false,
        stableRuntimeQualification: 'not-tested-no-1.0-enforcing-subject', independentRuntime: false });
    } else runtime.push({ state: 'not-tested-local-preflight', effectsExecuted: false });
  } finally { rmSync(scratch, { recursive: true, force: true }); }
  const rawEncoded = JSON.stringify({ observations, compatibility, runtime });
  assert(!rawEncoded.includes(root) && !rawEncoded.includes(scratch), 'Private root leak');
  assert(!rawEncoded.includes('Traceback (most recent call last)'));
  const semanticReport = referenceOnly ? null : (await import('./semantic-qualification.mjs')).collectSemantics(python);
  const semanticBytes = semanticReport ? JSON.stringify(semanticReport, null, 2) + '\n' : null;
  if (semanticBytes) writeFileSync(path.join(output, 'semantic-report.json'), semanticBytes, { flag: 'wx' });
  if (semanticReport) for (const row of observations.filter(r => r.profile === 'semantic')) {
    const qualification = semanticReport.observations.find(r => r.caseId === row.caseId);
    assert.equal(qualification.qualified, true); row.semanticQualification = 'passed-specific-negative-in-both-static-interfaces';
  }
  const semanticRows = observations.filter(r => r.profile === 'semantic');
  const schemaRows = observations.filter(r => r.profile === 'schema');
  const schemaFailures = schemaRows.filter(r => Object.values(r.schemaOracle).includes('failed'));
  const schemaNotTested = schemaRows.filter(r => Object.values(r.schemaOracle).includes('not-tested'));
  const report = {
    task: 'NF-126', outcome: referenceOnly ? 'not-ready' : 'qualified-with-notes', taskCompleted: !referenceOnly, mandatoryRequirementsWaived: false,
    subjectRevision: corpus.subjectRevision, producerRevision: git('rev-parse', 'HEAD').toString().trim(),
    canonicalEnvironment: canonical, environment: { platform: process.platform, architecture: process.arch, node: process.versions.node, python: environment },
    corpusSha256: sha256(read('conformance/stable-core/corpus.json')), newCases: observations.length, retainedCases: 447,
    retainedEvidence: { scope: '0.1 only; exact subject/input pins verified unchanged', corpusSha256: corpus.retainedCorpus.sha256,
      comparison: { matches: 136, differences: 5, outsideCommonScope: 306 }, nf125: { run: reused.run, sourceRevision: reused.sourceRevision, checksPerTarget: 157, originalRunRetained: true, unchangedSourceEvidenceReused: true, toolTupleChanged: true, nativeRerunWorkflow: 'Stable Core Authoring' } },
    subjectPins: pins,
    harnessPins: ['scripts/conformance/collect.mjs', 'scripts/conformance/python-schema.py', 'conformance/stable-core/corpus.json', 'conformance/stable-core/reused-evidence.json', 'conformance/stable-core/tool-repair.json'].map(file => ({ file, sha256: sha256(read(file)) })),
    toolRepair: repair,
    semantic: semanticReport ? { outcome: semanticReport.outcome, rules: semanticReport.rules,
      repeatability: semanticReport.repeatability, subjectPins: semanticReport.subjectPins } : { outcome: 'not-tested' },
    semanticReportSha256: semanticBytes ? sha256(semanticBytes) : null,
    independence: { schema: 'AJV/yaml source reader versus existing native Python SchemaEngine with jsonschema/referencing and fixed 1.0 resources; no JavaScript backend in Python',
      limits: 'internal source/library experiment, not external adoption, independent human audit, full Python CLI 1.0 support or independent runtime' },
    repeatability: { reference: true, python: referenceOnly ? 'not-tested' : true, cli: true, inputMutation: 'none' },
    schema: { cases: schemaRows.length, oracleFailures: schemaFailures.map(r => r.caseId),
      notTested: schemaNotTested.map(r => r.caseId),
      validityDifferences: schemaRows.filter(r => r.comparison.schemaValidity === 'different').map(r => r.caseId),
      diagnosticShapeDifferences: schemaRows.filter(r => r.comparison.diagnostics === 'different').map(r => r.caseId) },
    parserDifferences: observations.filter(r => r.profile === 'parser' && r.python.state === 'observed' && r.reference.native.valid !== r.python.native.valid).map(r => r.caseId),
    mandatoryGates: [
      { id: 'schema-declared-scope', state: schemaFailures.length ? 'failed' : schemaNotTested.length ? 'not-tested' : 'passed-scoped', fullSemanticClaim: false },
      { id: 'independent-1.0-semantic-resolution-graphs-authority', state: semanticReport ? 'passed-scoped' : 'not-tested', affectedCases: semanticRows.map(r => r.caseId), basis: 'Actual JavaScript/Python static interpreters diagnose each original defect; positive/negative field, graph and authority controls qualify the included declaration scope.' },
    ],
    conditionalRuntimeGate: { state: 'not-applicable-to-static-subjects', qualifiedOneZeroRuntime: false, observation: '0.1 host preflight only; 1.0 unsupported', externalOwner: 'not-confirmed', noRuntimeClaimWaiver: true },
    migration, compatibility, runtime, observations,
    claims: { authoredVersion: '1.0 accepted', legacyDialect: '0.1 Draft preserved', claimFormat: '0.1 independently versioned', previewPackages: '0.5.0-alpha.1 / 0.1 only',
      publishedOneZero: false, support: 'single-maintainer best effort; no new SLA/certificate/owner', certification: 'none', externalAdoption: 'not-observed' },
    remainingBeforeNF127: ['Review the exact static qualification and separate repair PR; merge requires maintainer authorization, NF-127 is not started.',
      'Keep general migration, runtime, signing and external support explicitly outside unsupported claims; no new promises or authority are inferred.'],
  };
  for (const [name, value] of [['reference', referenceRuns[0]], ['python', pythonRuns[0] ?? []], ['report', report]]) writeFileSync(path.join(output, name + '.json'), JSON.stringify(value, null, 2) + '\n', { flag: 'wx' });
  console.log(JSON.stringify({ outcome: report.outcome, taskCompleted: report.taskCompleted, canonical, cases: observations.length, schema: report.schema, parserDifferences: report.parserDifferences,
    semanticNotTested: semanticReport ? 0 : semanticRows.length, runtime: report.conditionalRuntimeGate.state }, null, 2));
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
