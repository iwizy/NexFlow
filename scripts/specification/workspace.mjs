import { constants, lstatSync, openSync, fstatSync, readSync, closeSync, realpathSync } from 'node:fs';
import path from 'node:path';
import { parseText, safeSource } from './reader.mjs';
import { sourceEntriesFromProject } from '../lib/manifest-discovery.mjs';

export function boundedFile(file, limit) {
  const before = lstatSync(file);
  if (!before.isFile()) throw new Error('Not a regular file');
  const fd = openSync(file, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0));
  try {
    const stat = fstatSync(fd);
    if (!stat.isFile() || stat.size > limit || stat.dev !== before.dev || stat.ino !== before.ino) throw new Error('Input limit or changed identity');
    const bytes = Buffer.alloc(limit + 1); let length = 0;
    while (length < bytes.length) {
      const read = readSync(fd, bytes, length, bytes.length - length, null);
      if (!read) break;
      length += read;
    }
    const after = fstatSync(fd), locator = lstatSync(file);
    if (length > limit || length !== stat.size || after.size !== stat.size || after.mtimeMs !== stat.mtimeMs
      || !locator.isFile() || locator.dev !== stat.dev || locator.ino !== stat.ino) throw new Error('Input changed or exceeded limit');
    const text = bytes.subarray(0, length).toString('utf8');
    if (!Buffer.from(text).equals(bytes.subarray(0, length))) throw new Error('Invalid UTF8');
    return text;
  } finally { closeSync(fd); }
}

export function loadWorkspace(root, projectSource) {
  const base = realpathSync(root);
  if (!lstatSync(base).isDirectory()) throw new Error('Root is not a directory');
  function load(source) {
    if (!safeSource(source) || !/\.ya?ml$/u.test(source)) throw new Error('Unsafe source');
    let current = base;
    for (const component of source.split('/')) {
      current = path.join(current, component);
      if (lstatSync(current).isSymbolicLink()) throw new Error('Symlink source');
    }
    return { source, text: boundedFile(current, 1024 * 1024) };
  }
  const first = load(projectSource), parsed = parseText(first.text);
  if (parsed.error || parsed.value.kind !== 'Project') return [first];
  const hints = sourceEntriesFromProject(parsed.value);
  if (hints.diagnostics.length || hints.entries.length > 127) throw new Error('Unsupported hints');
  const names = [projectSource, ...hints.entries.map(h => h.path)];
  if (new Set(names).size !== names.length) throw new Error('Duplicate source');
  let total = Buffer.byteLength(first.text);
  return [first, ...names.slice(1).map(source => {
    const entry = load(source); total += Buffer.byteLength(entry.text);
    if (total > 4 * 1024 * 1024) throw new Error('Total input limit');
    return entry;
  })];
}
