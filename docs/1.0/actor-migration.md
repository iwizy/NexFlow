# Migrating teams with explicit actors

This source checkout adds an [authoring command](../../scripts/authoring/cli.mjs)
for reviewing a copy of a 0.1 project as 1.0. The published v1.0.0 source
[original command](schema-reader-migration.md) still covers the minimal
Project + AgentSet route. Neither the published preview packages nor the
candidate reference CLI acquire a migration command.

## Prepare and restore Minimal Team

Use a clean checkout with Node 26.15.0 and the locked source dependencies
from the [contribution guide](../../CONTRIBUTING.md). Use a trusted, private
parent directory. Both output names must be new.

```sh
node scripts/authoring/cli.mjs migrate --root examples/minimal-team --project project.yaml --output ../team.json
```

Save the returned `recordSha256` separately in a trusted place. This digest
covers the entire file including its final newline. The record contains
private source and target data in reversible Base64. Review `relation` and
the decoded `files[].targetBase64` against each `targetSha256` before adopting
anything in a separate workspace. No active files change. Keep the original
checkout, dependencies, record and digest together with your recovery plan.

```sh
node scripts/authoring/cli.mjs rollback --record ../team.json --sha256 SAVED_SHA256 --output ../restored
```

Replace `SAVED_SHA256` with that saved value. Recovery compares the digest,
rebuilds the whole record with the same tool and schema set, then writes
the original bytes to a fresh directory. A digest alone cannot authenticate
an untrusted record. The original CLI's compact JSON digest differs from
the file digest. Use its own rollback instructions for existing records.
Recovery covers authored files only. It cannot reverse actions, permissions,
installations or external state.

## Supported paths

All paths require a consistent 0.1 assembly, fixed local schemas, matching
project IDs and exact source hints. Review the [library](../../scripts/authoring/migration.mjs)
and [controls](../../scripts/authoring/check.mjs) for the field lists.

| Input | Prepared 1.0 copy | Evidence and recovery |
| --- | --- | --- |
| Minimal Project + AgentSet | Existing `minimal-inert-identity` route, unique agent IDs and descriptive fields only | Original [fixture](../../fixtures/specification/1.0/migration.json), format 1, exact restore |
| Project + ActorSet | `human-team`, declared humans only | Human subset of Minimal Team, format 2, exact restore |
| Project + ActorSet + compact AgentSet | `actor-team`, human owners and one explicit typed bridge per agent | Minimal Team plus a distinct actor ID, comments and CRLF, format 2, exact restore |

The actor routes require at least one human. Each listed maintainer resolves
to a human actor by ID. Every agent actor must point to a unique AgentSet
identity via `agentRef`. For example, actor `writer` can reference agent
`docs-agent`. Matching names alone never establish a bridge.

Only the quoted `specVersion` token changes on the actor routes. The reader
checks both schema sets, paths and kinds. The library independently rebuilds
the identity relation on each side, compares every parsed field except the
version and runs the scoped 1.0 static validator. The record binds original
and target bytes, schema hashes, tool sources and lock inputs to both authored
versions. This establishes identity preservation within these profiles.
It grants no authority, executes nothing and makes no full conformance claim.

## Eight maintained examples

[Before](../../fixtures/authoring/before.json) at
`d4ce12f1bf94dacadc400177e5a3ef676d4c0065` the original migrator rejected
all eight as outside its two-document profile. [After](../../fixtures/authoring/after.json)
uses the same inputs. Every refusal below leaves 0.1 intact with no record.
All seven contain additional modules, project policy and a singular workflow
hint. The six 16-document assemblies also contain D01–D07. Review every
applicable item below before manually migrating the full assembly.

| Project | Files | Before → after | Action for the author |
| --- | ---: | --- | --- |
| Minimal Team | 3 | unsupported → prepared | Verify `human-maintainer` and the `docs-agent` bridge. All three restored hashes equal the originals. |
| Solo Developer | 10 | unsupported → unsupported | Preserve `human-change-review` for writes and commands across tasks and handoffs. |
| Enterprise Team | 16 | unsupported → unsupported | Reconcile security, compliance and release approvals with the definitions. |
| Open Source Maintainer | 16 | unsupported → unsupported | Verify triage, PR review and release note approval targets. |
| Product Delivery Team | 16 | unsupported → unsupported | Confirm the acceptance, quality and launch gate owners. |
| Research Lab | 16 | unsupported → unsupported | Review experiment, reproducibility and publication controls. |
| Software Team | 16 | unsupported → unsupported | Reconcile dependency, tool, network and credential reviews with permissions. |
| Startup Team | 16 | unsupported → unsupported | Preserve the separate product and release reviews. |

Run `node scripts/authoring/check.mjs authoring-evidence.json` with a fresh
output name in a Git checkout. Stable Core Authoring captures both runs,
the exact revision, environment, per-file hashes and positive and negative
controls on each target. Input hashes cover the UTF-8 JSON serialization
of ordered `{source,text}` entries. The tests compare restored bytes directly.

## Decisions that stay with the author

The [compatibility inventory](../0.9/breaking-change-inventory.md) retains
all ten deprecated forms. No removal date changes. The command reports
matching codes together and leaves these forms untouched. For D01–D07,
review AgentSet requests against the selected definition and its constraints.

| Code | Field or boundary | Required action |
| --- | --- | --- |
| D01 | `permissions` | Reconcile each effect with PermissionSet without combining grants. |
| D02 | `capabilities` | Resolve actions in CapabilitySet and check permission separately. |
| D03 | `contextAccess` | Preserve ContextSet sources, classification and access. |
| D04 | `memoryAccess` | Preserve MemorySet scopes, consumers, writers and retention. |
| D05 | `autonomyLevel` | Preserve all narrower limits and human decisions. |
| D06 | `providerPreferences` | Review model profiles, constraints and fallback intent. |
| D07 | `extensions` | Resolve declarations without enabling execution. |
| D08 | Gate `appliesTo` | Identify each exact typed target and review all attachments. |
| D09 | Provider `allowTrainingUse` | False maps to prohibited. True requires explicit consent review before selecting a policy. |
| D10 | Provider `capabilities` | Map reviewed labels to features. Ask the author about unknown labels. |
| `workflow-review` | `manifests.workflow` | Retain the hint or explicitly choose a one-element `workflows` list with the same path. Verify workflow selection and never combine both hints. |
| `additional-modules`, `policy-review` | Other modules, defaults, gates or policies | Review the full reference graph, effects and approvals. Keep the existing assembly until qualified. |
| `outside-identity` | Extra fields, missing humans, duplicate or unresolved identities | Check fields and explicit associations. Keep operational data for separate review. |
| `invalid-source`, `source-version` | Invalid, mixed or non-0.1 input | Validate the project, paths, kinds and version before retrying. |
| `invalid-utf8`, `version-spelling`, `nonportable-path` | Invalid text, unusual token or ambiguous file name | Review UTF-8, quote 0.1 literally and use distinct portable YAML paths. |
| `target-mismatch`, `record-limit` | Failed preservation or record over 8 MiB | Keep originals and investigate the difference or prepare a manual migration. |

Exit 0 means prepared or restored. Exit 1 requires review. Exit 2 covers
usage, workspace, integrity or output errors. Check the trusted digest,
exact checkout and destination before retrying. Discard incomplete outputs
after an I/O failure. Never remove policy fields just to qualify.
