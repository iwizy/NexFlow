// Source/adoption consistency only; never evidence of implemented 1.0 semantics.
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {execFileSync} from "node:child_process";
import {readFileSync} from "node:fs";

const read=p=>readFileSync(p),json=p=>JSON.parse(read(p));
const sha=b=>createHash("sha256").update(b).digest("hex");
const git=(...args)=>execFileSync("git",args);
const rules=s=>s.slice(s.indexOf("### S1:"),s.indexOf("## C01-C18"));
const rows=s=>new Map([...s.matchAll(/^\| (C\d{2}) \|.*$/gmu)].map(m=>[m[1],m[0]]));
export function verifyStableCoreAdoption() {
  const record=json("rfcs/reviews/2026-12-05-stable-core-adoption.json");
  assert.equal(record.status,"accepted");assert.equal(record.acceptedBy,"Alexander Agafonov");
  assert.equal(record.acceptedOn,"2026-12-05");
  assert.equal(record.proposal.revision,"828813f06275e8c618bcadad11124637010e82b5");
  assert.equal(record.proposal.sha256,"8e04d279661151e474de73e6b5ae949b0eef9e8ace94b80b202a861cdf31120c");
  git("merge-base","--is-ancestor",record.proposal.revision,"HEAD");
  const original=git("show",record.proposal.revision+":"+record.proposal.path);
  assert.equal(sha(original),record.proposal.sha256);
  const source=read(record.proposal.path).toString();
  assert.match(source,/^## Status\s+Accepted\b/mu);
  assert.ok(source.includes("### S1:")&&source.includes("## C01-C18"));
  assert.equal(rules(source),rules(original.toString()),"Adopted S1-S6 clauses must retain the approved bytes");
  assert.equal(sha(rules(source)),record.proposal.ruleTextSha256);
  const previousRows=rows(original.toString()),currentRows=rows(source);
  assert.equal(previousRows.size,18);assert.equal(currentRows.size,18);
  for(const [id,before] of previousRows) {
    const update=record.dispositionEditorialUpdates[id];
    if(update)assert.equal(before.split(update.before).length,2);
    assert.equal(currentRows.get(id),update?before.replace(update.before,update.after):before,id);
  }
  assert.deepEqual(Object.keys(record.dispositionEditorialUpdates).sort(),["C01","C06","C18"]);
  assert.deepEqual(record.scopeDecision.slices,["S1","S2","S3","S4","S5","S6"]);
  assert.deepEqual(record.scopeDecision.inventoryIds,[...previousRows.keys()]);
  assert.equal(record.scopeDecision.accepted,true);
  assert.deepEqual(record.scopeDecision.excludedSemanticFields,["PromptSet.promptSets[].prompts[].appliesTo[]"]);
  for(const field of ["deprecatedFormsRemoved","singularWorkflowHintRemoved","wholeParentDraftRfcsAccepted"])assert.equal(record.scopeDecision[field],false);
  assert.equal(record.languageDecision.accepted,true);assert.equal(record.languageDecision.authoredSpecVersion,"1.0");
  assert.equal(record.languageDecision.selectedOption,"authored-1.0");
  assert.equal(record.languageDecision.schemaIdPrefix,"https://nexflow.dev/schemas/spec/1.0/");
  assert.equal(record.languageDecision.preserveExact01Tuples,true);
  assert.equal(record.languageDecision.automaticIntentConversion,false);
  assert.equal(record.languageDecision.rollbackRestoresRevokedAuthority,false);
  assert.equal(record.implementationAtAdoption.releasePublicationAuthorized,false);
  assert.equal(record.reviewMode.independentHumanReviewClaimed,false);
  const oldCatalog=git("show",record.proposal.revision+":"+record.proposal.catalogPath);
  assert.equal(sha(oldCatalog),record.proposal.catalogSha256);
  const baseline=JSON.parse(oldCatalog),catalog=json(record.proposal.catalogPath);
  for(const key of ["baseline","schemaInputs","owningSourceInputs","semanticReferenceRows","excludedSemanticFields","deprecatedCompatibilityFields","retainedEvidence","pointerNotation"])assert.deepEqual(catalog[key],baseline[key],key);
  assert.equal(catalog.schemaInputs.length,18);assert.equal(catalog.owningSourceInputs.length,54);
  for(const pin of [...catalog.schemaInputs,...catalog.owningSourceInputs])assert.equal(sha(git("show",catalog.baseline.revision+":"+pin.path)),pin.sha256,pin.path);
  for(const pin of catalog.schemaInputs)assert.equal(sha(read(pin.path)),pin.sha256,"Preserve exact 0.1 schema: "+pin.path);
  assert.equal(catalog.adoption.scopeAccepted,true);assert.equal(catalog.adoption.authoredSpecVersion,"1.0");
  // Preserve immutable legacy-source provenance. The versioned 1.0 guide is
  // a normative index, never implementation or conformance evidence.
  const documents=new Set();
  for(const owner of record.owningSurfaces) {
    assert.ok(/^docs\/[a-z\d/-]+\.md$/u.test(owner.path)||owner.path==="schemas/README.md");
    assert.ok(!owner.path.split("/").includes("..")&&!documents.has(owner.path));documents.add(owner.path);
    assert.equal(sha(git("show",record.proposal.revision+":"+owner.path)),owner.previousSha256);

  }
  assert.equal(record.versionedGuide.path,"docs/1.0/stable-core-contracts.md");
  assert.equal(sha(read(record.versionedGuide.path)),record.versionedGuide.sha256);
  return {record,documents};
}
