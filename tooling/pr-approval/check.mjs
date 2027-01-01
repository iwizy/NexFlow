import { boundedFile, loadWorkspace } from '../../scripts/specification/workspace.mjs';
import { requirements, decide, requireEvidence } from './decision.mjs';
import { inspect } from './github.mjs';

export async function check(args, token, request) {
  const result = { status: 'unverified', executionAuthorized: false };
  let reason = 'invalid-input-or-policy';
  try {
    const [root, file, digest, pr, expected] = args;
    requireEvidence(args.length === 5 && /^[1-9]\d*$/.test(pr));
    const policy = requirements(boundedFile(file, 65536), digest, loadWorkspace(root, 'project.yaml'));
    const number = Number(pr);
    reason = 'incomplete-or-inconsistent-evidence';
    const evidence = await inspect(policy, number, expected, token, request);
    const { repository, repositoryId, gate } = policy;
    return { ...result, repository, repositoryId, gate, policySha256: digest, number, expected,
      head: evidence.head, ...(evidence.status === 'stale' ? { status: 'stale' }
        : decide(policy.humans, evidence.author, expected, evidence.reviews)) };
  } catch {
    // Never echo paths, review text, request failures or credentials.
    return { ...result, reason };
  }
}
