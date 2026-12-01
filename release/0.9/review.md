# 0.9 Stabilization Candidate Review

NF-124, 2026-12-01. **Technical source readiness: ready-with-notes** after
explicit support-policy adoption and affected qualification. Final-head CI and
separate merge/publication authority remain required. Source input: `d554726af2e2877521473382a52021bb1c0f617c`, after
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
| schemas, docs, examples, RFCs, and changelog are synchronized | Passed: schema/example/implementation contracts unchanged; owning version/support documents, RFC/feature registries and changelog record explicit policy adoption while preserving current Draft limits. |
| security and human-approval expectations are reviewed | Passed in the named source/static and exact evaluation-artifact scope, with dated dependency limits, existing owner and no fictional independent assurance. |
| version support and compatibility policy are ready for stable release | Passed for the adopted policy: RFC-0026 P1-P6 accepted from exact proposal 42fab29 on 2026-12-01; owning support/version documents synchronized and affected checks verify that decision and unchanged rules. Actual 1.0 contract selection remains separate. |

No mandatory criterion is moved to optional notes. The machine-readable
[record](record.json) is `ready-with-notes`: the prior policy blocker is resolved
by actual authority, synchronized documents and affected qualification. The
verifier binds the original proposal, exact adopted P1-P6 text and decision;
restoring a blocked mandatory check still rejects a readiness claim. CI success
and policy acceptance do not grant publication or certify stable core semantics.
The original blocked preparation remains immutable at proposal revision 42fab29.

## Adopted Policy And Exact Maintainer Decision

[RFC-0026](../../rfcs/RFC-0026-stable-version-support-and-compatibility.md)
adopts P1-P6: explicit contract/scope identity, independent version domains,
latest-corrective-patch support on one maintained stable line, no invented SLA,
announced deprecation/removal conditions, fail-closed migration/rollback and
explicit security correction/withdrawal treatment. Existing 0.1 forms remain.

Alexander Agafonov explicitly accepted the linked proposal unchanged on
2026-12-01. The [decision](../../rfcs/reviews/2026-12-01-stable-support-policy-adoption.md)
pins proposal `42fab29fb5ff14ab9d8f961481fa46a1e38f2a00`, its full SHA-256
and exact P1-P6 bytes. Versioning, compatibility, governance and the support
matrix are synchronized. The baseline versioning document advances under this
specific adoption with an exact forward review pin; all other source/schema/
implementation/lock inputs remain exact. Historical architecture and 0.7/0.8 verifiers preserve
their original versioning bytes rather than attributing the new policy to old
reviews. The first adoption CI at `5b489d6` retained a failure in the
[historical Draft-bundle check](https://github.com/iwizy/NexFlow/actions/runs/46619082792):
it compared current versioning text with the old frozen narrative. Its index
still derives and verifies exact archived bytes; only that current narrative
comparison now follows the existing forward-document rule. Candidate inputs,
all eleven old blocked gates and old bundle bytes remain unchanged. The
[reference CLI guard](https://github.com/iwizy/NexFlow/actions/runs/46619967266)
also exposed that review-only edit under its broad frozen `scripts/lib` tree;
it now permits only the exact pinned review-verifier hash, while all other
CLI/schema/candidate backend files stay frozen. Current 0.9 checks qualify the adopted text separately. No other Draft
RFC or optional experiment is accepted by this decision.

## Ownership And Transition To 1.0

Use the adopted single-maintainer policy revision
`2cd3b442d4549f0e5c1cd4c4363f9449796010df` and the existing
[ownership record](../../rfcs/reviews/2026-10-11-single-maintainer-ownership.md).
Alexander Agafonov owns validation/CLI, security/dependencies and release/CI
within those acknowledged best-effort limits. Future runtime ownership remains
design-only; signing/distribution coordination supplies no key or certificate.
This technical assessment is not a personal release signature or independent
human review. The separate actual policy acceptance is recorded above; it
creates no new responder, support-hours or publication promise.

[Evidence](evidence.json) enumerates all C01-C18 blockers with their owning
inventory titles. Before 1.0, select included scope/dialect/schema identity and
claim vocabulary; settle meanings of included actor/definition/reference/graph/
policy/provider/event/extension contracts; separately qualify any stable
diagnostic/API/CLI promise. Excluded experiments need no automatic implementation.
The resolved 0.9 policy criterion and these future 1.0 conditions remain distinct.

## Release Actions Still Required

1. Verify the recorded RFC-0026 adoption, unchanged P1-P6 text, synchronized
   policy/support documents and affected final-head CI receipts. Amendments
   require a new explicit decision; the existing adoption is not re-requested.
2. Reassess the exact final candidate and dated advisory inputs; merge reviewed
   preparation through develop, then promote develop to main with green CI.
3. Obtain separate tag/publication authority. Use the reviewed source-only notes,
   exact approved main revision and [publication procedure](publication.md).
4. Download real public archives, verify checksums and all Git blobs, run native
   offline checks on all three targets and record actual results. Failed or
   missing observations prevent a fully verified publication claim.
