// Verify the Node transition and the subsequent isolated build-tool repair.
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
  if (file === 'scripts/build-npm/pins.json') {
    // Bind both complete files. Keep the 1.0 Node transition reproducible,
    // then allow only overlay 3 (semver 7.8.6 and its resulting tree).
    assert.equal(sha(expected), '670b9502621b645e9256dd81c8ba1c57486d67b5972634e1163f20b8b5f0959c');
    assert.equal(sha(readFileSync(file)), 'd1efc801d2d9e8d86d1e5439ed60b4532f09461ff3f8e8e22c5d7b0df79c6fae', file);
    return;
  }
  assert.equal(sha(readFileSync(file)), sha(expected), file);
}
