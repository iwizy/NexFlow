// The trusted project selects one gate and names every human who must approve.
import { parseText, sha256 } from '../../scripts/specification/reader.mjs';
import { validateSources } from '../../specification/semantics/javascript.mjs';

export const positiveId = n => Number.isSafeInteger(n) && n > 0;
export const fullSha = s => typeof s === 'string' && /^[a-f0-9]{40}$/.test(s);
export function requireEvidence(ok) {
  if (!ok) throw new Error('incomplete evidence');
}

export function requirements(policyText, digest, sources) {
  requireEvidence(sha256(policyText) === digest);
  const policy = parseText(policyText).value;
  requireEvidence(policy && Object.keys(policy).sort().join() === 'base,gate,humans,project,repository,repositoryId');
  const { repository, repositoryId, base, project, gate, humans } = policy;
  requireEvidence(typeof repository === 'string' && /^[a-z0-9-]+\/[a-z0-9_.-]+$/i.test(repository)
    && !['.', '..'].includes(repository.split('/')[1]) && positiveId(repositoryId)
    && typeof base === 'string' && base.length > 0 && typeof gate === 'string'
    && humans && typeof humans === 'object' && !Array.isArray(humans));

  requireEvidence(validateSources(sources).semantic === 'passed-scoped');
  const docs = sources.map(s => parseText(s.text).value);
  requireEvidence(docs.every(d => d.specVersion === '1.0'));
  const manifest = docs.find(d => d.kind === 'Project').project;
  const actors = docs.find(d => d.kind === 'ActorSet')?.actors;
  const gates = manifest.approvalGates?.filter(g => g.id === gate);
  requireEvidence(manifest.id === project && gates?.length === 1);
  const required = gates[0].requiredApprovers;
  // A proposal cannot weaken the protected roster by deleting a participant.
  requireEvidence(required?.length > 0 && new Set(required).size === required.length
    && Object.keys(humans).length === required.length
    && new Set(Object.values(humans)).size === required.length);
  for (const id of required) {
    requireEvidence(Object.hasOwn(humans, id) && positiveId(humans[id])
      && actors?.some(actor => actor.id === id && actor.kind === 'human'));
  }
  return policy;
}

export function decide(humans, author, sha, reviews) {
  const latest = new Map();
  for (const row of reviews) {
    // A comment or draft is not a new decision. Never revive an older approval.
    if (!['COMMENTED', 'PENDING'].includes(row.state)) latest.set(row.userId, row);
  }
  const otherApproval = [...latest.values()].some(row =>
    row.state === 'APPROVED' && !Object.values(humans).includes(row.userId));
  const decisions = Object.entries(humans).map(([actor, userId]) => {
    const row = latest.get(userId);
    let status;
    if (userId === author || (row && row.type !== 'User')) status = 'unauthorized';
    else if (!row) status = otherApproval ? 'unauthorized' : 'missing';
    else if (row.state === 'DISMISSED') status = 'dismissed';
    else if (row.state === 'CHANGES_REQUESTED') status = 'changes-requested';
    else if (row.state !== 'APPROVED') status = 'unverified';
    else status = row.sha === sha ? 'approved' : 'stale';
    return { actor, userId, status, ...(row && { reviewId: row.id, submittedAt: row.time, commit: row.sha }) };
  });
  const status = decisions.find(d => d.status !== 'approved')?.status ?? 'approved';
  return { status, decisions };
}
