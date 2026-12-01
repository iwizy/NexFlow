# RFC-0026: Stable Version Support And Compatibility

## Status

Accepted

Alexander Agafonov directly accepted P1-P6 on 2026-12-01 from exact proposal
`42fab29fb5ff14ab9d8f961481fa46a1e38f2a00`, SHA-256 `f88f352ef4f08b4adf627d240b74004987533a4b70d9994636f6ec7768a9564a`.
The [adoption record](reviews/2026-12-01-stable-support-policy-adoption.md)
binds the original proposal and unchanged rule text. Current manifest 0.1
remains Draft; this adopts the support/change policy, not a stable core,
implementation expansion, signing authority or release publication.

## Summary

Adopt a support and change policy for an explicitly selected future stable
core, while preserving the ten existing compatibility forms and all recorded
draft limitations. Keep source releases, manifest language, schema artifacts,
implementation/API, output, profile and claim versions independent.

The proposal selects policy rules, not the contents of the future stable core.
The [C01-C18 inventory](../docs/0.9/breaking-change-inventory.md) still owns
those choices. No production runtime, stable CLI, installer, signing service,
hosted registry or optional E01-E08 implementation becomes required by 1.0.

## Motivation And Evidence

The [NF-123 qualification](../docs/0.9/stabilization-qualification.md) has
24 structural observations and six byte restorations, but deliberately does
not claim arbitrary policy equivalence or stable-release policy readiness.
The foundation-accepted/current-rejected credential input demonstrates that
`specVersion: "0.1"` alone cannot identify historical schema acceptance.
Five interoperability differences and 306 cases outside common support remain.
Relabeling the manifests cannot resolve those facts.

The existing [versioning](../docs/versioning.md),
[compatibility](../docs/compatibility.md),
[migration](../docs/migration-guide.md) and
[governance](../docs/governance.md) rules provide the basis. This RFC makes the
proposed stable support boundary and removal conditions concrete; it does not
silently replace those rules before adoption.

## Adopted Rules

### P1: Name Every Supported Contract

A stable claim must identify the included kinds, fields, profiles, semantics
and exclusions, exact language/schema/validator pair, public interface version
and immutable evidence. An unlisted or experimental surface is not made stable
by a source release, age, successful CI or availability in a schema.

Current 0.1 snapshots remain Draft and selected by exact tag/commit. Published
alpha packages remain their own subject. This proposal introduces no accepted
0.2 or 1.0 input, new schema ID, stable diagnostic or claim-format revision.

### P2: Keep Version Domains Independent

Within an adopted stable manifest major version, a supported input retains its
documented meaning and authority. A minor addition must be optional and preserve
existing acceptance, identity/reference resolution, defaults and policy meaning.
A patch must preserve that boundary while correcting compatible defects or
clarifying documentation. The versioning decision must state the actual delta.

A legitimate supported input becoming invalid, required-field or namespace
changes, altered grant/deny/approval composition, weakened redaction or changed
stable diagnostic/API meaning is a breaking change in its owning domain. It
requires an explicit owning decision and a new major/versioned contract as
applicable; a repository milestone does not perform that migration.

Schema artifacts and package/API/output/profile/claim formats retain their own
versions and compatibility maps. A stable specification can retain experimental
tools if that limit is explicit. C01/C17/C18 must settle the future dialect,
schema identity and scope before a stable publication; this RFC does not invent
them or implementation support.

### P3: Bound Maintenance To A Feasible Supported Line

For a future stable implementation or schema distribution, active correction
support covers the latest published corrective patch in the latest stable minor
of the currently maintained major, identified explicitly in the support matrix.
Older patches/minors are immutable compatibility and migration evidence, not
promised backport branches. A compatible new minor must preserve older supported
inputs within that major; asking consumers to update the tool does not authorize
changing their manifest's meaning.

The first stable publication must name its initial maintained line. A later
major needs a separate support/transition decision and public retirement notice
for the previous line before it is treated as retired. There is no implicit
promise to maintain multiple major lines, retroactive EOL date or silent removal
of a previously listed support claim. Current Draft/alpha support remains the
existing best-effort policy, not this future stable-line promise.

The maintainer owns correction and private security triage at available
maintenance sessions. No SLA, fixed hours, response/fix deadline, backup responder
or commercial operations commitment is introduced. If a promised line cannot be
maintained safely, the maintainer must publish the limitation/withdrawal and a
migration path rather than silently retain an unsupported claim.

### P4: Deprecate Before Removing

A deprecation must name the owning decision, affected consumers and version
tuple, preferred form, coexistence/precedence rule, expected diagnostics,
announced removal boundary, migration and restoration evidence. Its removal
must be a breaking change in the owning stable contract; a minor/patch or a new
repository number is insufficient.

Preserve the existing governance floor: at least one subsequent compatible
minor specification cycle must keep the documented form available before its
announced removal, unless an explicitly reviewed unsafe ambiguity requires
immediate containment. For example, deprecation in stable 1.1 remains supported
in 1.2; removal can be considered for 2.0 after its own decision and migration
qualification. This example schedules no current field's removal.

The ten 0.1 deprecated fields have no removal version here. Retention in a future
stable profile is an available decision. Draft transitions still need their
G0 ownership, compatibility and safety review; they are not silently retired
when a first 1.0 or a 0.9 source milestone appears.

### P5: Fail Safely During Migration And Downgrade

Preserve original bytes/hashes and exact schema/tool/profile revisions. Review
identity, target kind/scope and policy intent before the smallest explicit
rewrite. Unknown or ambiguous intent stops for human review; no guessed target,
grant union, definition activation or permissive credential default is allowed.

Rollback restores files and their compatible tool/schema pair, revalidates the
restored state and removes target-only dependencies. It cannot itself undo
remote effects, published artifacts, audit/state changes or a revoked grant.
Reproducing historical structural acceptance must not reactivate unsafe authority.
Unsupported state/package/runtime downgrade stays unsupported until separately
qualified on actual artifacts and native targets.

### P6: Handle Security Corrections Explicitly

Maintain private reporting, dated dependency/applicability evidence, exact
artifact provenance and existing human approval/deny boundaries. Affected code
is not called repaired because its exposure is bounded. Changed tool/input/
caller/target conditions invalidate a scoped applicability assessment.

Urgent containment may withdraw affected artifacts or reject behavior already
forbidden by the stable safety contract. If a correction changes legitimate
accepted input or promised semantics, record that incompatibility, decision,
version/support treatment, migration and rollback limits. Do not silently call
such a narrowing compatible because it addresses security. A safety exception
does not authorize reviving a credential, bypassing approval or weakening deny.

## Ownership And Adoption

Alexander Agafonov is the existing single maintainer under the
[adopted ownership record](reviews/2026-10-11-single-maintainer-ownership.md).
The existing validation/CLI, dependencies/security and release/CI roles remain
bounded as recorded. Signing/distribution coordination supplies no certificate
or notarization authority. No second reviewer, consent or operational responder
is invented here.

Adoption requires a written decision on an exact proposal commit, stating the
accepted P1-P6 text, review mode/conflict, support limits and effective boundary.
Then synchronize owning policy/support documents and the 0.9 review record;
rerun affected checks. Acceptance of this policy does not accept every Draft
RFC, stabilize current diagnostics or settle C01-C18. Each included 1.0 contract
still requires its own disposition and evidence before that release.

## Compatibility, Safety And Alternatives

Before adoption, this is a proposal only. No schema, authored instance,
diagnostic, code, lock, profile, package or input-version behavior changes.
After adoption, future stable promises become more explicit; existing 0.1
forms and published artifact bytes remain unchanged. No automatic rewriting,
network/provider/runtime effect or new credential authority is introduced.

Alternatives considered: retaining an unspecified future support window;
promising indefinite backports or fixed response times; or removing deprecated
forms at 1.0 automatically. The proposed explicit single-line support and
announced migration conditions are reviewable within the existing maintainer
capacity. The alternatives do not justify pretending current core semantics
are already stable.

## Open Decisions

- C01-C18 dispositions for the contracts actually included in 1.0.
- Exact future maintained line, schema artifact identity and stable claim
  boundary at the first stable publication; no invented current 1.0 support.

The adoption decision is recorded above. Owning policy/support synchronization
and affected qualification resolve the 0.9 policy criterion. The remaining
items stay mandatory before claiming the corresponding 1.0 scope; they are not
optional notes or automatic implementation tasks for every experiment.
