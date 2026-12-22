// RFC-0012 review fixture only. No public loader or user-supplied path.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseText, sha256 } from "./specification/reader.mjs";
import { validateSources } from "../specification/semantics/javascript.mjs";

const fixture = file => readFileSync("fixtures/manifest-bundle/" + file, "utf8");
const index = fixture("bundle.json");
const sample = {bundle:JSON.parse(index), files:["project.yaml","agents.yaml"].map(name =>
  ({name, type:"regular", links:1, text:fixture(name)}))};
const exact = (obj, keys) => assert.deepEqual(Object.keys(obj).sort(), keys.split(" ").sort());
function review({bundle, files}) {
  exact(bundle, "bundleFormatVersion kind specVersion mode complete manifests");
  assert.equal(bundle.bundleFormatVersion, "0.1");
  assert.equal(bundle.kind, "ManifestBundle");
  assert.equal(bundle.specVersion, "1.0");
  assert.equal(bundle.mode, "referenced");
  assert.equal(bundle.complete, true);
  assert.equal(bundle.manifests.length, 2);
  assert.equal(files.length, 2);
  const seen = new Set();
  const sources = bundle.manifests.map(entry => {
    exact(entry, "kind path sha256");
    assert(["project.yaml", "agents.yaml"].includes(entry.path), "outside root profile");
    assert(!seen.has(entry.path), "collision");
    seen.add(entry.path);
    const file = files.find(item => item.name === entry.path);
    assert(file && file.type === "regular" && file.links === 1, "unsafe source");
    assert(Buffer.byteLength(file.text) <= 1024*1024);
    assert.equal(sha256(file.text), entry.sha256, "content mismatch");
    const {value} = parseText(file.text);
    assert(value, "invalid document");
    assert.equal(value.specVersion, bundle.specVersion);
    assert.equal(value.kind, entry.kind);
    assert.equal(value.kind, file.name === "project.yaml" ? "Project" : "AgentSet");
    if (value.kind === "Project") assert.deepEqual(value.manifests, {agents:"agents.yaml"});
    return {source:file.name, text:file.text};
  }).sort((a,b) => a.source < b.source ? -1 : 1);
  const result = validateSources(sources);
  assert.equal(result.semantic, "passed-scoped");
  assert.equal(result.executionAuthorized, false);
  return {result, provenance:sources.map(({source,text}) => ({source, sha256:sha256(text)}))};
}

const positive = review(sample);
const reversed = structuredClone(sample);
reversed.bundle.manifests.reverse();
assert.deepEqual(review(reversed), positive);
const originals = ["agents.yaml","project.yaml"].map(source =>
  ({source, text:readFileSync("specification/1.0/examples/minimal/" + source, "utf8")}));
assert.deepEqual(positive.result, validateSources(originals));
assert.deepEqual(positive.provenance, originals.map(({source,text}) => ({source,sha256:sha256(text)})));

const rejected = [];
function reject(label, change) {
  const {bundle,files} = structuredClone(sample);
  change(bundle,files);
  assert.throws(() => review({bundle,files}), assert.AssertionError, label);
  rejected.push(label);
}
for (const name of ["../agents.yaml","/agents.yaml","Agents.yaml","C:\\agents.yaml",
                    "https://example.invalid/a","project.yaml","./agents.yaml"]) {
  reject(name, b => b.manifests[1].path = name);
}
reject("format", b => b.bundleFormatVersion = "1.0");
reject("inline", b => b.mode = "embedded");
reject("partial", b => b.complete = false);
reject("extra grant", b => b.allowExecution = true);
reject("wrong kind", b => b.manifests[1].kind = "Project");
reject("missing", (_, f) => f.pop());
reject("unlisted", (_, f) => f.push(f[0]));
reject("symlink", (_, f) => f[0].type = "symlink");
reject("hard link", (_, f) => f[0].links = 2);
reject("tampered", (_, f) => f[0].text += " ");
for (const [label, change] of [
  ["mixed", t => t.replace('"1.0"', '"0.1"')],
  ["conflicting hint", t => t.replace("agents.yaml","other.yaml")],
  ["duplicate key", t => t + "kind: Project\n"],
  ["different project", t => t.replace("project: schema-demo","project: other")],
]) reject(label, (b,f) => {
  f[0].text = change(f[0].text);
  b.manifests[0].sha256 = sha256(f[0].text);
});
console.log(JSON.stringify({fixture:"RFC-0012", indexSha256:sha256(index),
  origins:positive.provenance, equivalentOrders:2, rejected, runtime:"not-run"}));
