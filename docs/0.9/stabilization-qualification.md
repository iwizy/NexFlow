# Stabilization, Migration And Safety Qualification

NF-123, 2026-12-01. **Qualification of the unchanged 0.1 Draft authoring
boundary; not ready for a stable-core release.** Final source-milestone review
belongs to NF-124. This record neither publishes 0.9 nor adopts a new dialect,
removal window, runtime or stable support promise.

## Candidate And Accepted Change Scope

The baseline is `e055b828485ae34235d834128b5ee755ee98e591`, after NF-122's
PR #165 and develop-to-main PR #166. The previous published source is
`v0.8.0`, `0998ee5739beb714a4d1409140d321d0791d7852`. The qualification's
producer revision is the exact PR head in CI, recorded in its JSON reports;
the baseline is not substituted for that producer revision.

[NF-122](breaking-change-inventory.md) adopted an inventory, **not** any of its
18 proposed core-contract changes or eight experimental expansions. Its ten
deprecated fields remain accepted. Therefore there are no newly accepted
language changes to convert in this task. Existing documented authoring
transitions are tested below; selecting a different stable core or retiring a
form would require its owning decision and a new qualification.

Manifest `specVersion: "0.1"`, Draft, schema IDs and all 17 kinds remain.
Package `0.5.0-alpha.1`, output/profile/claim versions and source milestone
numbers remain independent. Inputs labeled 0.2 are still rejected. No schema,
example, shipped implementation, dependency lock, oracle or RFC status changes here.
There is no general compatibility claim between all historical 0.1 snapshots.

## Concrete Authoring Observations

Run `node scripts/stabilization-migrations-smoke.mjs`. CI runs it alongside
the existing frozen interoperability corpus verification and uploads both
JSON reports in the `nf-119-corpus-check` artifact. The new report records the
exact producer revision, runner/fixture/input hashes, all 18 schema hashes,
normalized actual diagnostics and input non-mutation checks. Schema
acceptance is compared against both the baseline and published 0.8 schemas;
their exact bytes must remain unchanged or this qualification stops.

The existing 15 migration-schema fixtures and their oracle are reused without
edits. Nine positive and six negative observations retain their expected
results. The additional compact/legacy AgentSet pair and seven malformed
legacy-field cases bring this to **24 observations: 11 valid and 13 expected
rejections**. Every D01-D10 deprecation has a mapped route; retaining a field
does not stop its type/enum constraints being checked.

| Route | Before / preferred / conflict or invalid | Remaining authority decision |
| --- | --- | --- |
| D01-D07: AgentSet behavior duplicates | Legacy and compact identity valid; each of seven malformed deprecated fields rejected. Only those duplicates are omitted in the explicit preferred fixture. | Review the AgentDefinitionSet and policy closure before cutover. No automatic transfer, union, definition selection or activation is tested or supplied. |
| D08: scalar approval targets | Scalar and typed fixtures valid separately; mixed fields rejected. | A human must resolve target kind/scope. Structural validity is not human approval or permission. |
| D09: training policy | Reviewed false and explicit prohibited forms valid separately; mixed fields rejected. | Unknown/true policy intent has no safe automatic translation to an allowance. |
| D10: provider features | Legacy capabilities and preferred features valid separately; coexistence rejected. | Feature support grants no CapabilitySet action, permission or provider execution. |
| Workflow source hints | Singular and one-element plural forms valid separately; coexistence rejected. | Preserve explicit inventory and identity. No execution or implicit source search. |
| Opaque credential policy | Opaque before rejected; explicit deny fixture valid; unsafe allowance fixture rejected. | Unknown old intent is not equivalent to explicit deny. Human review must select credentials, purposes and denial policy. |

These are synthetic reviewed examples, **not a migration command**. No user
project is rewritten. Static migration results do not prove semantic
equivalence across arbitrary policies. The existing ActorSet, active-definition,
approval, credential, provider, override and semantic checks remain separate
evidence for their implemented boundaries, not complete policy enforcement.

## Actual Rollback And Downgrade Boundary

Six routes save exact original bytes, write the explicit preferred fixture in
an isolated temporary file, validate it, restore the saved original file and
compare its SHA-256 and bytes. The restored document is revalidated against
current and published 0.8 schemas. **All six byte restorations pass; five
restored inputs validate and one remains correctly rejected.**

That exception is the opaque credential policy. It was accepted by foundation
`3f70eb22d9ddfcdeab766cdd52a59f047cb82751`, which is tested from its actual Git
schema bytes; current and 0.8 snapshots reject it. Restoring that file with a
current validator does not restore historical acceptance. Reproducing the old
structural result requires the paired old schema snapshot and remains a
historical observation, not a safe credential or production downgrade.

This verifies file restoration, not automatic reverse conversion, package
upgrade/downgrade, runtime state migration, revoked grants, remote effects,
published artifacts or audit compensation. Unsupported and ambiguous cases
must stop for human review; no guessed kind, broadened policy or re-enabled
credential follows from a restored file or changed version label.

## Security And Human Approval Review

The [security model](../security-model.md), [human override](../human-override.md),
[credential handling](../credential-handling.md),
[package security](../reference-package-security.md) and
[versioned migration procedure](../migration-guide.md) continue to own their
boundaries. This change adds test data, a maintainer-side verifier and review
documentation, not an installed runtime path.

- Identity, capability, provider feature and extension declarations confer no
  grant. Deny/approval-required policy is not unioned away during migration.
- Active selection requires complete approved review/activation/audit data;
  synthetic fixture review fields are not a real person's approval. Draft,
  incomplete, ambiguous or multiply active definitions cannot be silently
  promoted by version order or source-file order.
- Credentials stay external. No live secret, provider call, network grant,
  executable extension, signing key or runtime experiment is introduced.
- Schema/static failures, unsupported versions and unknown intent remain
  explicit. Source CI and schema validity do not prove OS containment or
  runtime enforcement. The five 0.8 interoperability differences and 306 cases
  outside common support remain in their frozen evidence and dispositions.
- This is the accepted single-maintainer process, not an independent human
  security audit or an approval attributed to another person.

## Packages, Targets, Dependencies And Provenance

No package or native installer is offered by NF-123. Published tooling remains
the separately qualified `0.5.0-alpha.1` pair. Fresh evaluation archives from
this PR are candidates, even when they retain that private package version;
they must not be substituted for published bytes or prior native artifacts.

The existing **Reference Package Candidate** CI builds from the exact clean PR
head on Ubuntu 24.04 with Node 26.13.1, npm 11.20.0, TypeScript 6.0.3 and tar
7.5.22. It checks two reproducible builds, actual offline installs and detached
checksums/provenance (54 checks), then the actual installed security boundaries
(30 checks). It collects dated dependency/license inventories, SBOM, advisory
responses and applicable dispositions for **five separate graphs**: delivered
library, delivered CLI, maintenance tools, validation build and npm tool.
The report's source revision, package SHA-256 and all dependency inputs must
match the selected artifact; green status is not a universal npm safety claim.

The security policy retains bounded tooling risks, not repairs of
the affected build tool. The first candidate's scan correctly stopped on two
glob 13.0.6 inputs: updated cancellation advisory GHSA-3g3m-2fjr-6pw4 and new
ignore-pattern advisory GHSA-qxr8-q827-836c. The
[source-bound applicability review](npm-tool-applicability.json) retains the
failed run and hashes, records exact caller files and updates only the dated
policy. Neither delivered graph includes glob. The new ignore-pattern path
has no untrusted pattern source in the qualified fixed ci/pack/local-install
commands; unreviewed workspace/package/ignore metadata and other commands
invalidate that assessment. The old cancellation risk remains bounded, not
repaired. No dependency or toolchain upgrade is performed.

New/unavailable or changed advisory input still fails the
collector until reviewed. Current exact-candidate CI and downloaded evidence
are the receipts; the dated 0.8 scan is not relabeled as a current scan.

| Target / subject | Applicable evidence | Limit |
| --- | --- | --- |
| Current evaluation library/CLI archives, Linux AMD64 | Exact PR-head Reference Package Candidate artifact: provenance, SHA-256, offline installs, 54 package and 30 installed-boundary checks, dated five-graph scan. | Evaluation only; no new native lifecycle or published package acceptance. |
| Existing released source/tooling on Linux AMD64, macOS ARM64, Windows AMD64 | [0.8 source publication](../../release/0.8/publication-result.md), [published preview installation](../reference-cli-installation.md), and their exact immutable archives/receipts. Unchanged implementation/schema/lock inputs are verified. | Reused only for those exact historical artifacts and targets. New candidate bytes are not qualified on macOS/Windows by a Linux run. |
| Current PR-head native package upgrade/rollback or trusted signing | Not tested by this task; no new package distribution is proposed. | Separate exact-artifact/target qualification required before a distribution or lifecycle claim. No signing/notarization authority is inferred. |
| Production runtime/live integration/state migration | Unsupported; not run. | No full runtime, security containment or semantic conformance claim. |

The 0.8 readiness verifier preserves all 93 historical source-input hashes and
retained findings. **92 current input hashes remain identical**; its dated
applicability policy is now compared with the exact historical Git bytes,
while the changed current policy requires its own fresh exact-head collector
result. Historical reports are not rewritten to claim the new policy was
reviewed in November. Relevant source checks and final PR CI supplement that
reuse. If package/schema/implementation/locks or authority change later,
rerun affected migration, packaging, security and target checks against the
new bytes. Final release/security review at the publication cut remains
NF-124's job; this preparation does not approve stale future scans.

The policy edit also activates the historical 0.7 compatibility workflow.
Its first rerun on `8c504ad144cf1a42712031ca6bb5841908e32d10` failed because
the old verifier compared the dated policy with the current file. That failure
is retained in [run 46608496062](https://github.com/iwizy/NexFlow/actions/runs/46608496062).
The verifier now binds its policy to the original source and its 19 reviewed
documents to published `eb1a6cbe0c1a753c88b7d07119df74ced53ced56`; all original
hashes still match. The current CLI/library README status guides may evolve;
other current implementation-tree drift remains rejected. The workflow
continues to download the actual published
alpha packages and rerun their current offline extension fixtures. This is
historical-evidence maintenance, not a rescan of old release bytes or a waiver
of current candidate security checks.

## Version Support And Stable-Core Gate

Current support is the exact 0.1 Draft snapshot plus explicitly documented
compatibility forms, not all old 0.1 schemas and not repository-numbered input
dialects. All ten deprecated forms stay accepted without a new removal
deadline. Migration and restoration use original bytes and a pinned
schema/tool pair; ambiguous intent stops rather than guesses.

The existing [versioning](../versioning.md) and
[compatibility](../compatibility.md) policies remain in force. Before a stable
core promise, C01/C02/C17/C18 must still select exact included scope, dialect,
schema identity and claim/support vocabulary; C03-C13/C16 must settle meanings
of included contracts. C14/C15 gate any separate stable diagnostic/API/CLI
promise. A retained compatible form is an available decision, not an automatic
remove-at-1.0 condition. Optional E01-E08 implementations are not made mandatory.

| Qualification question | Disposition |
| --- | --- |
| Newly accepted breaking delta from NF-122 | None; do not turn an inventory proposal into an accepted change. |
| Existing authoring migrations/restoration and explicit unsafe cases | Qualified in the bounded structural/file scope above. |
| Full semantics, arbitrary policy equivalence and safe runtime downgrade | Unsupported/not tested; not passed. |
| Version support/compatibility policy **ready for stable release** | **Pending owning stable-core decisions; not passed.** The current Draft policy is explicit but is not a stable promise. |
| Final 0.9 source candidate/release readiness | NF-124 review required; no release GO or stable readiness is issued here. |

NF-123 supplies reproducible qualification and an explained gate, not evidence
that the stable-release criterion has been satisfied. The next review must
either keep this gate open for a clearly scoped Draft source milestone or
obtain and qualify the missing stable decisions. It cannot erase it with
successful source CI.
