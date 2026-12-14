// Immutable case materialization; no subject execution, collector or top-level await.
import assert from 'node:assert/strict';
import path from 'node:path';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
const read = file => readFileSync(new URL('../../' + file, import.meta.url));
const json = file => JSON.parse(read(file));
const sourceValue = file => parse(read(file).toString());
export const corpus = json('conformance/stable-core/corpus.json');

export function materialize(item) {
  if (item.profile === 'parser') return { id: item.id, profile: item.profile, text: item.text };
  if (!['schema', 'semantic', 'dispatch'].includes(item.profile)) return { id: item.id, profile: item.profile };
  let documents;
  if (item.assembly) {
    documents = item.assembly.map(file => ({ source: path.basename(file), value: sourceValue(file) }));
    for (const patch of item.patches) {
      let value = documents.find(d => d.source === patch.file).value;
      for (const part of patch.path.slice(0, -1)) {
        assert(!['__proto__', 'constructor', 'prototype'].includes(String(part))); value = value[part];
      }
      value[patch.path.at(-1)] = structuredClone(patch.value);
    }
  } else {
    const value = item.migrationDocument ? parse(json('fixtures/specification/1.0/migration.json').sources.find(s => s.source === item.migrationDocument).text)
      : item.supplementalId ? structuredClone(json('fixtures/interoperability/v1/supplemental.json').schemaCases.find(c => c.id === item.supplementalId).input.value) : sourceValue(item.sourceFile);
    if (item.removeRootField) delete value[item.removeRootField];
    if (item.valuePatch) {
      let target = value;
      for (const part of item.valuePatch.path.slice(0, -1)) target = target[part];
      target[item.valuePatch.path.at(-1)] = structuredClone(item.valuePatch.value);
    }
    documents = [{ source: 'input.yaml', value }];
  }
  for (const document of documents) document.value.specVersion = item.dialect;
  return { id: item.id, profile: item.profile, dialect: item.dialect, documents };
}
