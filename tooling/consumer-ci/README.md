# Check a team in a consumer pull request

Copy [project](project) into a separate test repository to check a proposed
[team](project/team) without installing NexFlow there. One human reviews the
work of one documentation agent. Change the maintainer ID and the check
should point to the broken link before anyone relies on it.

The [workflow](project/.github/workflows/nexflow.yml) runs the
[checker](project/ci/nexflow/check.mjs) and CLI archive from the **base**
revision against the **merge** version of `team/`. A replacement checker,
package manifest or install script in the proposed project is not used.
This is a copyable example, not a hosted action or a branch rule.

## Prepare the trusted input once

Use a fresh POSIX directory, Git, system tar and Node.js **26.15.0**.
Use this checkout for the template. Obtain the tool separately. The
**unreleased** CLI candidate 0.5.0-alpha.2 includes the library and schemas.
The [published alpha.1](../../docs/reference-cli-installation.md) is 0.1 only.
The [1.0 source release](../../docs/adopter-guide.md#released-source) does
not supply this CLI.

From the root of the checkout containing this guide, use empty sibling paths.
The one-time build needs network access for the pinned dependencies. It
runs away from the consumer. Store the archive only in an approved private
base or test directory. No binary is included here.

```sh
set -eu
cp -R tooling/consumer-ci/project ../consumer
git clone https://github.com/iwizy/NexFlow.git ../consumer-tool
git -C ../consumer-tool checkout --detach b558dff2aa83c6f1d646c71b01fea3c9578f3510
node ../consumer-tool/tooling/quick-start/install.mjs
cp ../nexflow-demo/archives/nexflow-cli-0.5.0-alpha.2.tgz ../consumer/ci/nexflow/
cd ../consumer
node ci/nexflow/check.mjs team
```

The final command needs only Node, tar, the trusted checker and the archive.
The expected line is `valid passed-scoped`.

The SHA-256 pin for the compressed CLI is
`ec37a70a5cbe07cfff0d84ec20ebf0b9b2e54b96626560d7379830b515053273`.
It matches the [package build](https://github.com/iwizy/NexFlow/actions/runs/51032491068)
at the revision above. The checker hashes the bytes **before** extraction,
checks the embedded revision and invokes the absolute bundled entry. A
checksum confirms the selected bytes. It provides no publisher signature.

## Connect the check

1. Review the workflow, checker, archive and three team files together in
   the private test project. Include the actual archive in the reviewed
   base tree, accounting for ignore rules. A pointer file will fail.
   Bootstrap the base before testing a PR. The workflow never falls back
   to a checker or archive from the proposed changes.
2. On the next PR, look for **NexFlow declarations / declarations**.
   The example requires only `contents: read`, with no stored checkout
   credentials, project secrets, comment posting or publishing. Checkout
   and Node setup need connectivity. The validation command works offline.
3. In a working copy of the proposed team, try the changes below one at a
   time. Restore the original files between changes. Run
   `node ci/nexflow/check.mjs team` from the trusted sample for a local replay.

| Change | Exit | One-line result |
| --- | --- | --- |
| Rename the display name to Updated Team | 0 | `valid passed-scoped` |
| Replace the entire maintainers list with `maintainers: false` | 1 | `schema NF-SCHEMA project.yaml /project/maintainers` |
| Change only the maintainer ID to `missing-do-not-log` | 1 | `semantic NF-REFERENCE-MISSING project.yaml /project/maintainers/0/id` |
| Set all three specVersion values to the string 0.1 | 3 | `unsupported NF-UNSUPPORTED-SEMANTIC-DIALECT <input> -` |
| Remove the archive in a local test copy | 4 | `tool CI-TOOL-FAILURE` |
| Replace its bytes in a local test copy | 4 | `tool CI-CHECKSUM` |

Only exit 0 passes. The check requires a complete Project, ActorSet and
AgentSet at the three fixed paths, successful discovery and schema checks,
and explicit `semantic-preview.1` / `passed-scoped` with no diagnostics,
truncation, unsupported results or runtime effects. Structural support for
0.1 cannot satisfy this demand. A schema-only success becomes exit 3.
Invalid output, usage, timeout or a failed process stops the job.
See the [static rule matrix](../reference/semantics.md) for exclusions.
No approval, execution, runtime conformance or provider access follows.

For the full replay from the original NexFlow checkout with the locked
maintenance dependencies installed, run the following command.

```sh
node scripts/consumer-ci-smoke.mjs ../consumer/ci/nexflow/nexflow-cli-0.5.0-alpha.2.tgz
```

[Reference CLI CI](../../.github/workflows/reference-cli.yml) rebuilds the
pinned archive in a separate checkout and runs these tests against two
disposable copies. The tests also reject a symlink, a missing CLI entry,
malformed success and a zero exit without semantics. They check unchanged
team bytes, a simulated checker replacement, child restrictions and exact
log lines. This replay does not install a workflow into another repository.

## Trust and maintenance

- Use an isolated, disposable Linux runner. Checkout writes its own copies.
  The trusted wrapper extracts into a private temporary directory and
  removes it. No workspace output, cache, report upload or project edit is
  required. The CLI gets an empty environment and Node permissions for
  reads only, without child processes or network. Discovery inspects
  ancestor directories, so filesystem reads are **not confined to team/**.
  Keep secrets off the runner. These process controls are not an OS sandbox.
- The checker emits at most one fixed or filtered line. Only a diagnostic
  code, known filename and limited JSON Pointer can appear. Other paths
  use a dash. Raw YAML, stderr, values and full JSON stay out of logs.
- The PR workflow itself can change. Review workflow changes separately
  and keep the normal read-only PR event. Do not run privileged jobs on
  untrusted code. This sample makes no claim to enforce repository rules.
- To update, select a reviewed source revision and build the candidate
  away from PR inputs. Compare its digest to independent build evidence.
  Review the pin, CLI envelope, semantic scope, Node and action revisions
  together. Re-run the cases on the new trusted copy before adopting it.
  The update PR itself still checks with the old base. Confirm the new
  base with a follow-up test. Roll back the trusted files as one unit.
- To disable, remove the workflow and the private checker/archive pair.
  Keep the authored team files. If a repository owner independently made
  this check required, coordinate removal with that owner first.
