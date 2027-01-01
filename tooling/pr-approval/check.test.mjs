import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { sha256 } from '../../scripts/specification/reader.mjs';
import { loadWorkspace } from '../../scripts/specification/workspace.mjs';
import { validateSources } from '../../specification/semantics/javascript.mjs';
import { check } from './check.mjs';

const root = mkdtempSync(join(tmpdir(), 'approval-'));
after(() => rmSync(root, { recursive: true, force: true }));
const file = join(root, 'policy.json');
const head = 'a'.repeat(40), base = 'b'.repeat(40);
const url = 'https://api.github.com/repos/example/project/pulls/7';
const policy = { repository: 'example/project', repositoryId: 100, base: 'develop',
  project: 'demo', gate: 'review', humans: { first: 12, second: 13 } };
const pr = { number: 7, state: 'open', user: { id: 11 }, head: { sha: head },
  base: { ref: 'develop', sha: base, repo: { id: 100, full_name: 'example/project' } } };
const row = (id, user, state = 'APPROVED', commit = head) => ({
  id, user: { id: user, type: 'User' }, state, commit_id: commit, pull_request_url: url,
  submitted_at: '2026-01-01T10:00:00Z', body: 'private-body'
});
const a = row(1, 12), b = row(2, 13);
function setup(roster = ['first', 'second'], config = policy) {
  const common = { specVersion: '1.0', metadata: { project: 'demo' } };
  writeFileSync(join(root, 'project.yaml'), JSON.stringify({ ...common, kind: 'Project',
    project: { id: 'demo', displayName: 'Demo', description: 'Approval exercise',
      approvalGates: [{ id: 'review', description: 'Human review', requiredApprovers: roster }] },
    manifests: { actors: 'actors.yaml' } }));
  writeFileSync(join(root, 'actors.yaml'), JSON.stringify({ ...common, kind: 'ActorSet',
    actors: ['first', 'second'].map(id => ({ id, kind: 'human', displayName: id,
      description: 'Sample human', roles: ['reviewer'], responsibilities: ['Review'] })) }));
  writeFileSync(file, JSON.stringify(config));
  return [root, file, sha256(JSON.stringify(config)), '7', head];
}

async function run(status, list, { args = setup(), initial = pr, final = initial, second = list } = {}) {
  const calls = [];
  let reads = 0, passes = 0;
  const report = await check(args, 'private-token', async (path, opts) => {
    calls.push([path, opts.method, opts.redirect, opts.headers.Authorization]);
    if (path === url) return Response.json(++reads === 1 ? initial : final);
    if (typeof list === 'function') return list();
    const page = Number(new URL(path).searchParams.get('page'));
    if (page === 1) passes++;
    const rows = passes === 1 ? list : second;
    return Response.json(rows.slice((page - 1) * 100, page * 100));
  });
  assert.equal(report.status, status);
  assert.equal(report.executionAuthorized, false);
  assert.doesNotMatch(JSON.stringify(report), /private-|https:|\.yaml/);
  for (const [path, method, redirect, token] of calls) {
    assert.ok([url, ...[1, 2].map(n => url + '/reviews?per_page=100&page=' + n)].includes(path));
    assert.deepEqual([method, redirect, token], ['GET', 'error', 'Bearer private-token']);
  }
  return { report, calls };
}

test('same static declarations with and without actual decisions', async () => {
  const args = setup();
  const validate = () => validateSources(loadWorkspace(root, 'project.yaml'));
  const before = validate();
  assert.equal(before.semantic, 'passed-scoped');
  const { report, calls } = await run('approved', [a, b], { args });
  assert.equal(calls.length, 4);
  assert.equal(report.decisions[0].reviewId, a.id);
  assert.equal(report.decisions[0].submittedAt, a.submitted_at);
  assert.equal(report.head, head);
  await run('missing', [], { args });
  assert.deepEqual(validate(), before);
});

test('each required reviewer needs an effective current decision', async () => {
  await run('missing', [a]);
  await run('missing', [row(1, 12, 'COMMENTED'), row(2, 13, 'PENDING')]);
  await run('stale', [a, row(2, 13, 'APPROVED', base)]);
  await run('dismissed', [a, b, row(3, 12, 'DISMISSED')]);
  await run('changes-requested', [a, b, row(3, 12, 'CHANGES_REQUESTED')]);
  await run('approved', [a, b, row(3, 12, 'CHANGES_REQUESTED'), row(4, 12), row(5, 12, 'COMMENTED')]);
  await run('unauthorized', [a, row(2, 14)]);
  await run('unauthorized', [a, b], { initial: { ...pr, user: { id: 12 } } });
  await run('unauthorized', [a, { ...b, user: { id: 13, type: 'Bot' } }]);
});

test('do not trust the checked branch, substituted identities or ambiguous requirements', async () => {
  const trusted = setup();
  setup(undefined, { ...policy, humans: { first: 14, second: 13 } });
  assert.equal((await run('unverified', [a, b], { args: trusted })).calls.length, 0);
  for (const roster of [['first'], [], ['unknown']]) {
    const { calls } = await run('unverified', [a, b], { args: setup(roster) });
    assert.equal(calls.length, 0);
  }
  for (const humans of [{ first: 12 }, { first: 12, second: 12 }]) {
    await run('unverified', [a, b], { args: setup(undefined, { ...policy, humans }) });
  }
});

test('bind repository, base, number, SHA and review URL, recheck after reading', async () => {
  const moved = { ...pr, head: { sha: base } };
  await run('stale', [a, b], { initial: moved });
  await run('stale', [a, b], { final: moved });
  await run('unverified', [a, b], { initial: { ...pr, number: 8 } });
  await run('unverified', [a, b], { final: { ...pr, base: { ...pr.base, sha: head } } });
  await run('unverified', [a, b], { initial: { ...pr, base: { ...pr.base, repo: { ...pr.base.repo, id: 101 } } } });
  await run('unverified', [a, { ...b, pull_request_url: url + '1' }]);
  await run('unverified', [a, b], { second: [a, row(2, 13, 'DISMISSED')] });
});

test('later page can revoke approval; incomplete or malformed results never pass', async () => {
  const page = [a,b, ...Array.from({ length: 98 }, (_, i) => row(i + 3, 12, 'COMMENTED'))];
  await run('changes-requested', [...page, row(101, 12, 'CHANGES_REQUESTED')]);
  await run('unverified', [...page, a]);
  await run('unverified', () => Response.json([a, b], { headers: { link: '<https://invalid.example/>; rel="next"' } }));
  await run('unverified', () => Response.json([], { status: 403 }));
  await run('unverified', () => { throw Error('private-error'); });
  for (const patch of [{ state: 'OTHER' }, { user: null }, { submitted_at: null }, { commit_id: 'a' }]) {
    await run('unverified', [a, b, { ...a, id: 3, ...patch }]);
  }
});

test('standalone CLI exit codes, fixed endpoint and redacted output', () => {
  const args = setup();
  const stub = join(root, 'transport.mjs');
  for (const [rows, status, code] of [[[a, b], 'approved', 0], [[], 'missing', 1], [null, 'unverified', 2]]) {
    writeFileSync(stub, `globalThis.fetch = async path => {
      if (path === '${url}') return Response.json(${JSON.stringify(pr)});
      if (path === '${url}/reviews?per_page=100&page=1') return Response.json(${JSON.stringify(rows)});
      throw Error('private-error');
    };`);
    const child = spawnSync(process.execPath, [
      '--import', './scripts/test/package-network-deny.mjs', '--import', stub,
      'tooling/pr-approval/cli.mjs', ...args
    ], { encoding: 'utf8', env: { NEXFLOW_REVIEW_TOKEN: 'private-token' }, timeout: 15000 });
    assert.equal(child.stderr, '');
    assert.equal(child.status, code);
    assert.equal(JSON.parse(child.stdout).status, status);
    assert.doesNotMatch(child.stdout, /private-|https:|\.yaml/);
  }
});
