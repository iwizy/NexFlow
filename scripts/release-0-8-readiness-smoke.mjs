#!/usr/bin/env node
// Review source scope and retained evidence. This program cannot publish or grant authority.
import assert from 'node:assert/strict';
import { verifyCurrentInput } from './build-npm/node-requalification.mjs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import { parse } from 'yaml';

const dir = 'release/0.8/';
const read = file => readFileSync(file,'utf8');
const json = file => JSON.parse(read(file));
const digest = value => createHash('sha256').update(value).digest('hex');
const git = (...args) => execFileSync('git',args,{encoding:'utf8'}).trim();
const record = json(dir+'record.json'), evidence = json(dir+'evidence.json');
const retained = json('docs/0.8/nf-120-evidence/summary.json');
const resolution = json(dir+'reconciliation.json');
const source = '6d8e96074e056efce3c96499c928076ac1050ec5';
const ajv = new Ajv2020({strict:false,allErrors:true}); addFormats(ajv);
const validate = ajv.compile(json('release/candidate-readiness.schema.json'));
assert(validate(record),JSON.stringify(validate.errors));
assert.equal(evidence.sourceRevision,source); assert.equal(record.candidate.commit,source);
assert.equal(record.candidate.proposedTag,'v0.8.0');
assert.equal(record.candidate.specVersion,'0.1');
assert.equal(evidence.versionDecision.specVersion,'0.1');
assert.equal(evidence.versionDecision.status,'Draft');
assert.equal(evidence.versionDecision.newManifestDialect,false);
assert.equal(evidence.versionDecision.retainedAcceptanceNarrowing,true);
assert.equal(record.decision.outcome,'ready-with-notes');
assert.deepEqual(record.blockers,[]);
assert.equal(evidence.scope.distribution,'repository-source');
for(const field of ['publicationAuthorized','personalReviewClaimed','independentHumanReviewClaimed','newRuntime','newPackagePublication']) assert.equal(evidence.scope[field],false);
git('merge-base','--is-ancestor',source,'HEAD');
assert.equal(git('rev-parse',source+'^{tree}'),evidence.sourceTree);
for(const pin of evidence.sourceInputs){
  assert.equal(digest(execFileSync('git',['show',source+':'+pin.path])),pin.sha256,pin.path);
  // Dated advisory and version/support guidance retain their exact historical
  // Git bytes above. Current policy advances through its own adoption/review,
  // never retroactively attributed to the 0.8 technical assessment.
  if(!['scripts/test/reference-security-policy.json','docs/versioning.md','scripts/interoperability-compare.mjs','scripts/interoperability-comparison-smoke.mjs','scripts/reference-security-collect.mjs'].includes(pin.path))verifyCurrentInput(pin.path,execFileSync('git',['show',source+':'+pin.path]));
}
for(const pin of evidence.reviewInputs){
  // Preserve the reviewed text as a Git blob; later current-status documentation
  // may evolve without pretending this historical review examined that text.
  let bytes=readFileSync(pin.path);
  if(digest(bytes)!==pin.sha256)bytes=execFileSync('git',['cat-file','blob',pin.gitBlob]);
  assert.equal(digest(bytes),pin.sha256,pin.path);
  assert.match(pin.gitBlob,/^[0-9a-f]{40}$/u);
  assert.equal(execFileSync('git',['hash-object','--stdin'],{input:bytes,encoding:'utf8'}).trim(),pin.gitBlob);
}
assert.equal(evidence.candidateCI.length,11);
assert(evidence.candidateCI.every(run=>run.sourceRevision===source&&run.conclusion==='success'));
assert.equal(evidence.prerequisites.length,2);
for(const task of evidence.prerequisites){
  git('merge-base','--is-ancestor',task.mergeRevision,source);
  assert(task.ci.length>=10&&task.ci.every(run=>run.sourceRevision===task.mergeRevision&&run.conclusion==='success'));
}
assert.equal(evidence.previousMilestone.tag,'v0.7.0');
assert.equal(evidence.previousMilestone.published,true);
assert.equal(evidence.previousMilestone.revision,'eb1a6cbe0c1a753c88b7d07119df74ced53ced56');
assert.equal(resolution.oracleChanged,false);
assert.equal(resolution.fullDiagnosticParity,false);
assert.equal(resolution.runtimeExperiments,'not-run');
assert.equal(resolution.commonCases,141);assert.equal(resolution.exactMatches,136);
assert.equal(resolution.retainedDifferences,5);assert.equal(resolution.outsideCommonScope,306);
const different = retained.comparison.filter(row=>row.comparison==='different');
assert.deepEqual(resolution.cases.map(row=>row.caseId),different.map(row=>row.caseId));
for(const [index,row] of resolution.cases.entries()){
  assert(['explicit-unsupported','specification-ambiguity','implementation-defect'].includes(row.classification));
  assert.equal(row.status,'resolved-with-notes');
  assert.equal(row.rawComparison,'different');assert.equal(row.rawFindingRetained,true);
  assert.deepEqual(row.retainedDifferences,different[index].differences);
  assert.equal(row.implementationDefectEstablished,false);assert.equal(row.implementationChanged,false);
  assert(read(row.owningDocument).includes('0.8'));
}
assert.equal(retained.comparison.length,447);
assert.equal(retained.corpusSha256,evidence.corpusSha256);
const reportDir = process.argv[2] ? path.resolve(process.argv[2]) : path.resolve('docs/0.8/nf-120-evidence');
const current = json(path.join(reportDir,'summary.json'));
assert.deepEqual(current.comparison,retained.comparison,'Current findings changed; reconsider dispositions');
assert.deepEqual(current.rawHashes,retained.rawHashes,'Native outputs changed; requalify the scope');
assert(Object.values(current.repeatability).every(item=>item.rawOrderAndValuesEqual&&item.inputMutation==='none'&&item.runs===2));
for(const subject of ['reference','python']){
  const report=json(path.join(reportDir,subject+'.json'));
  assert.equal(report.results.length,447);
  assert(report.results.every(row=>row.executionAuthorized===false&&row.checks.runtimeExecution==='not-run'&&row.checks.extensionExecution==='not-run'));
  assert(report.results.filter(row=>row.profile==='runtime-boundary').every(row=>row.state==='unsupported'));
}
const checks=json(dir+'source-checks.json');
assert.equal(checks.sourceRevision,source);
assert.equal(checks.checks.length,26);assert(checks.checks.every(item=>item.exitCode===0));
const schemaWorkflow=parse(read('.github/workflows/schema-smoke.yml'));
const schemaCommands=Object.values(schemaWorkflow.jobs).flatMap(job=>job.steps.flatMap(step=>(step.run??'').split('\n')
  .map(line=>line.trim()).filter(line=>line.startsWith('npm run ')||line.startsWith('node scripts/'))));
assert.deepEqual(checks.schemaWorkflowChecks.map(item=>item.command),schemaCommands);
assert(checks.schemaWorkflowChecks.every(item=>item.exitCode===0));
const packages=json(dir+'security/package-checks.json'), boundaries=json(dir+'security/installed-boundaries.json');
assert.equal(packages.sourceRevision,source);assert.equal(boundaries.candidateSourceRevision,source);
assert.equal(packages.records.length,54);assert(packages.records.every(row=>row.result==='passed'));
assert.equal(boundaries.records.length,30);assert(boundaries.records.every(row=>row.result==='passed'));
assert.deepEqual(packages.artifacts,boundaries.artifacts);
const npm=json(dir+'security/npm-security.json');
assert.equal(npm.sourceRevision,source);assert.equal(npm.outcome,'qualified-with-bounded-tooling-risks');
assert.deepEqual(npm.unresolved,[]);assert.equal(npm.graphs.length,5);
assert.equal(npm.scanner.policySha256,digest(execFileSync('git',['show',source+':scripts/test/reference-security-policy.json'])));
const python=json(dir+'security/python-advisories.json');
assert.equal(python.sourceRevision,source);assert.equal(python.packages.length,9);
assert.equal(python.lockSha256,digest(readFileSync('evaluation/prototypes/python/requirements.lock')));
assert.deepEqual(python.unavailable,[]);assert(python.notTested.length>0);
for(const item of python.packages){
  assert.deepEqual(item.matches,[],'New Python advisory requires review, not an automatic release pass');
  assert.equal(item.query.package.ecosystem,'PyPI');assert.equal(item.query.version,item.version);
  const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
  assert.equal(digest(Buffer.from(JSON.stringify(canonical(item.response)))),item.responseSha256);
}
const plan=read('docs/release-plan.md').replace(/\s+/gu,' ');
assert.equal(evidence.releaseCriteria.length,4);
for(const criterion of evidence.releaseCriteria){assert.equal(criterion.status,'covered-with-notes');assert(plan.includes(criterion.criterion));}
// A readiness record cannot erase the retained failures or grant publication.
const broken=structuredClone(record);broken.checks.validation.status='failed';assert(!validate(broken));
assert(read('docs/0.8/version-decision.md').includes('0.2'));
assert(read('docs/diagnostic-code-catalog.md').includes('eligible'));
console.log(JSON.stringify({task:'NF-121',outcome:record.decision.outcome,sourceRevision:source,
  reviewRevision:git('rev-parse','HEAD'),specVersion:'0.1',specificationStatus:'Draft',
  commonCases:141,exactMatches:136,retainedDifferences:5,outsideCommonScope:306,
  fullDiagnosticParity:false,runtimeExperiments:'not-run',publicationAuthorized:false},null,2));
