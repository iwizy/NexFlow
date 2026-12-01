# 0.9 Stabilization Candidate Review

NF-124, 2026-12-01. **Prepared; release blocked pending support-policy
adoption.** Source input: `d554726af2e2877521473382a52021bb1c0f617c`, after
NF-123 PR #167 and promotion PR #168. Review/CI producer revisions are recorded
separately; this input commit is not substituted for their exact heads.

The proposed product is a **repository source milestone**, `v0.9.0`, manifest
**0.1 / Draft**. It is not a new CLI/library distribution, stable specification,
production runtime or independent schema artifact. The last published source
milestone remains v0.8.0. No tag or publication is authorized by this review.

## Architecture, Compatibility And Version Lens

NF-122 provides 36 inventory records: ten existing deprecations, 18 pending core
decisions and eight optional experimental/out-of-core groups. NF-123 qualifies
existing authoring routes without accepting those proposed replacements.
Schemas, maintained examples, implementation/locks and the frozen oracle remain.
The [version decision](../../docs/0.9/version-decision.md) retains 0.1 Draft for
the unchanged language, rather than following the repository number or age.

The 24 migration observations include eleven valid and thirteen expected
rejections. Six file restorations preserve bytes; five restored inputs validate
and the opaque credential input remains rejected. Its actual historical schema
acceptance remains a counterexample to universal 0.1 compatibility. NF-124
corrects that route's inventory citation to C09 (credential/network policy);
test values, expected results and the frozen 15-case migration oracle do not
change. The affected migration verifier is rerun on the new fixture bytes.

The [existing qualification](../../docs/0.9/stabilization-qualification.md)
retains five interoperability differences, 306 outside-common cases and missing
full semantics/runtime/state migration. These are not new release successes.
Diagnostic, CLI, package/API, profile and claim contracts stay independent.

## Security, Approval And Distribution Lens

Retain human authority, deny/approval composition, external credentials,
fail-closed discovery and non-executable extensions. Schema validity, a typed
target or restored file grants no authority. No provider, network, secret,
signing, live integration or runtime operation is introduced.

The retained exact NF-123 evaluation archives have 54 package/offline-install
checks, 30 installed-security checks, five dated dependency graphs and zero
unresolved advisory inputs. Build-only glob 13.0.6 remains affected; its scoped
applicability review is not a repair or general npm safety claim. The actual
archive digests and evidence subjects are pinned in [evidence.json](evidence.json).
Fresh final-head package/security CI remains required, using the existing
collector and policy; unavailable/changed inputs cannot count as passed.

The proposed source archive rehearsal runs on existing native Linux AMD64,
macOS ARM64 and Windows AMD64 CI. It compares all extracted Git blobs before
and after checks, provisions tools/Git metadata separately and exercises
schema/corpus/migration/review and validation-only CLI operations. Those are
pre-publication local archives, not public-download verification, installer
lifecycle, signatures or OS containment. Runtime effects and native package
upgrade/downgrade are not claimed. Public ZIP/TAR.GZ must be downloaded and
verified on those targets only after separately authorized publication.

The first native rehearsal on `70e3ae763415ecf2a016059155c10d2da78f2009`
passed Linux/macOS but rejected Windows archive bytes before execution in
[run 46613585625](https://github.com/iwizy/NexFlow/actions/runs/46613585625).
Windows Git's CRLF conversion changed a source blob; the original observation
is retained. Archive creation now explicitly disables that conversion rather
than normalizing the comparison or replacing extracted files. All Git-blob
checks remain byte-exact and all three native targets are rerun on the repair.

## Release-Plan Criteria

| Criterion | Outcome and evidence |
| --- | --- |
| remaining breaking changes are listed | Passed for inventory: D01-D10, C01-C18, E01-E08 with owners/consumers/change gates. Listing does not accept a replacement. |
| deprecations have migration notes | Passed for retained routes: owning guides, 24 observations, six file restorations and explicit ambiguity/unsupported results. No field removal date is invented. |
| schemas, docs, examples, RFCs, and changelog are synchronized | Passed for this preparation: schema/example/implementation contracts unchanged; current docs and Draft RFC registry identify proposed versus accepted rules. |
| security and human-approval expectations are reviewed | Passed in the named source/static and exact evaluation-artifact scope, with dated dependency limits, existing owner and no fictional independent assurance. |
| version support and compatibility policy are ready for stable release | **Blocked. RFC-0026 is Draft and has no explicit revision-bound adoption.** A proposal and green CI are not this decision. |

No mandatory criterion is moved to optional notes. The machine-readable
[record](record.json) is `blocked`, with blocked governance/compatibility checks.
The verifier rejects promoting it to `ready` or `ready-with-notes` while the
policy blocker remains. CI success means the preparation/evidence is consistent,
not that the release is approved.

## Concrete Policy Proposal For Maintainer Decision

[RFC-0026](../../rfcs/RFC-0026-stable-version-support-and-compatibility.md)
proposes P1-P6: explicit contract/scope identity, independent version domains,
latest-corrective-patch support on one maintained stable line, no invented SLA,
announced deprecation/removal conditions, fail-closed migration/rollback and
explicit security correction/withdrawal treatment. Existing 0.1 forms remain.

To unblock the 0.9 policy criterion, the maintainer must accept or amend that
exact proposal in a written decision, synchronize the owning policy/support
surfaces and rerun affected checks. Rejecting the proposal leaves the blocker
open; it does not authorize weakening the release-plan criterion. This does not
require accepting all other Draft RFCs or implementing optional experiments.

## Ownership And Transition To 1.0

Use the adopted single-maintainer policy revision
`2cd3b442d4549f0e5c1cd4c4363f9449796010df` and the existing
[ownership record](../../rfcs/reviews/2026-10-11-single-maintainer-ownership.md).
Alexander Agafonov owns validation/CLI, security/dependencies and release/CI
within those acknowledged best-effort limits. Future runtime ownership remains
design-only; signing/distribution coordination supplies no key or certificate.
This technical assessment is not a signature, personal approval or independent
human review, and creates no responder or support-hours promise.

[Evidence](evidence.json) enumerates all C01-C18 blockers with their owning
inventory titles. Before 1.0, select included scope/dialect/schema identity and
claim vocabulary; settle meanings of included actor/definition/reference/graph/
policy/provider/event/extension contracts; separately qualify any stable
diagnostic/API/CLI promise. Excluded experiments need no automatic implementation.
The current 0.9 blocker and these future 1.0 conditions remain distinct.

## Release Actions Still Required

1. Review and explicitly resolve RFC-0026 adoption; retain the exact proposal,
   decision, policy/support synchronization and affected CI receipts.
2. Reassess the exact final candidate and dated advisory inputs; merge reviewed
   preparation through develop, then promote develop to main with green CI.
3. Obtain separate tag/publication authority. Use the reviewed source-only notes,
   exact approved main revision and [publication procedure](publication.md).
4. Download real public archives, verify checksums and all Git blobs, run native
   offline checks on all three targets and record actual results. Failed or
   missing observations prevent a fully verified publication claim.
