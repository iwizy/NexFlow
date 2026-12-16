# NexFlow Release Evidence

Current source release: [**`v1.0.0`**](https://github.com/iwizy/NexFlow/releases/tag/v1.0.0).

This directory contains standalone artifacts for recording release decisions.
They are repository maintenance records, not NexFlow project manifests, release
announcements, conformance certificates, or runtime guarantees.

Completed commit-bound records may be published as GitHub release assets. This
avoids embedding a self-referential commit hash in the commit being evaluated
while keeping the record, check output, and review attached to the exact tag.

## 1.0 Stable Core Source Release

NF-127's historical preparation retains the [revision-bound review](1.0/review.md), [record](1.0/record.json),
[evidence](1.0/evidence.json), [notes](1.0/release-notes.md) and
[publication procedure](1.0/publication.md). The version-qualified
[readiness schema](1.0/candidate-readiness.schema.json) retains the original
record shape 0.1 and all mandatory decision guards, selecting authored 1.0
without changing the historical schema. CI emits actual HEAD-bound records and
three native source-archive rehearsal reports. [v1.0.0](https://github.com/iwizy/NexFlow/releases/tag/v1.0.0) publishes the
reviewed source/static scope. The [publication record](https://github.com/iwizy/NexFlow/releases/download/v1.0.0/PUBLICATION.json),
[checksums](https://github.com/iwizy/NexFlow/releases/download/v1.0.0/SHA256SUMS) and [native verification](https://github.com/iwizy/NexFlow/actions/runs/49249575511)
cover both public archives and the exact tagged sources. The readiness result
is ready-with-notes for the stable source scope.

## 0.9 Stabilization Candidate

NF-124's [review](0.9/review.md), [record](0.9/record.json) and
[evidence](0.9/evidence.json) retain the exact prepared source review and
ready-with-notes outcome after explicit
[RFC-0026 adoption](../rfcs/reviews/2026-12-01-stable-support-policy-adoption.md).
[v0.9.0](https://github.com/iwizy/NexFlow/releases/tag/v0.9.0) is published.
Its [publication result](0.9/publication-result.md),
[PUBLICATION.json](https://github.com/iwizy/NexFlow/releases/download/v0.9.0/PUBLICATION.json)
and [SHA256SUMS](https://github.com/iwizy/NexFlow/releases/download/v0.9.0/SHA256SUMS)
record actual source/archive/native verification. Prepared notes/procedure keep
their historical authority boundaries. Manifest 0.1 Draft, published tooling
0.5.0-alpha.1 and all retained limitations remain; no stable core, new runtime,
installer or trusted signature is claimed.

## 0.8 Interoperability Review

NF-121's [technical review](0.8/review.md), [readiness record](0.8/record.json)
and [evidence index](0.8/evidence.json) preserve the source-bound decision and
five retained differences. [v0.8.0](https://github.com/iwizy/NexFlow/releases/tag/v0.8.0)
is published. Its [publication result](0.8/publication-result.md),
[PUBLICATION.json](https://github.com/iwizy/NexFlow/releases/download/v0.8.0/PUBLICATION.json)
and [SHA256SUMS](https://github.com/iwizy/NexFlow/releases/download/v0.8.0/SHA256SUMS)
record actual archive/native verification. The reviewed pre-publication files
remain historical; manifest 0.1 / Draft and ready-with-notes remain in force.

## 0.7 Extension Hardening Review

NF-118's [technical review](0.7/review.md), [readiness record](0.7/record.json)
and [evidence index](0.7/evidence.json) bind the source and fixture scope of the
source milestone to NF-115–117 and actual CI results. The original
[pre-publication notes](0.7/release-notes.md) retain their reviewed scope.
[v0.7.0](https://github.com/iwizy/NexFlow/releases/tag/v0.7.0) is now published; its
[public-download receipt](https://github.com/iwizy/NexFlow/releases/download/v0.7.0/PUBLICATION.json)
and [SHA256SUMS](https://github.com/iwizy/NexFlow/releases/download/v0.7.0/SHA256SUMS)
record the exact source and passed native checks. Historical readiness records
remain unchanged and do not themselves grant publication authority.

## 0.1 Candidate Record

- [`candidate-readiness.schema.json`](candidate-readiness.schema.json) validates
  the machine-readable record format.
- [`0.1-candidate-readiness.template.yaml`](0.1-candidate-readiness.template.yaml)
  is the authoring template for a candidate review.
- [0.1 Readiness Checklist](../docs/readiness-checklist.md) defines the review
  criteria and evidence expectations.
- [0.1 Candidate Scope](../docs/0.1-scope.md) defines the frozen baseline,
  feature treatment, deferred work, and blockers used by the review.

The template starts in `not-evaluated` state. Before making a release decision,
maintainers should replace every placeholder, attach factual evidence, and run:

```sh
npm run candidate-readiness-smoke
```

The command checks the template, schema decision guards, required gate set, and
focused positive and negative cases. It does not run the evidence commands,
verify external links, approve a tag, publish a release, or prove runtime safety.

## Decision Rules

- `ready` and `ready-with-notes` require an exact 40-character commit hash, an
  evaluation timestamp, a decision maker, no unresolved blockers, and every
  gate to be `passed` or `not-applicable`.
- `blocked` requires at least one unresolved blocker.
- `deferred` records an intentional decision to postpone the review.
- `not-evaluated` is the only valid template default and makes no release claim.

Every outcome other than `not-evaluated` requires an exact candidate commit,
evaluation timestamp, decision maker, and rationale so the decision remains
auditable.

A ready decision must also identify the scope document revision used for the
review and include factual closure evidence for every blocker listed there.

The record format uses `recordVersion`, independently from manifest
`specVersion`, conformance `claimVersion`, and any eventual release tag.

## Milestone Reviews

- [0.2 Validation And Conformance Review](0.2-release-review.md) maps the released
  release to all eight `0.2` criteria and its compatibility boundary.
- [0.3 Semantic Consistency Review](0.3-release-review.md) maps the released
  release to all twelve `0.3` criteria and distinguishes structural checks,
  partial semantic evidence, manual expectations, and unimplemented behavior.
- [Preparation Check Results](0.2-0.3-preparation-checks.md) records the exact
  source revision, commands, results, CI links, and evidence limitations.

The maintainer approved the two scopes and sequential publication on
`2026-10-01`, subject to final candidate checks. Both releases are now published
and verified, each with its own exact commit, full checks, completed review,
readiness record, and checksums attached to GitHub:
[v0.2.0](https://github.com/iwizy/NexFlow/releases/tag/v0.2.0) and
[v0.3.0](https://github.com/iwizy/NexFlow/releases/tag/v0.3.0).

Preserve real publication dates and history. Each future eight-gate record
must also cite its milestone-specific criteria; passing the generic record
schema alone does not complete them.

## 0.4 Runtime Decision Readiness

Published and verified as [v0.4.0](https://github.com/iwizy/NexFlow/releases/tag/v0.4.0)
on 2026-10-28, after the explicit merge/publication instruction. The
[publication receipt](0.4-publication.md) binds release commit
`5cb33caad080f61808949c1de17df2879da9996f`, 68 exact-source checks, five main CI
workflows, all five downloaded assets and all 1,059 source-archive files.
Assets contain source-bound decision/evidence/checksums; no executable package
or runtime is published. Historical readiness records keep their original bytes.

Prepublication preparation: the [October 28 completion review](0.4-completion-review.md)
and [exact-candidate record](0.4-completion/record.json) close NF-103 with
`ready-with-notes` for a repository source/decision/evidence milestone. Both
previous blockers have explicit dispositions; rejected candidates and upstream
affected versions stay visible. [Prepublication draft notes](0.4-completion-notes.md)
describe the offered format and limits. Those records did not grant publication;
the subsequent explicit instruction and actual service/download verification are
recorded in the separate publication receipt. Independent version domains remain
unchanged, and package registry publication is not included.

`node scripts/release-0-4-completion-smoke.mjs` verifies the forward comparison
amendment, every new graph/advisory input, exact code/inventory bindings,
candidate checks/CI and the separate readiness decision. It makes no general
runtime/toolchain safety or independent review claim.

The [October 26 review](0.4-readiness-review.md) assesses the unchanged eight
release-plan criteria at one exact source commit. It records `not-ready`, 66
passed source checks, scoped Accepted RFC-0025 evidence, two owned release
blockers and a fresh nine-graph advisory refresh. The
[record and immutable index](0.4/record.json), [checksums](0.4/SHA256SUMS) and
[unpublished draft notes](0.4-release-notes.md) preserve the distinction between
architecture acceptance and release approval.

`node scripts/release-0-4-readiness-smoke.mjs` verifies source bindings, response and file
integrity, eight-criterion coverage and retained blockers. It does not scan for
new vulnerabilities, re-run native benchmarks, amend the release plan, approve
publication or manufacture maintainer consent. Its original open-blocker record
is preserved; the October 28 completion above is the forward outcome.

## 0.2 Validation Checkpoint

The dated [validation/conformance checkpoint](../docs/0.2-validation-checkpoint.md)
assesses all eight `0.2` criteria using a later immutable source baseline.
Its [source check record](0.2-validation-checkpoint-checks.md) distinguishes
45 actual local checks, exact-main CI and historical publication metadata.
Diagnostic and implementation-conformance gaps remain partial.

`npm run validation-checkpoint-smoke` checks bindings, completeness and
non-approval; it does not certify a validator, re-evaluate release assets,
refresh the older conformance statement or authorize publication. The existing
`v0.2.0` / `v0.3.0` decisions, tags, dates and assets are not rewritten.

## 0.5 Beta Preparation

The [beta preparation checkpoint](../docs/0.5-beta-checkpoint.md) assesses
B1–B8 at one exact source revision and remains `not-ready`. Its separate
[source checks](0.5-beta-checkpoint-checks.md) distinguish local maintenance
results, main CI and historical language experiment evidence from missing
artifact-level tests and independent release review.

`npm run beta-checkpoint-smoke` checks this preparation record's consistency,
coverage and non-approval. It does not use the `0.1` readiness schema as a beta
approval, evaluate a package, accept an architecture, or authorize publication.
Release evidence for future candidate bytes requires a new exact-candidate
record, real reviewer decisions, and completion of the preceding `0.4` gates.


## 0.5 First Alpha Review

NF-110 prepares the [current first-alpha review](0.5-preview-review.md) and
[draft prerelease notes](0.5-preview-release-notes.md), with the selected
NF-104 `v0.5.0-alpha.1` label. The existing B1–B8 checklist and standalone
candidate-readiness record are reused; historical beta/alpha preparation remains
unchanged. A technical readiness result is not publication authority. Exact
selected archives have security/native evidence and synchronized
[installation](../docs/reference-cli-installation.md),
[compatibility/support](../docs/reference-cli-compatibility.md) and
[conformance non-claim](../conformance/REFERENCE-CLI-PREVIEW-NON-CLAIM.md).
The [candidate record](0.5-preview/record.json) and
[evidence index](0.5-preview/evidence.json) are checked by
[`release-preview-review.mjs`](../scripts/release-preview-review.mjs), which
prepares the selected actual bytes, checksums and original evidence in CI.
Its output is review material, not a publication. The
[publication runbook](0.5-preview-publication.md) requires separate authority,
the approved release cut and actual public-download/install receipts.

## Published versions

The published release sequence is **`v0.1.0` → `v0.2.0` → `v0.3.0` → `v0.4.0` → `v0.5.0-alpha.1` → `v0.6.0` → `v0.7.0` → `v0.8.0` → `v0.9.0` → `v1.0.0`**.

## Repository History Note

This repository was recreated on June 23, 2026 after personal files were accidentally committed during early bootstrapping.

The repository history was sanitized and republished with original commit author dates preserved where possible. Old pull request links from the previous repository instance should be considered obsolete.

No project specification content was intentionally removed as part of this cleanup.
