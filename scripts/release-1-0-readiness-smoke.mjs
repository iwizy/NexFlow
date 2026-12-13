#!/usr/bin/env node
// Verify the prepared review and emit an exact-HEAD technical record; no release authority.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdirSync,mkdtempSync,cpSync,rmSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import path from 'node:path';
import {tmpdir} from 'node:os';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import { blob, priorNode, currentNode, verifyCurrentInput } from './build-npm/node-requalification.mjs';
const read=p=>readFileSync(p),json=p=>JSON.parse(read(p));
const sha=b=>createHash('sha256').update(b).digest('hex');
const git=(...args)=>execFileSync('git',args,{maxBuffer:32*1024*1024}).toString().trim();
const e=json('release/1.0/evidence.json'),r=json('release/1.0/record.json');
assert.equal(git('status','--porcelain'),'','Use a clean committed exact revision');
assert.equal(e.task,'NF-127');
assert.equal(e.sourceBaseline.revision,'0f19ae74041f1afaa6afc08f4196169cc1c1205e');
git('merge-base','--is-ancestor',e.sourceBaseline.revision,'HEAD');
assert.equal(git('rev-parse',e.sourceBaseline.revision+'^{tree}'),e.sourceBaseline.tree);
const transition = json('release/1.0/node-security-requalification.json');
assert.equal(transition.priorNode, priorNode);
assert.equal(transition.currentNode, currentNode);
const reviewedRevision = 'a37d10a92f24a2a5c57f9c2212fa0f1e7807b8d0';
assert.equal(transition.previousDevelop, reviewedRevision);
git('merge-base','--is-ancestor',reviewedRevision,'HEAD');
const transitionPins = new Map(transition.changedInputs.map(pin => [pin.path, pin.sha256]));
assert.equal(transitionPins.size,transition.changedInputs.length);
for (const [file, digest] of transitionPins) {
  assert.equal(sha(read(file)), digest, file);
  assert.equal(sha(blob('HEAD', file)), digest, file);
}
const transitionRecord = 'release/1.0/node-security-requalification.json';
for (const file of git('diff','--name-only',reviewedRevision,'HEAD').split('\n').filter(Boolean)) {
  assert(transitionPins.has(file) || file === transitionRecord, 'Unreviewed transition file: ' + file);
}

for(const pin of e.protectedTrees){
  assert.equal(git('rev-parse',e.sourceBaseline.revision+':'+pin.path),pin.tree,pin.path);
  for (const file of git('diff','--name-only',e.sourceBaseline.revision,'HEAD','--',pin.path).split('\n').filter(Boolean)) {
    assert(transitionPins.has(file), 'Unreviewed implementation change: ' + file);
  }
}
for(const pin of e.sourceInputs){
  assert.equal(sha(blob(e.sourceBaseline.revision, pin.path)),pin.sha256,pin.path);
  if (!transitionPins.has(pin.path)) assert.equal(sha(read(pin.path)),pin.sha256,pin.path);
}
for (const pin of e.reviewInputs) {
 assert.equal(sha(blob(reviewedRevision, pin.path)),pin.sha256,pin.path);
 if (!transitionPins.has(pin.path)) assert.equal(sha(read(pin.path)),pin.sha256,pin.path);
}
for (const pin of e.retainedInputs) assert.equal(sha(read(pin.path)),pin.sha256,pin.path);
assert(e.reviewInputs.length>=15,'Bind actual reviewed documentation and maintenance tools');
const forward=new Set([...e.reviewInputs.map(p=>p.path), ...transitionPins.keys()]);
for(const file of git('diff','--name-only',e.sourceBaseline.revision,'HEAD').split('\n').filter(Boolean))assert(forward.has(file)||file.startsWith('release/1.0/'),'Unreviewed source change: '+file);
assert(e.baselineChecks.length===15&&e.baselineChecks.every(c=>c.head_sha===e.sourceBaseline.revision&&c.conclusion==='success'));
assert.equal(e.previousMilestone.tag,'v0.9.0');git('merge-base','--is-ancestor',e.previousMilestone.commit,e.sourceBaseline.revision);
assert.equal(e.scope.manifestSpecVersion,'1.0');assert.equal(e.scope.specificationStatus,'Accepted');
assert.equal(e.scope.legacyManifestSpecVersion,'0.1');assert.equal(e.scope.legacyStatus,'Draft');
for(const key of ['runtime','generalMigration','trustedSigning','publicationAuthorized','personalReleaseApprovalClaimed','independentHumanReviewClaimed'])assert.equal(e.scope[key],false,key);
const expected=['core manifest semantics are stable','required fields and reference rules are stable','conformance vocabulary is stable','validation behavior is documented','compatibility and migration policy are clear','security model and approval gate requirements are normative','provider and runtime neutrality are preserved'];
assert.deepEqual(e.releaseCriteria.map(c=>c.criterion),expected);
const plan=read('docs/release-plan.md').toString().replace(/\s+/gu,' ');
for(const c of e.releaseCriteria){assert.equal(c.status,'passed',c.id);assert(plan.includes(c.criterion),c.id);assert(c.summary.length>20);}
assert.match(read('rfcs/RFC-0027-stable-core-contracts.md').toString(),/^Accepted\b/mu);
const adopted=json('rfcs/reviews/2026-12-05-stable-core-adoption.json');assert.equal(adopted.status,'accepted');
const originalSchema=json('release/candidate-readiness.schema.json'),schema=json('release/1.0/candidate-readiness.schema.json');
const expectedSchema=structuredClone(originalSchema);
expectedSchema.$id='https://nexflow.dev/release/1.0/candidate-readiness.schema.json';
expectedSchema.title='NexFlow 1.0 Source Candidate Readiness Record';
expectedSchema.properties.candidate.properties.specVersion={const:'1.0'};
assert.deepEqual(schema,expectedSchema,'Preserve every mandatory guard of the existing readiness format');
const ajv=new Ajv2020({strict:false,allErrors:true});addFormats(ajv);const validate=ajv.compile(schema);
assert(validate(r),JSON.stringify(validate.errors));
assert.equal(r.candidate.commit,e.sourceBaseline.revision);assert.equal(r.candidate.specVersion,'1.0');assert.equal(r.candidate.proposedTag,'v1.0.0');
assert.equal(r.decision.outcome,'ready-with-notes');assert.deepEqual(r.blockers,[]);
for(const key of Object.keys(r.checks)){
  const invalid=structuredClone(r);invalid.checks[key].status='failed';assert(!validate(invalid),'Mandatory failure cannot become a note: '+key);
  invalid.checks[key].status='not-evaluated';assert(!validate(invalid),'Missing mandatory evidence cannot become a note: '+key);
}
const blocked=structuredClone(r);blocked.blockers=[{id:'missing-mandatory-evidence',summary:'Missing mandatory input'}];assert(!validate(blocked));
const security=json('release/1.0/inputs/security-report.json'),packages=json('release/1.0/inputs/package-checks.json'),boundaries=json('release/1.0/inputs/installed-boundaries.json');
assert.equal(security.sourceRevision,e.sourceBaseline.revision);assert.deepEqual(security.unresolved,[]);
const originalPolicy = blob(e.sourceBaseline.revision, 'scripts/test/reference-security-policy.json');
assert.equal(security.scanner.policySha256,sha(originalPolicy));
verifyCurrentInput('scripts/test/reference-security-policy.json', originalPolicy);
assert.deepEqual(security.graphs.map(g=>[g.name,g.matchedAdvisoryInstances]),[['delivered-library',0],['delivered-cli',0],['maintenance',4],['validation-build',0],['npm-tool',14]]);
assert.equal(packages.sourceRevision,e.sourceBaseline.revision);assert.equal(boundaries.candidateSourceRevision,e.sourceBaseline.revision);
assert.equal(packages.records.length,54);assert(packages.records.every(c=>c.result==='passed'));
assert.equal(boundaries.records.length,30);assert(boundaries.records.every(c=>c.result==='passed'));
assert.deepEqual(packages.artifacts,boundaries.artifacts);assert.deepEqual(packages.artifacts,security.artifacts);
for(const target of ['linux-amd64','macos-arm64','windows-amd64']){
 const n=json('release/1.0/inputs/authoring-'+target+'.json');assert.equal(n.sourceRevision,e.sourceBaseline.revision);assert.equal(n.assertions,157);assert.equal(n.beforeAfterRollback,'passed');
}
// Check every retained raw observation and current source pin using the accepted verifier.
const receipt=json('release/1.0/inputs/qualification-receipt.json');
assert.equal(receipt.producerRevision,e.sourceBaseline.revision);
assert.equal('sha256:'+receipt.archiveSha256,e.downloadedArchives.find(a=>a.id===receipt.artifactId).digest);
const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;
const scratch=mkdtempSync(path.join(tmpdir(),'nexflow-10-receipt-'));
try{
 for(const member of receipt.members){
  const bytes=read(member.snapshotPath);assert.equal(sha(bytes),member.snapshotSha256);
  const value={...JSON.parse(bytes),producerRevision:'producer-ref-checked-separately',...(member.type==='report'?{semanticReportSha256:'raw-semantic-bytes-checked-separately'}:{})};
  assert.equal(sha(Buffer.from(JSON.stringify(canonical(value)))),member.normalizedSha256);
  cpSync(member.snapshotPath,path.join(scratch,member.archiveMember));
 }
 execFileSync(process.execPath,['scripts/conformance/verify.mjs',scratch,'--snapshot','--historical'],{stdio:'pipe'});
}finally{rmSync(scratch,{recursive:true,force:true});}
const revision=git('rev-parse','HEAD');const exact=structuredClone(r);
exact.candidate.commit=revision;exact.candidate.evaluatedAt=new Date().toISOString();
exact.candidate.label='1.0 Stable Core source/static technical candidate; complete exact-head CI required separately';
assert(validate(exact),JSON.stringify(validate.errors));
const result={task:'NF-127',producerRevision:revision,sourceTree:git('rev-parse','HEAD^{tree}'),implementationBaseline:e.sourceBaseline.revision,
 reviewEvidenceSha256:sha(read('release/1.0/evidence.json')),reviewInputs:e.reviewInputs.filter(pin=>!transitionPins.has(pin.path)).concat(transition.changedInputs),nodeRequalificationSha256:sha(read(transitionRecord)),technicalReadiness:'ready-with-notes',criteria:7,
 completeExactHeadCi:'required-separately',publicationAuthorized:false,publicDownloadVerified:false,record:exact};
if(process.argv[2]){mkdirSync(path.dirname(path.resolve(process.argv[2])),{recursive:true});writeFileSync(process.argv[2],JSON.stringify(result,null,2)+'\n');}
console.log(JSON.stringify({task:result.task,producerRevision:revision,technicalReadiness:result.technicalReadiness,criteria:7,publicationAuthorized:false,publicDownloadVerified:false}));
