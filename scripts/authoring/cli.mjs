#!/usr/bin/env node
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { boundedFile, loadWorkspace } from '../specification/workspace.mjs';
import { safeSource, sha256 } from '../specification/reader.mjs';
import { prepareMigration, restoreMigration } from './migration.mjs';

const limit = 8 * 1024 * 1024;
function options(args, required) {
  const values = new Map();
  for (let i=0; i<args.length; i+=2) {
    if (!required.includes(args[i]) || !args[i+1] || values.has(args[i])) throw Error('Usage');
    values.set(args[i], args[i+1]);
  }
  if (values.size !== required.length) throw Error('Usage');
  return Object.fromEntries(values);
}

function run([command, ...args]) {
  if (command === 'migrate') {
    const opts = options(args, ['--root','--project','--output']);
    const record = prepareMigration(loadWorkspace(opts['--root'],opts['--project']));
    const {status, profile, reason} = record;
    if (status !== 'prepared') return {status, reason:reason ?? 'invalid-source', reasons:record.reasons};
    const bytes = JSON.stringify(record,null,2) + '\n';
    if (Buffer.byteLength(bytes) > limit) return {status:'unsupported', reason:'record-limit'};
    writeFileSync(opts['--output'], bytes, {flag:'wx', mode:0o600});
    return {status, profile, recordSha256:sha256(bytes)};
  }
  if (command !== 'rollback') throw Error('Usage');
  const opts = options(args, ['--record','--sha256','--output']);
  const bytes = boundedFile(opts['--record'], limit);
  if (sha256(bytes) !== opts['--sha256']) throw Error('Record changed');
  const record = JSON.parse(bytes);
  if (JSON.stringify(record,null,2)+'\n' !== bytes) throw Error('Unexpected encoding');
  const {sources} = restoreMigration(record);
  const output = path.resolve(opts['--output']);
  // A new private root only. No recursive creation through existing directories.
  mkdirSync(output, {mode:0o700});
  const made = new Set();
  for (const {source,text} of sources) {
    if (!safeSource(source)) throw Error('Unsafe path');
    let dir = output;
    for (const part of source.split('/').slice(0,-1)) {
      dir = path.join(dir, part);
      if (!made.has(dir)) mkdirSync(dir, {mode:0o700});
      made.add(dir);
    }
    writeFileSync(path.join(output, source), text, {flag:'wx', mode:0o600});
  }
  return {status:'restored', files:sources.length, externalEffectsUndone:false};
}

let result;
try {
  result = run(process.argv.slice(2));
  process.exitCode = ['prepared','restored'].includes(result.status) ? 0 : 1;
} catch {
  result = {status:'error', reason:'input-record-or-output'};
  process.exitCode = 2;
}
process.stdout.write(JSON.stringify({...result, executionAuthorized:false}) + '\n');
