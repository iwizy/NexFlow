#!/usr/bin/env node
import { mkdirSync, writeFileSync, lstatSync } from 'node:fs';
import path from 'node:path';
import { createReader, safeSource, summary, sha256 } from './reader.mjs';
import { prepareMigration, restoreMigration } from './migration.mjs';
import { boundedFile, loadWorkspace } from './workspace.mjs';

try {
  const [command, ...args] = process.argv.slice(2), options = new Map();
  if (!['validate', 'inspect', 'migrate', 'rollback'].includes(command) || args.length % 2) throw new Error('Usage');
  for (let i = 0; i < args.length; i += 2) {
    if (!['--root', '--project', '--output', '--record'].includes(args[i]) || options.has(args[i])) throw new Error('Usage');
    options.set(args[i], args[i + 1]);
  }
  let result;
  if (command === 'rollback') {
    if (options.size !== 2 || !options.has('--record') || !options.has('--output')) throw new Error('Usage');
    const restored = restoreMigration(JSON.parse(boundedFile(options.get('--record'), 8 * 1024 * 1024)));
    const output = path.resolve(options.get('--output'));
    // Must create a fresh destination. Original projects are never overwritten.
    mkdirSync(output);
    for (const { source, text } of restored.sources) {
      if (!safeSource(source)) throw new Error('Unsafe restore source');
      let directory = output;
      const parts = source.split('/');
      for (const part of parts.slice(0, -1)) {
        directory = path.join(directory, part);
        try { mkdirSync(directory); } catch (error) { if (error.code !== 'EEXIST') throw error; }
        if (!lstatSync(directory).isDirectory() || lstatSync(directory).isSymbolicLink()) throw new Error('Unsafe restore directory');
      }
      writeFileSync(path.join(output, source), text, { flag: 'wx', mode: 0o600 });
    }
    result = { status: restored.status, files: restored.sources.length, executionAuthorized: false, externalEffectsUndone: false };
  } else {
    if (!options.has('--root') || !options.has('--project') || options.has('--record')
      || (command === 'migrate' ? options.size !== 3 || !options.has('--output') : options.size !== 2)) throw new Error('Usage');
    const sources = loadWorkspace(options.get('--root'), options.get('--project'));
    if (command === 'migrate') {
      const record = prepareMigration(sources);
      if (record.status === 'prepared') writeFileSync(options.get('--output'), JSON.stringify(record, null, 2) + '\n', { flag: 'wx', mode: 0o600 });
      result = { status: record.status, profile: record.profile ?? null, reason: record.reason ?? null,
        recordSha256: record.status === 'prepared' ? sha256(JSON.stringify(record)) : null, executionAuthorized: false };
    } else result = summary(createReader().readSources(sources));
  }
  process.stdout.write(JSON.stringify(result) + '\n');
  process.exitCode = ['schema-valid', 'prepared', 'restored'].includes(result.status) ? 0 : 1;
} catch {
  process.stdout.write(JSON.stringify({ status: 'error', diagnostics: [{ code: 'NF-INPUT-OR-OUTPUT', severity: 'error' }], executionAuthorized: false }) + '\n');
  process.exitCode = 2;
}
