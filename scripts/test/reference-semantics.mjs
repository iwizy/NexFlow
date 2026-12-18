import assert from "node:assert/strict";
import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { corpus, materialize } from "../conformance/inputs.mjs";
import { semanticControls } from "../conformance/semantic-controls.mjs";
import { maintainerCases } from "./semantic-cases.mjs";

const evidence = name => JSON.parse(readFileSync("conformance/stable-core/evidence/authority-dag/" + name + ".json"));
const manifests = documents => documents.map(({source:file, value}) => ({file, kind:value.kind, value}));

export function testSemantics({check, cli, scratch, validator, examples, api}) {
  check("installed declaration pass matches both qualified subjects for 255 cases", () => {
    const witnesses = corpus.cases.filter(c => c.profile === "semantic").map(materialize);
    const cases = [...witnesses, ...semanticControls()].filter(c => !c.effective);
    const rows = new Map(evidence("semantic-report").observations.map(r => [r.caseId, r]));
    assert.equal(cases.length, 255);
    for (const {id,documents} of cases) {
      const input = manifests(documents), before = JSON.stringify(input);
      const result = validator.validateSemantics(input);
      assert.equal(result.checks.schema, "passed", id);
      assert.equal(result.executionAuthorized, false);
      assert.equal(result.checks.runtime, "not-run");
      for (const subject of ["javascript","python"]) {
        const observed = rows.get(id)[subject];
        assert.equal(result.checks.semantic, observed.semantic, id);
        assert.deepEqual(result.diagnostics.map(({file:source,path,code,severity}) => ({source,path,code,severity})), observed.diagnostics, id);
      }
      assert.equal(JSON.stringify(input), before);
    }
  });
  check("50 schema locations match native categories and safe missing-property pointers", () => {
    const report = evidence("requalified-report");
    assert.equal(report.schema.diagnosticShapeDifferences.length,50);
    for (const id of report.schema.diagnosticShapeDifferences) {
      const row = report.observations.find(r => r.caseId === id);
      const [issue] = row.python.diagnostics;
      const {documents:[doc]} = materialize(corpus.cases.find(c => c.id === id));
      const result = validator.validateManifest(doc.value,doc.source);
      assert.equal(result.status, "invalid", id);
      assert.deepEqual(result.diagnostics.map(d => [d.code,d.path,d.keyword]), [
        ["NF-SCHEMA", issue.instancePath + (issue.missingProperty ? "/" + issue.missingProperty : ""), issue.category],
      ], id);
    }
    for (const id of report.parserDifferences) {
      const {text} = corpus.cases.find(c => c.id === id);
      assert.equal(api.parseSource("project.yaml",text).document, undefined);
    }
  });
  check("README and Adopter Guide team on the installed candidate", () => {
    const root = path.join(scratch, "quick-start-team");
    cpSync("tooling/quick-start/team", root, {recursive:true});
    const file = path.join(root, "project.yaml");
    const original = readFileSync(file, "utf8");
    const validate = (...flags) => cli(["validate", ...flags, "--root", root, "--format=json"], root);
    assert.equal(validate("--semantic").exitCode, 0);
    writeFileSync(file, original.replace("id: reviewer", "id: missing-reviewer"));
    assert.equal(validate().exitCode, 0);
    const broken = validate("--semantic");
    assert.equal(broken.exitCode, 1);
    assert.deepEqual(broken.diagnostics.map(d => [d.code, d.path]),
      [["NF-REFERENCE-MISSING", "/project/maintainers/0/id"]]);
    writeFileSync(file, original);
    assert.equal(validate("--semantic").exitCode, 0);
  });
  const root = path.join(scratch,"maintainer");
  mkdirSync(root);
  for (const {id, documents, issues, exit} of maintainerCases()) check("maintainer CLI and API: " + id, () => {
    for (const doc of documents) writeFileSync(path.join(root,doc.source),JSON.stringify(doc.value));
    const input = manifests(documents), before = JSON.stringify(input);
    const args = ["validate","--root",root,"--format=json"];
    const plain = cli(args,root);
    assert.equal(plain.exitCode,0);
    assert.equal(plain.checks.semantic,"not-run");
    assert.equal(validator.validateDocuments(input).valid,true);
    const actual = cli([...args,"--semantic"],root);
    assert.deepEqual(cli(["validate","--semantic",...args.slice(1)],root),actual);
    const value = validator.validateSemantics(input);
    assert.deepEqual(validator.validateSemantics(input),value);
    assert.deepEqual(validator.validateSemantics([...input].reverse()).diagnostics,value.diagnostics);
    assert.equal(JSON.stringify(input),before);
    assert.equal(actual.semanticContract,"semantic-preview.1");
    assert.equal(actual.exitCode,exit);
    assert.equal(actual.checks.semantic,exit===0?"passed-scoped":exit===3?"unsupported":"failed");
    assert.equal(actual.checks.schema,"passed");
    assert.equal(actual.checks.runtime,"not-run");
    assert.equal(actual.executionAuthorized,false);
    assert.deepEqual(actual.checks,value.checks);
    assert.deepEqual(actual.diagnostics,value.diagnostics);
    assert.deepEqual(actual.diagnostics.map(d=>[d.code,d.path]),issues);
    assert.deepEqual(actual.unsupported,actual.diagnostics.filter(d=>d.code.startsWith("NF-UNSUPPORTED-")));
    assert(!JSON.stringify([actual,value]).includes("private-canary"));
  });
  check("semantic requests refuse 0.1, invalid grammar and invalid structural input", () => {
    const legacy = path.resolve("examples/minimal-team");
    const rejection = cli(["validate","--semantic","--root",legacy,"--format=json"],legacy);
    assert.equal(rejection.exitCode,3);
    assert.equal(rejection.unsupported[0].code,"NF-UNSUPPORTED-SEMANTIC-DIALECT");
    const input = examples[0].map(({file,text})=>api.parseSource(file,text).document);
    assert.equal(validator.validateSemantics(input).status,"unsupported");
    for (const args of [["graph"],["inspect"],["validate","--semantic"]]) {
      assert.equal(cli([...args,"--semantic","--root",root,"--format=json"],root).exitCode,2);
    }
    const broken = maintainerCases()[0].documents;
    delete broken[0].value.project.id;
    writeFileSync(path.join(root,"project.yaml"),JSON.stringify(broken[0].value));
    const invalid = cli(["validate","--semantic","--root",root,"--format=json"],root);
    assert.equal(invalid.exitCode,1);
    assert.equal(invalid.checks.semantic,"not-run");
    assert.equal(validator.validateSemantics(manifests(broken)).checks.semantic,"not-run");
  });
}
