# Check reviews for one PR revision

Use this experimental source command to ask whether every human on one
project gate approved a specific open GitHub.com pull request head. It
only reads evidence. The [static checker](../reference/semantics.md)
continues to validate declarations offline. Neither command can apply
a gate, grant permission, change a PR or merge it.

## Establish trust outside the PR

Run from an independently reviewed checkout with Node 26.15.0 and root
dependencies installed using `npm ci --ignore-scripts`. Keep the script,
dependencies, team files, mapping and its expected SHA-256 under project
control. Use an isolated directory outside the submitted tree. Never run
a proposed checker or take its policy, digest or credentials from the PR.
The calling project owns network permission, authorization and freshness
of this roster. Revoke a mapping by withdrawing its trusted digest.

Use a 1.0 team with `project.yaml` and explicit manifest hints. Select one
`project.approvalGates` entry with a nonempty `requiredApprovers` list
of direct human ActorSet IDs. For example, the following mapping requires
both humans on the gate named `review` in project `demo`. Substitute real
numeric repository and user IDs verified by the project owner. Store the
mapping in a private file outside the team.

```yaml
repository: example/project
repositoryId: 100
base: develop
project: demo
gate: review
humans:
  first: 12
  second: 13
```

This mapping is the project's explicit list of authorized accounts for
this gate. Recheck it when roles change. It does not infer authority from
display names, repository write access or a reviewer request. A User
account is a provider identity, not proof of who operated the account.
Unmapped authorities, delegation, quorum and team membership resolution
are outside this experiment. Gate selection and applicability to the
change are the responsibility of the trusted caller.

## Run only with permission to read the PR

Supply the policy digest from protected configuration, the PR number and
full head SHA from trusted event metadata or a separate verified lookup.
Do not use a synthetic merge SHA. Use the exact repository name and case.
Public reads can be anonymous. For private access provide a short-lived
read-only credential scoped to that repository (Pull requests: read)
through `NEXFLOW_REVIEW_TOKEN` in the trusted process only. Keep tokens out
of arguments, source files, logs and jobs running proposed code.

```sh
node tooling/pr-approval/cli.mjs "$TEAM" "$POLICY" "$POLICY_SHA256" "$PR_NUMBER" "$HEAD_SHA"
```

The command requires scoped semantic success and exact agreement between
the gate and the protected roster. It reads the PR and the chronological
[reviews](https://docs.github.com/en/rest/pulls/reviews) over HTTPS from
api.github.com with redirects disabled. Two complete reads of decision
metadata must agree. Each read stops at a short final page, with a bound
of 50 requests of 100 rows each. Each response is limited to 4 MiB and
the network operation to 30 seconds. The command checks the head again
and rejects a change of base, author or identity during collection.

| JSON status | Meaning |
| --- | --- |
| `approved` | Each required human's latest decision approves the expected current head. |
| `missing` | Required decision absent. Comments and pending reviews do not count or replace a decision. |
| `unauthorized` | Self-review, non-human account or an outside approval offered instead of a required one. |
| `stale` | Head moved or a required approval refers to a different commit, even with identical content. |
| `dismissed` | The latest decision was dismissed. Older approvals stay superseded. |
| `changes-requested` | A required reviewer requested changes without later approval. |
| `unverified` | Invalid inputs, unknown authority, incomplete, unavailable or inconsistent evidence. |

Exit 0 means approved, 1 means a negative finding, 2 means unverified.
Treat every other failure, missing output or malformed report as a stop.
The first failing required actor in policy order sets the summary. Check
all decisions for details. Keep IDs, review timestamps and hashes private.
Review bodies and credentials are excluded.

This is a point-in-time observation of the selected roster. It cannot
replace branch protection or evaluate other required reviews, checks,
merge-base differences or later dismissals. Recheck at the decision point
and enforce independently in the host. A stored JSON result is not a
trusted input to this command. No installed CLI, extension or runtime
behavior changes.

## Offline checks

From the repository root run the same synthetic controls as the PR Review Evidence workflow.

```sh
node --import ./scripts/test/package-network-deny.mjs --test tooling/pr-approval/check.test.mjs
```

The controls hold the team constant, vary external records and exercise
the command with a local transport substitute. No real approval is created.
