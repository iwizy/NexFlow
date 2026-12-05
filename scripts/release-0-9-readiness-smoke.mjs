#!/usr/bin/env node
// Verify the published review snapshot and unchanged current source contracts.
// Passing this historical verifier grants no future release authority.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import {verifyStableCoreAdoption} from './lib/stable-core-adoption.mjs';

const read=p=>readFileSync(p),json=p=>JSON.parse(read(p));
const sha=b=>createHash('sha256').update(b).digest('hex');
const git=(...args)=>execFileSync('git',args);
const e=json('release/0.9/evidence.json'),r=json('release/0.9/record.json');
const ajv=new Ajv2020({strict:false,allErrors:true});addFormats(ajv);
const validate=ajv.compile(json('release/candidate-readiness.schema.json'));
assert(validate(r),JSON.stringify(validate.errors));
assert.equal(e.task,'NF-124');assert.equal(r.candidate.commit,e.sourceBaseline.revision);
git('merge-base','--is-ancestor',e.sourceBaseline.revision,'HEAD');
assert.equal(git('rev-parse',e.sourceBaseline.revision+'^{tree}').toString().trim(),e.sourceBaseline.tree);
assert.equal(r.candidate.proposedTag,'v0.9.0');assert.equal(r.candidate.specVersion,'0.1');
assert.equal(e.scope.manifestSpecVersion,'0.1');assert.equal(e.scope.specificationStatus,'Draft');
assert.equal(e.scope.distribution,'repository-source');
for(const key of ['newManifestDialect','newPackagePublication','newRuntime','publicationAuthorized','personalReleaseApprovalClaimed','independentHumanReviewClaimed'])assert.equal(e.scope[key],false,key);
assert.equal(e.scope.policyAcceptanceRecorded,true);
const publishedReview='c7e9e06c062450ac02faea63423bb35e5c64490c';
git('merge-base','--is-ancestor',publishedReview,'HEAD');
const reviewed=file=>git('show',publishedReview+':'+file);
const synchronized=new Map(e.policy.synchronizedInputs.map(pin=>[pin.path,pin]));
// Current owning documentation advances under the separately recorded RFC-0027
// decision. Original published review/source pins below remain immutable, and
// the accepted RFC-0026 P1-P6 bytes are still checked in full.
const currentCoreDocuments=verifyStableCoreAdoption().documents;
// Published 0.9 pins remain checked against their original Git blobs. The
// separately qualified current build tool/CI route may advance after release.
// Schema, implementation, locks and accepted policy guards remain exact.
const currentBuildInputs=new Set(['scripts/reference-security-collect.mjs','scripts/reference-cli-smoke.mjs','.github/workflows/stabilization-release-review.yml']);
assert.deepEqual([...synchronized.keys()].sort(),['docs/compatibility-matrix.md','docs/compatibility.md','docs/governance.md','docs/versioning.md']);
for(const pin of synchronized.values()){
  assert.equal(sha(reviewed(pin.path)),pin.sha256,pin.path);
  // Only the non-normative current-release matrix summary advances.
  if(pin.path!=='docs/compatibility-matrix.md'&&!currentCoreDocuments.has(pin.path))assert.equal(sha(read(pin.path)),pin.sha256,pin.path);
}
for(const pin of e.sourceInputs){
  assert.equal(sha(git('show',e.sourceBaseline.revision+':'+pin.path)),pin.sha256,pin.path);
  // The explicitly adopted version/support document advances through its own
  // exact review pin. All other baseline source/schema/tool/lock pins stay exact.
  const advanced=synchronized.get(pin.path);
  if(advanced)assert.equal(pin.path,'docs/versioning.md');
  if(!currentBuildInputs.has(pin.path)&&!currentCoreDocuments.has(pin.path))assert.equal(sha(read(pin.path)),advanced?.sha256??pin.sha256,pin.path);
}
assert.equal(e.sourceInputs.length,93);
// Current release summaries advance after publication; original reviewed bytes
// remain exact Git blobs. All other review inputs stay byte-exact today.
const forwardStatus=new Set(['README.md','CHANGELOG.md','docs/index.md','docs/roadmap.md','docs/release-plan.md','docs/compatibility-matrix.md','release/README.md','rfcs/README.md','docs/feature-status-registry.md','scripts/release-0-9-readiness-smoke.mjs']);
for(const pin of e.reviewInputs){
  assert.equal(sha(reviewed(pin.path)),pin.sha256,pin.path);
  if(!forwardStatus.has(pin.path)&&!currentBuildInputs.has(pin.path)&&!currentCoreDocuments.has(pin.path))assert.equal(sha(read(pin.path)),pin.sha256,pin.path);
}
for(const p of e.prerequisites){
  git('merge-base','--is-ancestor',p.revision,e.sourceBaseline.revision);
  assert(p.ci.length>=11&&p.ci.every(c=>c.headSha===p.revision&&c.conclusion==='success'));
}
const currentRfc=read(e.policy.rfc),decision=json(e.policy.maintainerDecision);
assert.match(currentRfc.toString(),/^## Status\s+Accepted\b/mu);
assert.equal(e.policy.accepted,true);assert.equal(decision.status,'accepted');
assert.equal(decision.acceptedBy,'Alexander Agafonov');assert.equal(decision.acceptedOn,'2026-12-01');
assert.equal(decision.proposal.revision,'42fab29fb5ff14ab9d8f961481fa46a1e38f2a00');
assert.equal(decision.proposal.path,e.policy.rfc);
git('merge-base','--is-ancestor',decision.proposal.revision,'HEAD');
const original=git('show',decision.proposal.revision+':'+decision.proposal.path);
assert.equal(sha(original),decision.proposal.sha256);assert.equal(sha(original),e.policy.proposalSha256);
const rules=bytes=>bytes.toString().split(/^## (?:Proposed|Adopted) Rules\n/mu)[1].split('## Ownership And Adoption\n')[0];
assert.equal(rules(currentRfc),rules(original),'Adopted P1-P6 text must match the approved proposal');
assert.equal(sha(Buffer.from(rules(currentRfc))),decision.proposal.policyTextSha256);
assert.deepEqual(decision.proposal.rules,['P1','P2','P3','P4','P5','P6']);
assert.equal(sha(currentRfc),e.policy.acceptedRfcSha256);
assert.equal(decision.effectiveBoundary.releasePublicationAuthorized,false);
assert.equal(decision.effectiveBoundary.stableCoreDecisionsAccepted,false);
assert.equal(r.decision.outcome,'ready-with-notes');
assert.equal(r.checks['compatibility-migrations'].status,'passed');
assert.equal(r.checks['rfc-governance'].status,'passed');assert.deepEqual(r.blockers,[]);
const plan=read('docs/release-plan.md').toString().replace(/\s+/gu,' ');
assert.equal(e.releaseCriteria.length,5);
for(const c of e.releaseCriteria){assert(plan.includes(c.criterion));assert(['passed','blocked'].includes(c.status));}
assert.equal(e.releaseCriteria.filter(c=>c.status==='blocked').length,0);
assert.equal(e.releaseCriteria.at(-1).criterion,'version support and compatibility policy are ready for stable release');
assert.equal(e.releaseCriteria.at(-1).status,'passed');
// Restoring a mandatory blocked check must still prevent a readiness claim.
for(const outcome of ['ready','ready-with-notes']){
  const invalid=structuredClone(r);invalid.decision.outcome=outcome;
  invalid.checks['compatibility-migrations'].status='blocked';
  invalid.blockers=[{id:'stable-version-support-policy',summary:'Missing policy adoption'}];
  assert(!validate(invalid),'Blocked checks cannot become readiness notes');
}
const inventory=read('docs/0.9/breaking-change-inventory.md').toString();
const ids=[...inventory.matchAll(/^### (C\d{2}): (.+)$/gmu)].map(m=>({id:m[1],title:m[2]}));
assert.deepEqual(e.stableCoreDecisions.map(({id,title})=>({id,title})),ids);
assert.equal(ids.length,18);assert(e.stableCoreDecisions.every(d=>d.status==='pending-for-included-stable-contract'));
const fixture=json('fixtures/stabilization/migrations.json');
const before=JSON.parse(git('show',e.sourceBaseline.revision+':fixtures/stabilization/migrations.json'));
before.routes.find(route=>route.id==='credential-policy').inventory=['C09'];
assert.deepEqual(fixture,before,'Only the credential-route inventory citation changes');
const q=json('release/0.9/inputs/nf123-package-checks.json'),s=json('release/0.9/inputs/nf123-installed-boundaries.json');
const n=json('release/0.9/inputs/nf123-security-report.json'),p=json('release/0.9/inputs/nf123-provenance.json');
assert.equal(q.sourceRevision,e.retainedQualification.revision);assert.equal(s.candidateSourceRevision,q.sourceRevision);
assert.equal(n.sourceRevision,q.sourceRevision);assert.equal(p.sourceRevision,q.sourceRevision);
assert.equal(q.records.length,54);assert(q.records.every(x=>x.result==='passed'));
assert.equal(s.records.length,30);assert(s.records.every(x=>x.result==='passed'));
assert.deepEqual(q.artifacts,s.artifacts);assert.deepEqual(q.artifacts,n.artifacts);assert.deepEqual(q.artifacts,p.artifacts);
assert.deepEqual(n.unresolved,[]);assert.equal(n.outcome,'qualified-with-bounded-tooling-risks');assert.equal(n.graphs.length,5);
assert.equal(n.scanner.policySha256,sha(read('scripts/test/reference-security-policy.json')));
assert.equal(e.reviewMode.adoptedPolicyRevision,'2cd3b442d4549f0e5c1cd4c4363f9449796010df');
assert.equal(e.previousMilestone.tag,'v0.8.0');assert.equal(e.previousMilestone.published,true);
const retained=json('docs/0.8/nf-120-evidence/summary.json');
assert.equal(retained.comparison.filter(c=>c.comparison==='different').length,5);
assert.equal(e.retainedFindings.commonCases,141);assert.equal(e.retainedFindings.exactMatches,136);assert.equal(e.retainedFindings.outsideCommonScope,306);
console.log(JSON.stringify({task:'NF-124',producerRevision:git('rev-parse','HEAD').toString().trim(),sourceBaseline:e.sourceBaseline.revision,
  reviewedReleaseRevision:publishedReview,evidenceSha256:sha(read('release/0.9/evidence.json')),policyProposalSha256:e.policy.proposalSha256,
  preparationConsistent:true,releaseOutcome:r.decision.outcome,releaseReady:true,policyAccepted:true,blockers:r.blockers,
  manifestSpecVersion:'0.1',specificationStatus:'Draft',publicationAuthorized:false},null,2));
