// Read only the fixed GitHub API. Never follow pagination or redirect URLs.
import { isDeepStrictEqual } from 'node:util';
import { positiveId, fullSha, requireEvidence } from './decision.mjs';

const origin = 'https://api.github.com';
const states = new Set(['APPROVED', 'CHANGES_REQUESTED', 'DISMISSED', 'COMMENTED', 'PENDING']);

async function read(response) {
  requireEvidence(response.status === 200 && !response.redirected);
  const chunks = [];
  let size = 0;
  for await (const chunk of response.body) {
    size += chunk.length;
    requireEvidence(size <= 4 * 1024 * 1024);
    chunks.push(chunk);
  }
  return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks)));
}

function review(row, url) {
  requireEvidence(row.pull_request_url === url && positiveId(row.id) && states.has(row.state));
  if (row.state === 'PENDING') return { id: row.id, state: row.state };
  requireEvidence(positiveId(row.user?.id) && ['User', 'Bot', 'Organization'].includes(row.user.type)
    && fullSha(row.commit_id) && typeof row.submitted_at === 'string'
    && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(row.submitted_at)
    && new Date(row.submitted_at).toISOString() === row.submitted_at.replace('Z', '.000Z'));
  return { id: row.id, state: row.state, userId: row.user.id, type: row.user.type,
    sha: row.commit_id, time: row.submitted_at };
}

async function history(get, url) {
  const rows = [], seen = new Set();
  for (let page = 1; page <= 50; page++) {
    const response = await get('/reviews?per_page=100&page=' + page);
    const list = await read(response);
    requireEvidence(Array.isArray(list) && list.length <= 100);
    for (const item of list) {
      const row = review(item, url);
      requireEvidence(!seen.has(row.id));
      seen.add(row.id);
      rows.push(row);
    }
    const next = /rel="next"/i.test(response.headers.get('link') ?? '');
    if (list.length < 100) {
      requireEvidence(!next);
      return rows;
    }
  }
  throw new Error('review limit');
}

export async function inspect(policy, number, expected, token, request = fetch) {
  requireEvidence(positiveId(number) && fullSha(expected));
  const url = origin + '/repos/' + policy.repository + '/pulls/' + number;
  const signal = AbortSignal.timeout(30000);
  const get = suffix => request(url + suffix, {
    method: 'GET', redirect: 'error', signal, cache: 'no-store',
    headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'NexFlow-PR-review',
      ...(token && { Authorization: 'Bearer ' + token }) }
  });
  async function current() {
    const pr = await read(await get(''));
    requireEvidence(pr.number === number && pr.state === 'open' && positiveId(pr.user?.id)
      && pr.base?.repo?.id === policy.repositoryId && pr.base.repo.full_name === policy.repository
      && pr.base.ref === policy.base && fullSha(pr.base.sha) && fullSha(pr.head?.sha));
    return { author: pr.user.id, base: pr.base.sha, head: pr.head.sha };
  }
  const before = await current();
  if (before.head !== expected) return { status: 'stale', head: before.head };
  const reviews = await history(get, url);
  // Detect moving page boundaries and dismissals during collection.
  requireEvidence(isDeepStrictEqual(reviews, await history(get, url)));
  const after = await current();
  if (after.head !== expected) return { status: 'stale', head: after.head };
  requireEvidence(isDeepStrictEqual(before, after));
  return { ...after, reviews };
}
