// The published preview remains a separately pinned interoperability subject.
// Compile shared modules with the new entry points in an isolated output tree.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const root = path.resolve(here, "../..");
const read = file => JSON.parse(readFileSync(file, "utf8"));
const sha = bytes => createHash("sha256").update(bytes).digest("hex");
export const version = "0.5.0-alpha.2";
export const versions = ["0.1", "1.0"];
const outputVersion = "0.5-preview.2";
const shared = {
  validation: ["model", "schema", "assembly", "diagnostics", "inspection", "yaml"],
  cli: ["arguments", "files", "graph", "output", "workspace"],
};

// Keep the source interpreter and its historical qualification byte-exact.
// Package only its declaration pass. Reader, schema validation and filesystem
// access belong to the caller. A changed upstream module requires review.
function declarationModule() {
  const subject = path.join(root, "specification/semantics");
  const source = readFileSync(path.join(subject, "javascript.mjs"), "utf8");
  const fields = read(path.join(subject, "fields.json"));
  const pins = read(path.join(root, "conformance/stable-core/evidence/authority-dag/semantic-report.json")).subjectPins;
  for (const name of ["javascript.mjs", "fields.json"]) {
    const pin = pins.find(row => row.file === "specification/semantics/" + name);
    assert.equal(sha(readFileSync(path.join(subject, name))), pin.sha256, name);
  }
  const helpers = source.indexOf("const compare =");
  const entry = source.indexOf("export function validateSources(");
  const body = source.indexOf("  const diagnostics =");
  assert(helpers > 0 && entry > helpers && body > entry);
  return [
    "const fields = " + JSON.stringify(fields) + ";",
    source.slice(helpers, entry),
    "export function evaluateDeclarations(input) {",
    "  const parsed = { documents: input }, effective = false;",
    source.slice(body),
  ].join("\n");
}

export function compile(directory) {
  const library = path.join(root, "packages/validation");
  const legacy = read(path.join(library, "schema-snapshot.json"));
  const stable = read(path.join(root, "specification/1.0/index.json"));
  assert.equal(stable.authoredSpecVersion, "1.0");
  assert.equal(stable.schemas.length, 18);
  const snapshots = [legacy, {specVersion: "1.0", sourceRevision: stable.sourceRevision, schemas: stable.schemas}];
  const values = snapshots.map(({specVersion, schemas}) => schemas.map(item => {
    const source = specVersion === "0.1" ? "schemas" : "specification/1.0";
    const bytes = readFileSync(path.join(root, source, item.file));
    assert.equal(sha(bytes), item.sha256, item.file);
    if (specVersion === "1.0") {
      assert.equal(item.sourceSha256, legacy.schemas.find(s => s.file === item.file)?.sha256);
      assert.equal(JSON.parse(bytes).$id, stable.schemaIdPrefix + item.file);
    }
    return JSON.parse(bytes);
  }));
  const modules = path.join(library, "node_modules");
  for (const [name, files] of Object.entries(shared)) {
    const src = path.join(directory, name, "src");
    const base = path.join(root, "packages", name);
    mkdirSync(src, {recursive: true});
    for (const file of files) copyFileSync(path.join(base, "src", file+".ts"), path.join(src, file+".ts"));
    const entry = name === "validation" ? "index.ts" : "main.ts";
    copyFileSync(path.join(here, entry), path.join(src, entry));
    const config = read(path.join(base, "tsconfig.json"));
    config.compilerOptions.typeRoots = [path.join(modules, "@types")];
    if (name === "validation") {
      copyFileSync(path.join(here, "semantic-engine.d.ts"), path.join(src, "semantic-engine.d.ts"));
      config.compilerOptions.paths = {"ajv/*": [path.join(modules,"ajv/*")], "ajv-formats": [path.join(modules,"ajv-formats")], yaml: [path.join(modules,"yaml")]};
      writeFileSync(path.join(src,"schema-data.ts"), [
        'import type { Json } from "./model.js";',
        "export const schemaValues: Json[] = " + JSON.stringify(values[0]) + ";",
        "export const stableValues: Json[] = " + JSON.stringify(values[1]) + ";",
        "export const snapshot = " + JSON.stringify(legacy) + ";",
        "export const stableSnapshot = " + JSON.stringify(snapshots[1]) + ";",
      ].join("\n"));
    } else {
      copyFileSync(path.join(here,"agent-assembly.ts"), path.join(src,"agent-assembly.ts"));
      writeFileSync(path.join(src,"candidate.ts"), [
        "export const identity = " + JSON.stringify({name:"@nexflow/cli",version}) + " as const;",
        "export const versions = " + JSON.stringify(versions) + " as const;",
        "export const formatVersion = " + JSON.stringify(outputVersion) + ";",
      ].join("\n"));
    }
    const project = path.join(directory, name, "tsconfig.json");
    writeFileSync(project, JSON.stringify(config));
    execFileSync(process.execPath, [path.join(modules,"typescript/bin/tsc"), "-p", project], {stdio:"inherit"});
    if (name === "validation") writeFileSync(path.join(directory, name, "dist/semantic-engine.js"), declarationModule());
  }
  return snapshots;
}

export function outputContract() {
  const schema = read(path.join(root,"packages/cli/contracts/output.schema.json"));
  schema.$id = "https://nexflow.dev/contracts/cli/" + outputVersion + "/output.schema.json";
  schema.properties.formatVersion.const = outputVersion;
  schema.properties.supportedSpecVersions.const = versions;
  // Only an explicit semantic request can produce this additional result.
  const properties = schema.properties;
  properties.checks.properties.semantic = {enum: ["not-run", "passed-scoped", "failed", "unsupported"]};
  properties.semanticContract = {const: "semantic-preview.1"};
  properties.unsupported = structuredClone(properties.diagnostics);
  const exit3 = schema.allOf.find(rule => rule.if.properties.exitCode.const === 3);
  const code = exit3.then.properties.diagnostics.items.properties.code;
  code.enum.push("NF-UNSUPPORTED-SEMANTIC-DIALECT", "NF-UNSUPPORTED-PROMPT-TARGET",
    "NF-UNSUPPORTED-LEGACY-GATE-BINDING", "NF-UNSUPPORTED-COMPONENT-REVIEW", "NF-UNSUPPORTED-SCOPED-ACTIVATION");
  schema.allOf.push({
    if: {required: ["semanticContract"]},
    then: {required: ["unsupported"], properties: {
      command: {const:"validate"},
      checks: {properties: {discovery:{const:"passed"}, schema:{const:"passed"}, projection:{const:"not-run"},
        semantic: {enum:["passed-scoped","failed","unsupported"]}}},
    }},
    else: {not:{required:["unsupported"]}, properties:{checks:{properties:{semantic:{const:"not-run"}}}}},
  });
  for (const [state, exit] of [["passed-scoped",0], ["failed",1], ["unsupported",3]]) {
    schema.allOf.push({
      if: {properties: {checks: {properties: {semantic:{const:state}}}}},
      then: {properties: {exitCode: {const:exit}, unsupported: state === "passed-scoped" ? {maxItems:0} : state === "unsupported" ? {minItems:1} : {}}},
    });
  }
  return schema;
}
