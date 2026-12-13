// Verify receipt fidelity/completeness. Not an approval or a conformance pass.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { corpus, verifyInputs, normalize } from './collect.mjs';
import { prepareMigration } from '../specification/migration.mjs';
import { blob, priorNode, currentNode } from '../build-npm/node-requalification.mjs';

const directory = process.argv[2];
const snapshotDirectory = 'conformance/stable-core/evidence/authority-dag';
assert(directory, 'Use: verify.mjs OUTPUT_DIRECTORY [--snapshot]');
const report = JSON.parse(readFileSync(path.join(directory, 'report.json')));
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
verifyInputs();
assert.equal(report.task, 'NF-126'); assert.equal(report.outcome, 'qualified-with-notes');
assert.equal(report.taskCompleted, true); assert.equal(report.mandatoryRequirementsWaived, false);
assert.equal(report.canonicalEnvironment, true);
const historical = process.argv.includes('--historical');
assert.equal(report.environment.node, historical ? priorNode : currentNode); assert.equal(report.environment.python.version, '3.12.15');
assert.equal(report.subjectRevision, corpus.subjectRevision);
assert.equal(report.corpusSha256, sha(readFileSync('conformance/stable-core/corpus.json')));
assert.deepEqual(report.observations.map(r => r.caseId), corpus.cases.map(c => c.id));
assert.equal(report.newCases, corpus.cases.length); assert.equal(report.retainedCases, 447);
assert.deepEqual(report.retainedEvidence.comparison, {matches:136,differences:5,outsideCommonScope:306});
const evidenceBytes = file => historical ? blob(report.producerRevision, file) : readFileSync(file);
for (const pin of [...report.harnessPins, ...report.subjectPins]) assert.equal(sha(evidenceBytes(pin.file)), pin.sha256, pin.file);
assert.deepEqual(report.repeatability, {reference:true,python:true,cli:true,inputMutation:'none'});
let semantic = 0;
for (const [i,row] of report.observations.entries()) {
  const item = corpus.cases[i]; assert.equal(row.profile, item.profile);
  assert.notEqual(row.reference.state, 'error'); assert.notEqual(row.python.state, 'error');
  if (['schema','semantic'].includes(row.profile)) {
    assert.equal(row.schemaOracle.reference, row.reference.schemaValid === item.expectedSchemaValid ? 'passed' : 'failed');
    assert.equal(row.schemaOracle.python, row.python.state !== 'observed' ? 'not-tested' : row.python.schemaValid === item.expectedSchemaValid ? 'passed' : 'failed');
    assert.equal(row.comparison.schemaValidity, row.reference.schemaValid === row.python.schemaValid ? 'match' : 'different');
    assert.equal(row.comparison.diagnostics, JSON.stringify(row.reference.diagnostics.map(normalize)) === JSON.stringify(row.python.diagnostics.map(normalize)) ? 'match' : 'different');
  }
  if (row.profile === 'semantic') {
    semantic++; assert.equal(row.semanticQualification, 'passed-specific-negative-in-both-static-interfaces');
    assert.equal(row.reference.native.checks.semantic, 'not-evaluated');
  }
}
assert.equal(semantic, 11);
assert.equal(report.schema.oracleFailures.length, 0, 'Mandatory schema failures cannot complete qualification');
assert.equal(report.schema.notTested.length, 0, 'Mandatory missing schema evidence cannot complete qualification');
assert.equal(report.mandatoryGates.find(g => g.id === 'schema-declared-scope').state, 'passed-scoped');
assert.equal(report.mandatoryGates.find(g => g.id.includes('semantic')).state, 'passed-scoped');
assert.equal(report.conditionalRuntimeGate.state, 'not-applicable-to-static-subjects');
assert.equal(report.conditionalRuntimeGate.qualifiedOneZeroRuntime, false);
assert.equal(report.claims.publishedOneZero, false); assert.equal(report.claims.externalAdoption, 'not-observed');
assert.equal(report.migration[0].exactRollback, true); assert.equal(report.migration[0].generalMigration, 'unsupported');
for (const row of report.compatibility) {
  assert.equal(row.observations.length, 6);
  for (const observed of row.observations) {
    const expectedSuccess = row.dialect === '0.1' || observed.subject === 'source-cli';
    assert.equal(observed.exitCode === 0, expectedSuccess); assert.equal(observed.native.executionAuthorized, false);
  }
}
assert.equal(report.runtime[0].oneZero.state, 'unsupported');
assert.equal(report.runtime[0].oneZero.reason, 'version-unsupported');
assert.equal(report.runtime[0].effectsExecuted, false); assert.equal(report.runtime[0].independentRuntime, false);
const semanticsBytes = readFileSync(path.join(directory, 'semantic-report.json'));
assert.equal(sha(semanticsBytes), report.semanticReportSha256);
const semantics = JSON.parse(semanticsBytes);
assert.equal(semantics.producerRevision, report.producerRevision);
assert.equal(semantics.outcome, 'passed-scoped');
assert.equal(semantics.rules.requiredWitnesses, 11);
assert.equal(semantics.rules.schemaRefusalsSubstituted, 0);
assert.deepEqual(semantics.subjectPins, report.semantic.subjectPins);
for (const pin of semantics.subjectPins) assert.equal(sha(evidenceBytes(pin.file)), pin.sha256, pin.file);
assert(semantics.observations.every(r => r.qualified && r.agreement));
assert.equal(semantics.retainedObservations.count, 254);
assert.equal(semantics.retainedObservations.unchanged, true);
assert.equal(sha(readFileSync('conformance/stable-core/evidence/semantic-report.json')), semantics.retainedObservations.reportSha256);
assert.equal(semantics.authorityDagRegression.state, 'passed');
assert.equal(semantics.authorityDagRegression.timeoutMs, 5000);
assert.equal(semantics.authorityDagRegression.cases.length, 3);
for (const regression of semantics.authorityDagRegression.cases) {
  assert.equal(regression.schemaValid, true); assert.equal(regression.withinBudget, true);
  assert.equal(regression.javascript, regression.python);
}

if (process.argv.includes('--snapshot')) {
  const snapshot = JSON.parse(readFileSync(path.join(snapshotDirectory, 'requalified-report.json')));
  const comparable = value => ({...value,producerRevision:'producer-ref-checked-separately',semanticReportSha256:'raw-semantic-bytes-checked-separately'});
  if (!historical) {
    // Compare all observations as before. Only named tool provenance advances.
    snapshot.environment.node = currentNode;
    for (const [pins, file] of [[snapshot.harnessPins, 'scripts/conformance/collect.mjs'],
      [snapshot.subjectPins, 'scripts/specification-smoke.mjs']]) {
      pins.find(pin => pin.file === file).sha256 = sha(readFileSync(file));
    }
    const fixture = JSON.parse(readFileSync('fixtures/specification/1.0/migration.json'));
    snapshot.migration[0].recordSha256 = sha(JSON.stringify(prepareMigration(fixture.sources)));
  }
  assert.deepEqual(comparable(report), comparable(snapshot), 'New collection differs: retain and explain, never overwrite the oracle');
  const semanticSnapshot = JSON.parse(readFileSync(path.join(snapshotDirectory, 'semantic-report.json')));
  const semanticComparable = value => ({...value,producerRevision:'producer-ref-checked-separately'});
  assert.deepEqual(semanticComparable(semantics), semanticComparable(semanticSnapshot), 'Every raw semantic observation must replay, not merely its summary');
}
console.log(JSON.stringify({receiptVerification:'passed',taskOutcome:report.outcome,taskCompleted:report.taskCompleted,newCases:report.newCases,retainedCases:447,
  schemaOracleFailures:report.schema.oracleFailures.length,diagnosticShapeDifferences:report.schema.diagnosticShapeDifferences.length,
  parserDifferences:report.parserDifferences,semanticMandatoryQualified:semantic}));
