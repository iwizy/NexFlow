# NF-125 Stable Core Technical Review Preparation

Prepared 2026-12-02 against source baseline
`6acb5096a3fa8780a9adeb76c0ca3a22005379f7`.
Proposal: [Draft RFC-0027](../RFC-0027-stable-core-contracts.md).
Outcome: **proposal prepared; maintainer decisions pending**.
NF-125's accepted-contract objective is **not complete**.

## Authority And Evidence Boundary

The direct task instruction permits preparation and ordinary PR/CI delivery.
It requires an explicit language/schema/migration decision and does not permit
inferring another person's consent. RFC-0024's single-maintainer mode applies;
Alexander Agafonov is the existing bounded owner, not an invented second reviewer.
These are source-based technical review lenses, not a claimed personal human
sign-off, independent audit, signed decision or runtime-architecture acceptance.

Prerequisite v0.9.0 is actually published from
`c7e9e06c062450ac02faea63423bb35e5c64490c`; its public receipt SHA-256 is
`51438c7d04be606250d1a2bab77c4acdf6a20c0a54684088bc9b50e596c56146`.
Its [publication result](../../release/0.9/publication-result.md) records real
ZIP/TAR.GZ/native checks. Branch tip 6acb509 includes later current-status docs;
it is not substituted for the immutable release source or public archives.

The [machine-readable baseline](../../docs/1.0/core-shape-baseline.json) pins
18 schemas (17 kinds), 134 required/closed-object sites, 86 semantic reference
rows with source line/section, ten existing deprecations and 54 owning sources.
The rows preserve their source expressions, not a newly invented executable
field-selector grammar. Full pinned schemas retain conditionals/local references;
the catalog does not replace them or constitute a 1.0 schema artifact.

## Architecture And Compatibility Lens

- S1 defines existing root/nested shape constraints, minimal slots, optional
  modules, local discovery and inert unknown data. Missing/unsupported required
  dependencies prevent a complete claim; no eager loading or empty fallback.
- S2 preserves current identity modes, explicit bridges, field-specific exact
  lookup and unique unscoped active selection. Replacement/reference/lifecycle
  requirements make current Partial/Gap obligations determinate without
  relabeling their implementation coverage. Prompt appliesTo is explicitly an
  excluded semantic contract, not guessed or erased during migration.
- S3 proposes a local DAG interpretation and exact provenance/handoff meaning.
  Cycle checks and actual execution/acceptance remain distinct. A static edge
  never certifies terminal state or schedules cross-workflow work.
- S4/S5 separate requested declarations from authenticated authority, data,
  provider, event/extension operation and runtime state. Reusing an identifier,
  approval, remote event or success in another scope creates no grant.
- S6 keeps manifest/schema, claim, package/API/output/profile and runtime axes
  independent. All ten deprecated forms and singular workflow hints remain;
  no removal deadline or automatic converter is introduced.

The proposal includes the complete declaration vocabulary with explicit scope;
it does not require every implementation to support every optional module.
A smaller profile needs complete supported dependency closure and truthful
claims. Accepted slices would not accept all future behavior in their parent
Draft RFCs, stabilize current package/diagnostic ABIs, or establish full runtime
conformance. Current kinds and owning RFC stages remain unchanged.

### Language/Schema/Migration Recommendation

Recommend authored **1.0** only with an explicit decision, an immutable
`https://nexflow.dev/schemas/spec/1.0/` namespace, coordinated dispatch/reference
closure and exact source/target qualification. The reason is the selected
semantic/support boundary, not the repository number. Preserve 0.1 snapshots,
readers and original raw evidence; do not mutate old schema IDs/bytes.

Snapshot-bound stable 0.1 is an alternative, but cannot promise that all old 0.1
snapshots agree. A simple specVersion edit is not evidence of equivalent intent.
Unknown credential or prompt-target intent needs author review. New schemas,
reader support, before/after/unsupported fixtures and rollback pairs remain
**not implemented/not-tested for 1.0** until that separate decision is made.

## Security And Authority Lens

- Deny precedence, all applicable gates, restrictive domain intersection and
  revalidation are proposed normative duties. No policy evaluator is implemented
  or independently qualified by this text.
- Authored humans/authorities are not authenticated principals. Legacy scalar
  gate target text is non-binding data; an authority claim needs explicit target
  scope. Invalid/missing/unknown authority, revocation and override stay blocked.
- Credentials remain external and mediated; network is deny-default. Model,
  prompt, retrieved content, provider preference and extension presence cannot
  supply a grant. No actual network/credential/production experiment is required.
- Data classification, deny lists, retention/reuse and event redaction retain
  their own boundaries. Declared audit events do not prove emission or durability;
  unknown completion does not permit blind replay or automatic resume.
- Provider/runtime neutrality is mandatory for core meaning, with profile,
  loader, registry, wire protocol, transport, storage and live adapter support
  excluded from a declaration-only claim.

No new runtime, OS sandbox, cryptographic trust, signing account, support SLA,
backup responder, incident response window or production authority is proposed.
Previously acknowledged ownership and accepted RFC-0026 P1-P6 remain bounded.

## Actual Checks And Unchanged Evidence

- **54/54 existing checks passed** using Node 26.13.1 / npm 11.20.0: the
  schema-validation and repository CLI workflow commands, historical repair
  checks, retained migration fixture verification, frozen 447-case corpus and
  historical 0.8/0.9 readiness. This is local source/compatibility evidence,
  not native target or 1.0 implementation qualification.
- Cross-audited all **72 source pins**, 18 schemas, 134 required/closed-object
  sites, 86 field rows and ten deprecations against immutable baseline Git blobs.
  All 134 catalog locations also resolve back to the same required/closed
  constraints in their pinned schema; root uses the correct empty JSON Pointer.
  Current schema/implementation/locks/corpus/oracle remain byte-exact. The current
  conformance status paragraph advances; its preceding normative text is exact.
- Retained semantic coverage is **67 Checked / 6 Partial / 13 Gap** reference
  rows plus the separately excluded/deferred prompt-target contract. Those
  counts describe the existing inventory, not new stable semantic coverage.
- Downloaded the actual v0.9.0 PUBLICATION.json and verified its SHA-256,
  exact source cut and three native archive results. Unchanged published proof
  is reused; no archive was relabeled as a future 1.0 candidate.
- One local orchestration invocation initially passed shell quote characters
  literally to the existing evaluation runner. The exact quoted workflow argv
  was rerun correctly and passed; the first log is retained locally. It was an
  invocation error, not a product test failure or a hidden expected-output change.
- Proposal SHA-256: `706826cf06c44eeba8b15f2f0eaa0a07c50ac10150026c7cdcb35fb7f884a868`.
- Baseline catalog SHA-256: `54ed8863c586e4194006a5849fd8bd56d1a5a922fc6a0ec3e68d119b9746ad7d`.

Exact published PR head and subsequent CI receipts are recorded in the PR and
canonical task card; this source-bound review does not forge its own commit hash.


These runs examine current 0.1 compatibility and proposal/source consistency.
They do **not** execute the new proposed DAG, complete lineage, policy intersection,
1.0 dispatcher or migration semantics. Tests for those requirements remain
not-tested; their acceptance/qualification cannot be replaced by word matching,
coverage percentages, schema validity or CI. The frozen corpus/oracle, all five
interoperability differences and 306 outside-common cases are unchanged.

The historical 0.9 verifier continues checking all original reviewed Git bytes
at the published cut; only the current RFC index and lifecycle catalog are added
to its explicit forward-document allowance. The current registry checker still
requires source/index stages to agree; accepting no new RFC remains enforced.

Root README/status, SECURITY, CONTRIBUTING, roadmap, compatibility, release plan
and affected guides were reviewed. Current source stays v0.9.0; no package or
manifest version is changed. The conformance page's stale current-status list
is corrected to acknowledge the already published bounded CLI/library and
limited semantic tooling; its normative requirements remain unchanged.

## Decisions And Next Step

| Decision | Concrete option | Actual status |
| --- | --- | --- |
| Normative scope | S1-S6 and C01-C18 dispositions in RFC-0027; 17 declaration kinds, explicit prompt-target exclusion, no runtime/tool ABI stability claim. | Pending explicit maintainer acceptance of the published proposal revision. |
| Language/schema/migration | Recommend 1.0, immutable version-qualified IDs, exact original 0.1 preservation, qualified migration/rollback and no automatic intent conversion. | Pending a separate explicit choice; no current version/shape changes. |
| Owning synchronization | After adoption, update the accepted owning slices, actual projected schemas/tool support and migration evidence. | Not done for unaccepted 1.0; remains part of NF-125 completion. |
| Qualification and release | NF-126 adoption/conformance, then NF-127 final stable review and separate publication authority. | Not started or implied by this proposal. |

A maintainer may accept the rule slices separately from the language option or
request changes. Record the exact RFC/catalog/review revision and accepted scope;
never treat merge/CI as that decision. Keep NF-125 pending while its accepted
contract objective remains unfulfilled. PR merge and any 1.0 release are separate.
