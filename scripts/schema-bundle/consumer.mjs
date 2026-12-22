// Run from the isolated consumer project after archive verification.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { parse } from "yaml";

const base = process.argv[2];
const json = name => JSON.parse(readFileSync(name, "utf8"));
const index = json(join(base, "schema-bundle.json"));
const ajv = new Ajv2020({strict: false, validateSchema: true});
addFormats(ajv);
const validIndex = ajv.compile(json("index-0.1.schema.json"));
assert(validIndex(index), ajv.errorsText(validIndex.errors));
assert(!validIndex({...index, authority: true}));
const schemas = new Map(), byKind = new Map();
for (const row of index.schemas) {
  const schema = json(join(base, row.path));
  assert.equal(schema.$id, row.id);
  assert(ajv.validateSchema(schema));
  schemas.set(row.id, schema);
  if (row.role === "manifest") byKind.set(row.manifestKind, row);
}
assert.equal(schemas.size, 18);
assert.equal(byKind.size, 17);

// Check even unused definitions. Only fragment pointers and the local common
// resource occur in this snapshot. No asynchronous or remote loader exists.
let references = 0;
function walk(value, id) {
  if (!value || typeof value !== "object") return;
  if (Object.hasOwn(value, "$id")) assert.equal(value, schemas.get(id));
  assert(!Object.hasOwn(value, "$dynamicRef"));
  if (Object.hasOwn(value, "$ref")) {
    assert.match(value.$ref, /^(?:common\.schema\.json)?#\/[A-Za-z0-9_$./-]+$/u);
    const [target, pointer] = new URL(value.$ref, id).href.split("#");
    let node = schemas.get(target);
    assert(node);
    for (const key of pointer.slice(1).split("/")) {
      assert(Object.hasOwn(node, key));
      node = node[key];
    }
    references++;
  }
  for (const child of Object.values(value)) walk(child, id);
}
for (const [id, schema] of schemas) walk(schema, id);
assert.throws(() => walk({$ref:"https://example.invalid/other.json"}, index.schemas[0].id));
assert.throws(() => walk({$ref:"common.schema.json#/$defs/missing"}, index.schemas[0].id));
for (const schema of schemas.values()) ajv.addSchema(schema);
for (const id of schemas.keys()) assert.equal(typeof ajv.getSchema(id), "function");

const mapping = json("associations.json");
for (const [file, kind] of Object.entries(mapping)) {
  const doc = parse(readFileSync(file, "utf8"));
  const validate = ajv.getSchema(byKind.get(kind).id);
  assert(validate(doc), ajv.errorsText(validate.errors));
  assert(!validate({...doc, specVersion: "0.1"}));
  assert(!validate({...doc, kind:"Unknown"}));
}
console.log(JSON.stringify({artifactVersion:index.artifactVersion, revision:index.source.revision,
  schemas:schemas.size, kinds:byKind.size, references, examples:Object.keys(mapping)}));
