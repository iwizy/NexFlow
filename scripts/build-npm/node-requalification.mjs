// A version-only transition for files also covered by older evidence pins.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

export const priorNode = '26.13.1';
export const currentNode = '26.15.0';
const versionOnly = new Set([
  'packages/cli/README.md', 'packages/cli/package.json', 'packages/cli/src/runtime.ts',
  'packages/validation/README.md', 'packages/validation/package-lock.json',
  'packages/validation/package.json', 'scripts/build-npm/pins.json',
  'scripts/specification-smoke.mjs', 'scripts/test/reference-security-policy.json',
]);
export const sha = bytes => createHash('sha256').update(bytes).digest('hex');
export const blob = (revision, file) => execFileSync('git', ['show', `${revision}:${file}`]);
export function verifyCurrentInput(file, predecessor) {
  let expected = predecessor;
  if (versionOnly.has(file)) {
    let text = predecessor.toString().replaceAll(priorNode, currentNode);
    if (file === 'packages/validation/README.md') text = text.replace('its npm 11.20.0', 'the isolated npm 11.20.0');
    expected = Buffer.from(text);
  }
  assert.equal(sha(readFileSync(file)), sha(expected), file);
}
