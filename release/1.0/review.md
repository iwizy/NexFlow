# 1.0 Stable Core Source Review

NF-127, 2026-12-09. **Technical readiness: ready-with-notes for the adopted
source/static scope**, subject to successful exact-head CI and native source
archive rehearsal. This is a technical assessment under the existing
single-maintainer process, not a personal publication signature or independent
human audit. No source-main promotion, tag, release or package publication is
approved here.

## Exact Candidate And Evidence

The accepted implementation baseline is **`0f19ae74041f1afaa6afc08f4196169cc1c1205e`**, tree
`2c88f80ab03b7a84e74d825a19666ac753102e91`: repair [#178](https://github.com/iwizy/NexFlow/pull/178)
was merged first, then qualification [#177](https://github.com/iwizy/NexFlow/pull/177).
All 15 post-merge checks passed. Its tree equals the reviewed `a4feeb6` head.
The preceding [v0.9.0](../0.9/publication-result.md) is published and verified.

[Evidence](evidence.json) pins the baseline, unchanged contract/implementation
trees, source files, downloaded ZIP digests and raw receipts. This preparation
changes review/current documentation only; the verifiers and rehearsal are
maintenance tools. `record.json` records that baseline assessment. CI emits a
commit-bound copy with **its actual HEAD**, review-input hashes and actual
archive/target observations; the baseline is never substituted for that HEAD.
At a later main cut, compare its full Git tree with the successful reviewed
candidate and rebind the record to the exact approved main revision. A different
implementation, lock, input, target or archive requires affected qualification.

## December Node Security Requalification

The 11 December [post-merge package scan](https://github.com/iwizy/NexFlow/actions/runs/48799333361)
on `a37d10a92f24a2a5c57f9c2212fa0f1e7807b8d0` found a newer external Node security
release while the toolchain was pinned to 26.13.1. The source candidate now
requires Node **26.15.0**. The official bulletin covers 26.x and includes
fixes to networking and bundled dependencies used by maintenance tooling.
Build provisioning and advisory collection use HTTPS. The validation-only CLI
has a separate offline scope. See the [Node.js bulletin](https://nodejs.org/en/blog/vulnerability/december-2026-security-releases).

The isolated npm 11.20.0 overlay retains its packages and tree digest. The
package verifier still checks the current runtime, latest security release and
bundled undici, plus the same advisory dispositions. The source candidate CI
reruns packages, offline lifecycle, native authoring/source archives and the
static corpus. The historical packages and receipts retain their original Node
and byte digests. The new migration record binds the new toolchain tuple. For
rollback of an older record, use the exact original toolchain and source tuple.
The [transition record](node-security-requalification.json) binds the changed
inputs. The published preview remains a separately versioned snapshot with its
original Node requirement. Use this review together with the CI for the selected
source revision before promoting a release candidate.

The first Node 26.15.0 PR run exposed a historical 0.7 check that compared the
current package trees and security collector to the old release. The verifier
still checks the old Git sources exactly. Current package deltas now require
the explicit version-pin transition and the current package/security checks.
See the [retained 0.7 check failure](https://github.com/iwizy/NexFlow/actions/runs/49154656044). The 0.9 archive check also verified the old 0.7 verifier. It now resolves that original hash from the published 0.9 source. See the [retained 0.9 check failure](https://github.com/iwizy/NexFlow/actions/runs/49154921629).

## Every 1.0 Release-Plan Criterion

| Criterion | Disposition and exact evidence |
| --- | --- |
| core manifest semantics are stable | Passed for adopted [RFC-0027 S1-S6/C01-C18](../../rfcs/RFC-0027-stable-core-contracts.md). Its exact 2026-12-05 adoption is retained. Optional modules require dependency closure; unknown required meaning blocks its claim. PromptSet prompt `appliesTo` is explicitly excluded, not assigned invented semantics. |
| required fields and reference rules are stable | Passed for 18 fixed local schemas/17 kinds and the accepted shape/reference rules. Qualification maps 86 inventory rows to 96 paths; all 11 original semantic negatives and 246 controls reach the independent JS/Python interpreters. |
| conformance vocabulary is stable | Passed for separate NF-MANIFEST/NF-SCHEMA/NF-SEMANTIC/NF-CLI/NF-RUNTIME/NF-EXTENSION scopes. Supported, partial, unsupported, not-applicable and not-evaluated remain distinct. No certificate, stable diagnostic/API ABI or blanket full-core implementation claim follows. |
| validation behavior is documented | Passed for [source authoring](../../docs/1.0/schema-reader-migration.md), [independent static qualification](../../docs/1.0/conformance-review.md) and actual library/CLI dialect probes. Reader validate/inspect remain schema-only; semantic libraries are separate interfaces. |
| compatibility and migration policy are clear | Passed for [accepted P1-P6](../../rfcs/RFC-0026-stable-version-support-and-compatibility.md), preserved exact 0.1 tuples and bounded Project + AgentSet migration/exact rollback. The 157 native checks per target include unsupported/tampered tuples, no-overwrite and safe failures. No general policy converter or runtime rollback is promised. |
| security model and approval gate requirements are normative | Passed for conditional S4 duties: deny precedence, all applicable gates, authentic human approval, revocation/revalidation, external-only credentials and audit failure boundaries. Static human/service/cycle and unsupported-approval controls qualify declarations; they do not authenticate decisions or enforce effects. |
| provider and runtime neutrality are preserved | Passed for S5 and unchanged provider/extension contracts. No SDK, platform, loader, credential, network or live integration is required by core declaration support. Unknown hard eligibility prevents a dependent claim. Offline source checks introduce no provider effects. |

## Qualification And Remaining Differences

The [download receipts](inputs/qualification-receipt.json) bind the actual
0f19ae7 ZIP and both report member hashes. The accepted verifier rechecked every
raw observation against the unchanged [qualification snapshot](../../conformance/stable-core/evidence/authority-dag/requalified-report.json)
and [semantic snapshot](../../conformance/stable-core/evidence/authority-dag/semantic-report.json).
Those existing reports are reused rather than duplicated; only their producer
revision and raw report digest are normalized, exactly as in the accepted verifier.
There are 309 new corpus cases plus 447 retained cases, **290/290 schema oracle
matches**, **257 qualified semantic operations**, zero substituted schema refusals
and 254 exactly retained previous observations. Shared-DAG human/service/cycle
regressions passed both real processes within the 5-second regression budget.
This is not a performance ranking or SLA.

Keep **50 diagnostic-shape differences, two parser differences**, the original
five legacy comparison differences and 306 cases outside that common scope.
Nonempty prompt targets, legacy scalar gate bindings, unadopted review-status
grammar and scoped activation do not gain support through a stable tag. There is
no participating independently enforcing 1.0 runtime or observed external adopter.
These are retained exclusions/unsupported claims, not mandatory static failures
relabeled as notes. Any new failure in an applicable mandatory gate blocks readiness.

## Versions, Support And Ownership

| Domain | Selected / retained boundary |
| --- | --- |
| Repository proposal | `v1.0.0` Stable Core **source** release; not yet published. Latest public source remains v0.9.0. |
| Authored contract | `specVersion: "1.0"`, Accepted S1-S6/C01-C18. Old authored 0.1 remains Draft, byte-exact and readable in its existing scope. |
| Schemas | 18 local 1.0 draft-2020-12 resources with immutable IDs under `https://nexflow.dev/schemas/spec/1.0/`. No HTTP endpoint or independent schema package is published. |
| CLI/library | Published `0.5.0-alpha.1`, supports 0.1 only. Source reader accepts 0.1/1.0; static semantic libraries do not create a stable CLI/API/diagnostic contract. |
| Claims / readiness records | Claim format 0.1 and readiness shape 0.1 remain independent. The version-qualified readiness schema changes only its ID/title and candidate dialect; the original 0.1 schema stays exact. |
| Supported stable line at publication | Apply already adopted P1-P6 to the included 1.0 contract: latest patch of the latest minor within one maintained major. No older-minor backports, parallel multi-major support or removal date is invented. Legacy 0.1 reader compatibility is not a second stable-support branch. |

Breaking changes after publication require an owning decision, a new major for
the affected stable contract, announced deprecation/coexistence, migration and
restoration evidence. Retain at least one subsequent compatible minor cycle
before an announced breaking removal, subject to the adopted reviewed unsafe-
ambiguity exception. Do not remove D01-D10 or singular workflow hints at 1.0.

The [existing ownership](../../rfcs/reviews/2026-10-11-single-maintainer-ownership.md)
remains: Alexander Agafonov owns validation/CLI, security/dependencies and
release/CI, best effort at available sessions. No SLA, fixed hours, response/fix
deadline, new responder or independent review is promised. Runtime ownership is
design-only; signing coordination supplies no certificate or trusted signature.
Support activation and final publication remain part of the separate release GO.

## Security And Source Distribution

The **2026-12-08** scan of `0f19ae74041f1afaa6afc08f4196169cc1c1205e` has five graphs, zero
unresolved/requires-review inputs, zero delivered library/CLI matches, and the
previous **4 maintenance + 14 npm-tool** bounded advisory instances. Read the
[raw dispositions and gaps](inputs/security-report.json); this is not a claim
of universally safe dependencies, current OS/CPE coverage or a new waiver.
[54 package checks](inputs/package-checks.json), [30 installed boundary checks](inputs/installed-boundaries.json)
and [provenance](inputs/package-provenance.json) describe auxiliary evaluation
packages, not new public 1.0 packages. New exact-head package CI retains its
normal current-advisory gate; changed findings require actual disposition/repair.

Native source archive rehearsal uses the existing Linux AMD64/ubuntu-24.04,
macOS ARM64/macos-15 and Windows AMD64/windows-2025 runners. It checks every
extracted Git blob before/after offline schema/authoring/migration/readiness and
validation-only CLI checks, records actual OS/architecture/tool/prerequisites,
and emits the exact HEAD/tree/archive checksum. A fixture host, cross-build or
old source report cannot substitute for these observations. Rehearsal is not a
public download, installer lifecycle, network sandbox or trusted-signature test.
This unsigned source release needs no signing/notarization credential.

## Retained First Preparation Failures

The first candidate `45e1df787ddda08ea937a3a4d4dbe476ffde6f4d` failed
[native source rehearsal](https://github.com/iwizy/NexFlow/actions/runs/48254054428)
before validation because the existing in-memory 64 MiB Git archive capture
returned ENOBUFS. Archive generation now writes directly to a temporary file;
all path/type and byte-exact Git-blob checks remain. No manifest input budget,
source comparison or readiness gate was relaxed.

[Schema Validation](https://github.com/iwizy/NexFlow/actions/runs/48254054194)
also rejected an added current-status paragraph in the immutable adoption index.
That index is restored byte-exact; current status belongs in this review and the
other current summaries. The accepted adoption record and hash guard are not
changed. The failed head/logs remain historical; only successful checks of the
new exact head can qualify the corrected preparation.

The corrected source archive at `34f207041fe98e1109e44211889f29af98b30280`
passed [all three native rehearsals](https://github.com/iwizy/NexFlow/actions/runs/48254409563).
Its separate [Windows checkout authoring job](https://github.com/iwizy/NexFlow/actions/runs/48254409476/job/148132456756)
failed the schema-integrity check. A controlled CRLF checkout reproduced that
refusal on the unchanged reader; this local reproduction is not native Windows
qualification. Native authoring/rehearsal workflows now disable Git CRLF
conversion **before** checkout on their disposable runners. Neither schema
hashes nor the reader integrity check is normalized or weakened. The new exact
head must pass both checkout and archive jobs; the old failure stays retained.

## Actions Still Required Before A Verified Release

1. Review this PR and successful exact-head CI, including all three native
   source-rehearsal reports and their actual fingerprints. Resolve new mandatory
   failures; keep prior failures and infrastructure attempts.
2. Obtain separate instructions to merge preparation into develop, then promote
   develop to main through the normal release PR; wait applicable main CI and
   compare the exact source tree with the reviewed candidate.
3. Obtain explicit tag/source-release publication approval. Use the reviewed
   [notes](release-notes.md) and [publication instructions](publication.md), the
   exact approved main SHA, commit-bound record and actual archive hashes.
4. After publication, download the real ZIP/TAR.GZ, compare every Git blob and
   SHA-256, run the prescribed offline checks on all three native targets, and
   record actual public-source verification. It remains **not-tested now**.

No new runtime/integration, general migration, signing or package publication is
needed to meet this adopted source/static release scope. A request to add one
changes the scope and requires its own evidence and authority.
