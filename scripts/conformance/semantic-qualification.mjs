// Source-bound observations, not schema agreement or a fictional runtime.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { isDeepStrictEqual } from 'node:util';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { sha256 } from '../specification/reader.mjs';
import { validateSources } from '../../specification/semantics/javascript.mjs';
import { corpus, materialize } from './inputs.mjs';
import { semanticControls, fields } from './semantic-controls.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
const witnessExpectations = [
  ['owner-unresolved', 'NF-REFERENCE-MISSING', '/tasks/0/owner'],
  ['task-self-cycle', 'NF-GRAPH-CYCLE', '/tasks'],
  ['task-two-cycle', 'NF-GRAPH-CYCLE', '/tasks'],
  ['step-self-cycle', 'NF-GRAPH-CYCLE', '/workflow'],
  ['artifact-duplicate', 'NF-DUPLICATE-IDENTITY', '/tasks/0/artifacts/1'],
  ['handoff-artifact-unresolved', 'NF-REFERENCE-MISSING', '/handoffs/0/artifacts/0'],
  ['required-approver-unresolved', 'NF-REFERENCE-MISSING', '/project/approvalGates/0/requiredApprovers/0'],
  ['approval-gate-unresolved', 'NF-REFERENCE-MISSING', '/permissions/0/approvalGate'],
  ['permission-subject-unresolved', 'NF-REFERENCE-MISSING', '/permissions/0/subjects/0'],
  ['event-type-unresolved', 'NF-REFERENCE-MISSING', '/workflow/stages/0/steps/0/emits/0'],
  ['replacement-self-cycle', 'NF-GRAPH-CYCLE', '/agentDefinitions'],
];
function js(entry) {
  return validateSources(entry.documents.map(d => ({ source: d.source, text: JSON.stringify(d.value) })), { effective: entry.effective });
}
function native(python, entries, timeout = 120000) {
  const env = Object.fromEntries(['PATH','SystemRoot','WINDIR','TEMP','TMP','TMPDIR','LANG','LC_ALL'].filter(k => process.env[k]).map(k => [k,process.env[k]]));
  const results = [];
  for (let i = 0; i < entries.length; i += 25) {
    const packet = entries.slice(i, i + 25).map(({ id, documents, effective }) => ({ id, documents, effective }));
    const run = spawnSync(python, ['-I', '-B', 'specification/semantics/python_validator.py'], {
      cwd: root, encoding: 'utf8', input: JSON.stringify(packet), timeout, maxBuffer: 8 * 1024 * 1024,
      env: { ...env, PYTHONDONTWRITEBYTECODE: '1', PYTHONUTF8: '1' },
    });
    assert(!run.error, `Native case batch ${i} failed: ${run.error?.code}`); assert.equal(run.signal, null); assert.equal(run.status, 0, 'Native semantic interpreter must actually run'); assert.equal(run.stderr, '');
    const observed = JSON.parse(run.stdout);
    assert.deepEqual(observed.map(r => r.caseId), packet.map(r => r.id));
    results.push(...observed.map(r => r.result));
  }
  return results;
}
export function collectSemantics(python) {
  const files = ['specification/semantics/fields.json', 'specification/semantics/javascript.mjs', 'specification/semantics/python_validator.py',
    'scripts/conformance/inputs.mjs', 'scripts/conformance/semantic-controls.mjs', 'scripts/conformance/semantic-qualification.mjs', 'evaluation/prototypes/python/requirements.lock'];
  const baseline = JSON.parse(readFileSync(path.join(root, fields.inventoryBaseline)));
  assert.equal(baseline.semanticReferenceRows.length, 86);
  assert.deepEqual([...new Set(fields.references.flatMap(r => r.inventoryRows ?? []))].sort((a, b) => a - b),
    Array.from({ length: 86 }, (_, i) => i), 'Every accepted reference row must remain included');
  const subjectPins = files.map(file => ({ file, sha256: sha256(readFileSync(path.join(root, file))) }));
  const witnesses = corpus.cases.filter(c => c.profile === 'semantic').map(item => {
    const expectation = witnessExpectations.find(r => 'semantic/' + r[0] === item.id);
    assert(expectation, 'No generic unsupported shortcut for a required witness');
    return { ...materialize(item), expected: 'invalid', code: expectation[1], path: expectation[2] };
  });
  const cases = [...witnesses, ...semanticControls()], before = sha256(JSON.stringify(cases));
  // Run the shared-branch regressions in real child processes first: the old
  // exponential JS walk must fail a bounded test rather than hang this collector.
  const dagCases = cases.filter(c => c.id.startsWith('control/shared-authority-dag-'));
  assert.equal(dagCases.length, 3);
  const authorityDagRegression = { timeoutMs: 5000, state: 'passed', cases: [] };
  const javascriptProbe = `import {readFileSync} from 'node:fs';
    import {validateSources} from './specification/semantics/javascript.mjs';
    const entry=JSON.parse(readFileSync(0,'utf8'));
    process.stdout.write(JSON.stringify(validateSources(entry.documents.map(d=>({source:d.source,text:JSON.stringify(d.value)})),{effective:entry.effective})));`;
  for (const entry of dagCases) {
    const packet = JSON.stringify({ documents: entry.documents, effective: entry.effective });
    const env = Object.fromEntries(['PATH','SystemRoot','WINDIR','TEMP','TMP','TMPDIR','LANG','LC_ALL'].filter(k => process.env[k]).map(k => [k,process.env[k]]));
    const run = spawnSync(process.execPath, ['--input-type=module', '-e', javascriptProbe], {
      cwd: root, encoding: 'utf8', input: packet, timeout: authorityDagRegression.timeoutMs, maxBuffer: 1024 * 1024, env,
    });
    assert(!run.error, entry.id + ': JS budget exceeded or process unavailable');
    assert.equal(run.signal, null); assert.equal(run.status, 0); assert.equal(run.stderr, '');
    const javascript = JSON.parse(run.stdout), pythonResult = native(python, [entry], authorityDagRegression.timeoutMs)[0];
    for (const result of [javascript, pythonResult]) {
      assert.equal(result.schemaValid, true); assert.equal(result.status, entry.expected);
      const codes = result.diagnostics.map(d => d.code);
      if (entry.code) assert(codes.includes(entry.code));
      assert.equal(codes.includes('NF-GRAPH-CYCLE'), entry.id.endsWith('-cycle'));
      assert.equal(result.executionAuthorized, false); assert.equal(result.runtime, 'not-run');
    }
    assert.deepEqual(javascript, pythonResult);
    authorityDagRegression.cases.push({ caseId: entry.id, inputSha256: sha256(JSON.stringify(entry.documents)),
      schemaValid: true, javascript: javascript.status, python: pythonResult.status, withinBudget: true,
      resources: javascript.resources, references: javascript.references });
  }
  const left = cases.map(js), right = native(python, cases);
  assert.deepEqual(cases.map(js), left, 'Reference must repeat without mutation');
  assert.deepEqual(native(python, cases), right, 'Native subject must repeat without mutation');
  const reversed = cases.map(c => ({ ...c, documents: [...c.documents].reverse() }));
  assert.deepEqual(reversed.map(js), left, 'Source order must not select authority');
  assert.deepEqual(native(python, reversed), right, 'Native source order must not select authority');
  assert.equal(sha256(JSON.stringify(cases)), before);
  const observations = cases.map((entry, i) => {
    for (const result of [left[i], right[i]]) {
      assert.equal(result.status, entry.expected, entry.id);
      if (entry.code) assert(result.diagnostics.some(d => d.code === entry.code && (!entry.path || d.path === entry.path)), entry.id + ': must diagnose the intended defect');
      assert.equal(result.executionAuthorized, false); assert.equal(result.runtime, 'not-run');
      assert.equal(result.truncated, false); assert.equal(result.schemaValid, true, 'A schema refusal cannot stand in for semantic qualification');
    }
    assert.deepEqual(left[i], right[i], entry.id + ': retain and resolve interpreter divergence');
    return { caseId: entry.id, inputSha256: sha256(JSON.stringify(entry.documents)), expected: { status: entry.expected, code: entry.code ?? null, path: entry.path ?? null },
      javascript: left[i], python: right[i], agreement: isDeepStrictEqual(left[i], right[i]), qualified: true };
  });
  const priorBytes = readFileSync(path.join(root, 'conformance/stable-core/evidence/semantic-report.json'));
  const prior = JSON.parse(priorBytes);
  assert.equal(prior.observations.length, 254);
  assert.deepEqual(observations.slice(0, prior.observations.length), prior.observations,
    'The authority repair must preserve every previously qualified observation');
  const sentinel = structuredClone(cases.find(c => c.id === 'control/full-static-positive'));
  const task = sentinel.documents.find(d => d.value.kind === 'TaskSet').value.tasks[0];
  task.owner = 'private-sentinel'; task.description = 'PRIVATE_SENTINEL_NF126';
  for (const result of [js(sentinel), native(python, [sentinel])[0]]) {
    assert(!JSON.stringify(result).includes('sentinel')); assert(!JSON.stringify(result).includes(root));
    assert.equal(result.status, 'invalid');
  }
  for (const pin of subjectPins) assert.equal(sha256(readFileSync(path.join(root, pin.file))), pin.sha256, 'Subject changed during collection');
  return { task: 'NF-126', producerRevision: git('rev-parse', 'HEAD'), outcome: 'passed-scoped',
    originalCorpusSha256: sha256(readFileSync(path.join(root, 'conformance/stable-core/corpus.json'))), inputSha256: before,
    subjectPins,
    independence: 'JavaScript DFS/reference lookup versus native Python dictionary lookup/Kahn graph algorithm; shared declarative field table, schemas and case inputs; no shared executable semantic backend',
    participation: { javascript: 'validateSources: bounded text reader plus static interpreter', python: 'validate_documents: native schema engine and independently implemented static algorithms on JSON values' },
    limits: ['Internal implementation experiment; no external adopter, human audit, authentication or runtime.',
      'Original prompt targets, parser/diagnostic differences and old CLI/fixture-host 1.0 refusals are preserved.',
      'Unknown required component-review evidence remains unsupported; no invented review state is accepted.',
      'Dynamic safety, approvals, revocation, provider eligibility and effects require a separately qualified enforcing host.'],
    rules: { resourceNamespaces: fields.resources.length, fieldSpecificReferencePaths: fields.references.length, baselineInventoryRows: baseline.semanticReferenceRows.length,
      requiredWitnesses: witnesses.length, additionalControls: cases.length - witnesses.length, schemaRefusalsSubstituted: 0 },
    authorityDagRegression,
    retainedObservations: { count: prior.observations.length, reportSha256: sha256(priorBytes), unchanged: true },
    repeatability: { javascript: true, python: true, reversedSourceOrder: true, inputMutation: 'none', redaction: 'passed' },
    observations };
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [python, output] = process.argv.slice(2), report = collectSemantics(python);
  writeFileSync(output, JSON.stringify(report, null, 2) + '\n', { flag: 'wx' });
  console.log(JSON.stringify({ outcome: report.outcome, rules: report.rules, cases: report.observations.length }));
}
