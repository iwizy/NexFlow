# Proposed v1.0.0 — Stable Core Specification

Prepared notes; this release has **not** been published. Technical source
readiness is ready-with-notes, conditional on exact-head CI, review and separate
publication authority. See [the revision-bound review](review.md).

## Accepted And Implemented

- Adopted RFC-0027 S1-S6/C01-C18 defines 17 declaration kinds, assembly/unknown
  behavior, exact identities/references/graphs, conditional safety/approval
  duties, provider/runtime neutrality and scoped conformance vocabulary.
- Authored `specVersion: "1.0"` has 18 fixed local version-qualified schemas.
  The source reader dispatches 0.1/1.0 explicitly. Legacy 0.1 schemas, original
  files, ten deprecated forms and singular workflow hints are retained.
- Source validate/inspect are bounded and schema-only. Separate JavaScript and
  native Python semantic libraries qualify the declared static scope: 290
  schema cases, 11 original semantic witnesses and 246 additional controls.
- Minimal Project + AgentSet identity migration preserves originals and exact
  tuple-bound rollback. Unsupported policy/authority/profile intent stops for
  author review; restoring bytes grants no permission or external-effect undo.
- Shared authority DAG evaluation is memoized while service branches and cycles
  remain rejected. The isolated build npm repair remains separately qualified.
- Already accepted P1-P6 governs compatible changes, one maintained stable line,
  deprecation, migration and explicit security corrections. Breaking the included
  stable contract requires its own owning decision and a new major.

## Version And Evidence Limits

Repository, authored language, schema artifact, package/API, diagnostics,
profiles and claim/readiness formats are independent. Legacy 0.1 remains Draft.
Published CLI/library 0.5.0-alpha.1 still supports 0.1, not 1.0. No new public
package, stable CLI/API/diagnostic ABI or hosted schema endpoint is included.

Keep the 50 diagnostic-shape and two parser differences; the old 447-case
comparison retains five differences and 306 outside-common cases. Prompt target
semantics, unadopted approval-status grammar, general migration, enforcing
production runtime, live provider/integrations and executable extensions remain
unsupported or outside this claim. No independent audit, external adoption,
trusted signing/notarization or native/CPE vulnerability guarantee is supplied.

Security evidence is dated and preserves bounded maintenance/build-tool risks.
Single-maintainer support is best effort, with no SLA or invented responders.
Unsigned source archives must be identified by the exact published tag/commit,
SHA-256 and source inventory. Pre-publication local archives are not verified
public downloads. [Publication](publication.md) and subsequent verification
require separate instructions.
