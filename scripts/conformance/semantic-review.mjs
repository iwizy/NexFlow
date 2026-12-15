// Reconcile current, replay-verified NF-126 observations without changing the oracle.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { validateSources } from "../../specification/semantics/javascript.mjs";
import { maintainerCases } from "../test/semantic-cases.mjs";

const [python, directory, output] = process.argv.slice(2);
const read = file => JSON.parse(readFileSync(path.join(directory,file)));
const report = read("report.json"), semantics = read("semantic-report.json");
const revision = execFileSync("git",["rev-parse","HEAD"],{encoding:"utf8"}).trim();
assert.equal(report.producerRevision,revision);
assert.equal(semantics.producerRevision,revision);
assert.equal(semantics.observations.length,257);
assert.equal(report.schema.validityDifferences.length,0);
const rows = new Map(report.observations.map(row => [row.caseId,row]));
const schema = report.schema.diagnosticShapeDifferences.map(id => {
  const {reference,python} = rows.get(id);
  assert.equal(reference.schemaValid,false);
  assert.equal(python.schemaValid,false);
  assert.equal(reference.diagnostics.length,1);
  assert.equal(python.diagnostics.length,1);
  const [js] = reference.diagnostics, [native] = python.diagnostics;
  assert.equal(js.code,"NF-SCHEMA");
  assert.equal(native.code,js.code);
  // Only for these exact replayed cases: the reader masks the empty
  // leading JSON Pointer segment. Never strip arbitrary masked segments.
  assert.equal(js.path,"<redacted>" + native.instancePath);
  const required = id.startsWith("required/");
  assert.equal(required,native.category === "required");
  if (required) assert.match(native.missingProperty,/^[a-zA-Z]+$/);
  return {id, javascript:js, python:native, disposition:required ? "preview-missing-field-pointer" : "preview-instance-pointer"};
});
assert.equal(schema.length,50);
assert.equal(schema.filter(row=>row.disposition==="preview-missing-field-pointer").length,34);
assert.deepEqual(report.parserDifferences,["parser/alias","parser/empty-document"]);
const parsers = report.parserDifferences.map(id => {
  const row = rows.get(id);
  assert.equal(row.reference.native.valid,false);
  assert.equal(row.python.native.valid,true);
  return {id,javascript:row.reference.native,python:row.python.native,disposition:"retain-parser-boundary"};
});

const cases = maintainerCases(), before = JSON.stringify(cases);
function observe(entries) {
  const native = JSON.parse(execFileSync(python,["-I","-B","specification/semantics/python_validator.py"],{
    input:JSON.stringify(entries.map(({id,documents})=>({id,documents}))),timeout:30000,
  }));
  assert.deepEqual(native.map(row=>row.caseId),entries.map(row=>row.id));
  return entries.map(({id,documents,exit,issues},i) => {
    const javascript = validateSources(documents.map(({source,value})=>({source,text:JSON.stringify(value)})));
    const python = native[i].result;
    assert.deepEqual(python,javascript,id);
    assert.equal(javascript.schemaValid,true);
    assert.equal(javascript.status,exit===0?"semantic-valid":exit===3?"unsupported":"invalid");
    assert.equal(javascript.executionAuthorized,false);
    assert.equal(javascript.runtime,"not-run");
    assert.deepEqual(javascript.diagnostics.map(d=>[d.code,d.path]),issues);
    assert(!JSON.stringify(javascript).includes("private-canary"));
    return {id,javascript,python};
  });
}
const paired = observe(cases);
assert.deepEqual(observe(cases),paired);
assert.deepEqual(observe(cases.map(c=>({...c,documents:[...c.documents].reverse()}))),paired);
assert.equal(JSON.stringify(cases),before);
const rules = semantics.observations.map(({caseId,qualified,javascript,python})=>{
  assert(qualified);
  assert.deepEqual(javascript,python);
  return {caseId,javascript:javascript.semantic,python:python.semantic,
    diagnostics:javascript.diagnostics,installedDeclarationMode:!["control/no-active-effective-selection","control/all-agent-unscoped-selection"].includes(caseId)};
});
writeFileSync(output,JSON.stringify({task:"NF-129",revision,rules,schema,parsers,paired,
  scope:"Internal static interfaces only. No effective-mode, authentication, runtime or stable diagnostic ABI claim."},null,2)+"\n",{flag:"wx"});
console.log({revision,rules:rules.length,schema:schema.length,parsers:parsers.length,paired:paired.length});
