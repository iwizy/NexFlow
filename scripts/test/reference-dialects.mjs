import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

export function readExample(root) {
  return readdirSync(root).sort().filter(file => file.endsWith(".yaml"))
    .map(file => ({file, text:readFileSync(path.join(root,file),"utf8")}));
}

// Runs in an offline child with the standalone installed library. Only plain
// input data crosses the boundary; no checkout module is available to it.
export function libraryProbe(directory, inputs) {
  return `
    const api = await import(${JSON.stringify(pathToFileURL(path.join(directory,"dist/index.js")).href)});
    const validator = api.createValidator();
    const results = ${JSON.stringify(inputs)}.map(files => {
      const parsed = files.map(f => api.parseSource(f.file, f.text));
      const errors = parsed.flatMap(p => p.diagnostics.map(d => d.code));
      if (errors.length) return {errors};
      const docs = parsed.map(p => p.document);
      const values = docs.map(d => validator.validateManifest(d.value, d.file));
      const checked = validator.validateDocuments(docs);
      const inspected = validator.inspectDocuments(docs);
      return {
        version:docs[0].value.specVersion, count:checked.result?.documentCount,
        schema:[...values,checked,inspected].every(r => r.valid && r.checks.schema === "passed"),
        declared:inspected.result?.inspection.mode === "declared-only",
        inert:[...values,checked,inspected].every(r => r.executionAuthorized === false &&
          r.checks.semantic === "not-run" && r.checks.runtime === "not-run")
      };
    });
    console.log(JSON.stringify({version:api.apiVersion,results}));
  `;
}

export function verifyProbe(value, current) {
  const valid = (version,count) => ({version,count,schema:true,declared:true,inert:true});
  assert.deepEqual(value, {version:"validation-api-v1-preview", results:[
    valid("0.1",3), current ? valid("1.0",2) : {errors:Array(2).fill("NF-DISCOVERY-UNSUPPORTED-VERSION")},
  ]});
}

export function verifyCommand(value, command, current) {
  assert.deepEqual(value.supportedSpecVersions, current ? ["0.1","1.0"] : ["0.1"]);
  assert.equal(value.formatVersion, current ? "0.5-preview.2" : "0.5-preview.1");
  assert.equal(value.executionAuthorized,false);
  assert.equal(value.checks.semantic,"not-run");
  assert.equal(value.checks.runtime,"not-run");
  if (value.exitCode === 3) {
    assert.equal(current,false);
    assert.ok(value.diagnostics.some(d => d.code === "NF-DISCOVERY-UNSUPPORTED-VERSION"));
    return;
  }
  assert.equal(value.exitCode,0);
  assert.equal(value.checks.schema,"passed");
  assert.equal(value.checks.projection,command === "validate" ? "not-run" : "passed");
  if (command === "inspect") assert.equal(value.result.inspection.mode,"declared-only");
  if (command === "graph") assert.equal(value.result.graph.mode,"static-declared");
}
