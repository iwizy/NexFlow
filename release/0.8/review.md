# 0.8 Interoperability Release Review

NF-121 records **ready-with-notes for a repository source milestone**, proposed
as `v0.8.0`. The selected executable/input source is
`6d8e96074e056efce3c96499c928076ac1050ec5` on develop. Review text and its
clarifications have separate exact file digests and Git blob identities in the
[evidence index](evidence.json). Those retain the text actually reviewed while
current release/status guides can evolve after this review.
The [readiness record](record.json), [five-case reconciliation](reconciliation.json)
and [source checks](source-checks.json) define the offered boundary.

## Release Criteria

| 0.8 release-plan criterion | Evidence and disposition |
| --- | --- |
| Representative examples without overfitting | Eight maintained team shapes and 109 manifests cover small, solo, conventional software, startup, enterprise, product, open-source and research work. They are declarations, not executable teams. No duplicate example project was created for coverage counts. |
| Validators compare a common fixture set | Both subjects retain all 447 cases / 11 profiles. The shared operation scope is 141 cases; acceptance/rejection agrees in all 141, with 136 exact matches and five retained diagnostic/layer differences. Independent native Python uses no reference/JavaScript backend. |
| Runtime experiments report limitations in shared terms | Four runtime capability cases remain unsupported and not executed. No live integration, workflow, provider call, credential binding or executable extension was attempted. The source host's synthetic fixture is a separate experiment, not cross-implementation runtime proof. |
| Migration notes for known draft-era changes | Fifteen schema fixtures cover five migration groups. Both implementations agree on structural results. The opaque credential counterexample, ambiguous approval targets and policy intent remain explicit human decisions. No automatic rewrite or universal backward-compatibility claim is made. |

The [actual comparison](../../docs/0.8/interoperability-comparison.md) is retained
with its original failures. All five [dispositions](../../docs/0.8/interoperability-resolution.md)
identify either specification ambiguity in locator/eligibility wording or
explicitly unsupported cross-interface/envelope equivalence. No implementation
defect is established under those declared contracts. The owning documentation
is clarified; no code, lock, expected result, diagnostic multiplicity or raw
observation is altered to obtain a pass. Exact diagnostic parity stays false.

## Version Decision

The [final NF-121 decision](../../docs/0.8/version-decision.md) selects
**manifest 0.1 / Draft**. The 0.8 review changes no authored model, schema
acceptance or authority semantics. A new 0.2 dialect would need an explicit
language delta and coordinated support; current tools reject it. Draft remains
justified by partial shared coverage and unqualified semantic/runtime surfaces.

The foundation-accepted/current-rejected opaque credential value stays recorded.
Users must pin the exact schema/validator tag or commit, rather than treating
all 0.1 snapshots as identical. Package `0.5.0-alpha.1`, public output
`0.5-preview.1`, Python experimental output `0.4-draft`, API/profile/registry/claim
and source-host versions keep their existing domains. No version is bumped.

## Artifact And Security Evidence

The November 29 selected-source CI package artifact was downloaded and checked
against its API ZIP SHA-256. Its actual tarballs and schema indexes match
provenance and checksums; 54 offline package checks and 30 installed security
boundary checks passed. These are auxiliary CI candidates, **not new published
0.8 packages**. Public 0.5 release archives retain their own existing identities.

The dated npm security report covers delivered library/CLI, maintenance,
validation-build and npm-tool graphs. Its outcome is
`qualified-with-bounded-tooling-risks`, with zero unresolved inputs. Delivered
and validation-build graphs have zero advisory matches; four root maintenance
and 19 npm-tool advisory instances retain their existing bounded dispositions.
Four npm-tool components also lack separate license texts in the selected
inventory; the original metadata and gap records remain explicit. This review
does not offer that toolchain for redistribution.
The report and policy digests are in the index; this is not vulnerability-free
certification or a future advisory guarantee.

The separate current PyPI query covers the nine actually installed Python
comparison dependencies and preserves exact queries, responses, versions and
lock hash. It does not cover interpreter/CPE or embedded native Cargo advisories.
No Python interpreter or native wheel is offered in this source release. Earlier
native qualification reports keep their own dates and cannot fill that gap.
Refresh affected advisory and artifact inputs again at the publication cut.

## Distribution, Ownership And Limits

The offered distribution is MIT-licensed repository source, corpus, reports,
documentation and maintenance scripts. No executable installer, new package,
schema-bundle artifact, signing certificate, hosted service or production runtime
is offered. Developer ID/notarization and Authenticode installer qualification
are outside this format. SHA-256/Git identity provide traceability, not publisher
signature or operating-system sandbox assurance.

The existing single-maintainer process applies with specification/compatibility
and dependency/distribution lenses. Alexander Agafonov retains the established
best-effort maintenance/security roles. No independent person, signature,
fixed SLA, backup/on-call or new support window is invented. Report feedback
with exact source/archive identity, environment and synthetic reproduction;
security reports use [SECURITY](../../SECURITY.md).

NF-120's 306 cases outside common support stay outside it. Python-only fragment
results do not give the public library full semantics. Claim-format/extension
metadata support and general runtime interoperability remain unqualified. This
review asserts no NF-CLI, NF-SEMANTIC, NF-EXTENSION or NF-RUNTIME conformance.

## Publication Boundary

The previous v0.7.0 milestone is published. This review prepares the next source
milestone with explicit notes; it does not merge the task PR, promote develop
to main, create a tag or publish a release. The [publication procedure](publication.md)
requires a separately authorized exact cut, successful current CI, source/input
comparison, and then public ZIP/TAR.GZ download, byte/hash and applicable offline
verification on Linux AMD64, macOS ARM64 and Windows AMD64. Public download
verification is pending publication; it is not a completed pre-publication gate.
A CI source-archive rehearsal verifies the procedure before publication. Its
Git object metadata is provisioned separately; all executable source and
manifest files still come from the extracted archive. That rehearsal is not
a public download or three-platform publication-verification result.
