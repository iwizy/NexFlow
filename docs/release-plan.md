# Release Plan

Current source release: [**`v1.0.0`**](https://github.com/iwizy/NexFlow/releases/tag/v1.0.0).

NexFlow is specification-first. Releases describe specification maturity, validation coverage, examples, governance, and future implementation boundaries. They do not imply that a runtime engine exists.

This plan is public guidance for contributors and implementers. It is not a private work schedule, release calendar, or promise of delivery dates.

The [RFC-0025 decision](../evaluation/architecture/revised/decision.json) accepts
TypeScript/layout B for unsigned validation/developer architecture and future
host interface design. [The accepted RFC](../rfcs/RFC-0025-reference-implementation-architecture.md)
authorizes no product release, package, tag, version change or runtime implementation.
The completed NF-103 review and [v0.4.0 publication receipt](../release/0.4-publication.md)
cover the released source/decision/evidence milestone. The separate
[0.5 CLI implementation profile](0.5-cli-contract.md) led to the published
[v0.5.0-alpha.1](https://github.com/iwizy/NexFlow/releases/tag/v0.5.0-alpha.1)
CLI/library preview. The 0.6, 0.7, 0.8 and 0.9 source milestones have their own release
reviews and public-download verification. Project signing/notarization remains
unperformed; architecture or scope adoption alone is not a release decision.

## Release Principles

- The specification remains the current product; architecture acceptance alone does not ship a reference CLI or runtime.
- Runtime behavior must not appear before the corresponding specification text, schema expectations, and compatibility notes exist.
- Releases should improve interoperability, auditability, and safety rather than add implementation surface prematurely.
- Draft releases may change names, fields, and semantics when that improves the model.
- Breaking changes require migration notes and an RFC when they materially affect manifests, schemas, runtime expectations, or conformance claims.
- Provider neutrality and runtime neutrality must remain intact across every release.

## Version Line

NexFlow uses `0.x` releases while the specification is still stabilizing. The `1.0` release should mean that the core manifest model is stable enough for independent validators, CLIs, and runtimes to implement without guessing.

| Version | Theme | Expected Outcome |
| --- | --- | --- |
| `0.1` | Draft specification foundation | Core vocabulary, draft manifests, schemas, examples, governance, and validation workflow are understandable and reviewable. |
| `0.2` | Validation and conformance | Validators can check manifests consistently, report useful diagnostics, and describe support levels. |
| `0.3` | Semantic consistency | Cross-manifest references, approval gates, memory, events, provider selection, and agent assembly semantics are clearer and testable. |
| `0.4` | Runtime decision readiness | Runtime language, packaging, security boundary, extension loading, and CLI scope decisions are ready for implementation planning. |
| `0.5` | Reference tooling preview | A validation-focused reference CLI can inspect manifests without orchestrating real work. |
| `0.6` | Runtime prototype boundary | A prototype runtime boundary can be explored while preserving provider neutrality and explicit human approval rules. |
| `0.7` | Integration and extension hardening | Extension namespaces, integration metadata, registry expectations, and unsupported-extension behavior are ready for early implementers. |
| `0.8` | Interoperability review | Multiple example teams, validators, and implementation experiments can compare behavior against shared conformance language. |
| `0.9` | Stabilization candidate | Remaining breaking changes are identified, migration guidance is written, and `1.0` compatibility expectations are explicit. |
| `1.0` | Stable core specification | Core manifests, schemas, conformance levels, compatibility policy, and safety requirements are stable enough for independent adoption. |

## Publication Sequence

Publish the milestone lines in the order above. Preparing later tooling or
architecture material does not complete an earlier release, and a task number
does not select a release version. Do not fill missing numbers with empty tags,
backdate releases, or rewrite published history.

`v0.2.0` and then `v0.3.0` were separately published and verified on
`2026-10-01`. `v0.4.0` runtime decision readiness was separately published and
download-verified on `2026-10-28`. `v0.5.0-alpha.1` was published on
`2026-11-12`, `v0.6.0` on `2026-11-15`, `v0.7.0` on `2026-11-26`,
`v0.8.0` on `2026-11-29`, `v0.9.0` on `2026-12-01`, and
[`v1.0.0`](https://github.com/iwizy/NexFlow/releases/tag/v1.0.0) on `2026-12-14`. The
[1.0 publication record](https://github.com/iwizy/NexFlow/releases/download/v1.0.0/PUBLICATION.json) and
[native public-download verification](https://github.com/iwizy/NexFlow/actions/runs/49249575511) record the exact
commit and validated archives for the stable source milestone.
The [0.2 review packet](../release/0.2-release-review.md) and
[0.3 review packet](../release/0.3-release-review.md) map the existing evidence
to their respective criteria. Their scope, compatibility, and limitations were
approved by the maintainer on `2026-10-01`. Each released snapshot has its own
exact-revision checks and completed readiness record attached to the GitHub
release. Future candidates require the same separate review and evaluation;
passing a preparatory checklist is not publication.

The [0.4 completion review](../release/0.4-completion-review.md) preserves rejected
candidates and the explicit comparison-criterion amendment. Historical blocked
reviews keep their original outcomes. Completing that milestone does not make
the repository prototype or beta checklist an installable `0.5` CLI.

Repository release tags and manifest `specVersion` are separate identifiers.
The published snapshots through `v0.9.0` continue to accept only
`specVersion: "0.1"`. The `v1.0.0` source release adds authored `specVersion: "1.0"` alongside the preserved 0.1 source reader.
See [Versioning](versioning.md).

## `0.1` Draft Foundation

The `0.1` line establishes the shape of the project.

Use the [0.1 Readiness Checklist](readiness-checklist.md) when reviewing whether
the draft is ready for a candidate tag. Record the review in the standalone
[candidate readiness template](../release/0.1-candidate-readiness.template.yaml)
so the commit, evidence, blockers, limitations, and final decision can be
validated without treating the record as a NexFlow project manifest.

The [0.1 Candidate Scope](0.1-scope.md) freezes the 17-kind manifest baseline,
RFC-backed feature treatment, optional and migration-only surfaces, deferred
work, and blockers for that review. A scope expansion requires an explicit
review and a new readiness evaluation.

Release readiness:

- core domain vocabulary is documented
- YAML manifest families are described
- practical JSON Schemas exist for core manifests
- reference examples validate structurally
- governance and RFC process are documented
- security, approval, context, memory, handoff, event, provider, extension, and runtime option docs exist
- repository checks can parse schemas and examples reproducibly
- candidate evidence can be recorded against eight explicit release gates
- candidate treatment is explicit for every current manifest kind and RFC

`0.1` remains a draft. It can add clarifications, examples, and compatible draft vocabulary without bumping the manifest `specVersion`.

## `0.2` Validation and Conformance

The `0.2` line should make validation behavior more predictable.

The dated [validation/conformance checkpoint](0.2-validation-checkpoint.md)
maps all eight criteria below to later exact-source evidence and remaining
limitations. It supplements the published `v0.2.0` review, without replacing
its historical candidate checks or approving another release.

Release readiness:

- validation commands are documented and reproducible
- schema compilation and example validation run in CI
- focused typed-reference, work-reference namespace, ActorSet, agent identity,
  agent definition authority, Core Profile, manifest discovery,
  multiple-workflow, and human override boundaries are covered
- required field, enum value, ID format, and unknown manifest kind rejection
  fixtures run in CI
- diagnostic categories are stable enough for early tooling
- manifest inventory expectations are explicit
- conformance levels are clear enough for validators and CLIs
- compatibility impact notes are included for validation-affecting changes

Non-goals:

- no orchestration engine
- no provider calls
- no automatic approval enforcement

## `0.3` Semantic Consistency

The `0.3` line should make cross-manifest meaning easier to test.

Release readiness:

- reference resolution rules are documented and covered by checks
- shared typed-reference primitives have focused structural evidence, and each
  field migration defines target kinds, scope, and compatibility behavior
- workflow step and task artifact namespaces are deterministic across stages,
  tasks, files, and bundle order
- the semantic reference inventory identifies target namespaces, implementation
  order, current coverage, gaps, and fields that validators must not guess
- approval gate semantics are detailed enough for preflight validation
- human override authority, gate, event, and fail-closed relationships are testable
- memory retention and visibility semantics have testable expectations
- event envelope requirements are aligned across docs, schemas, and examples
- provider selection and fallback semantics are explainable without provider-specific assumptions
- provider-side constraints and model-profile requirements have explicit
  composition and unknown-fact behavior
- unique active agent definition selection and authority are deterministic and
  testable
- the derived Agent Assembly projection clearly separates requested behavior,
  policy constraints, provenance, unresolved runtime facts, and blockers

Non-goals:

- no runtime execution
- no provider-specific SDK contract
- no hidden tool permission inference

## `0.4` Runtime Decision Readiness

The `0.4` line should prepare the project for a runtime architecture decision without choosing a language too early.

The [0.4 Alpha Preparation Checkpoint](0.4-alpha-checkpoint.md) preserves this
boundary while assessing whether current repository CLI evidence can support
an alpha. The checkpoint is prepared but not passed: it does not rename this
version line, approve a CLI package, or move reference tooling out of `0.5`.

Release readiness:

- runtime evaluation criteria are complete
- TypeScript, Python, Rust, and Go have source-bound hard-gate assessments on
  one specification revision; every eligible candidate has weighted scorecards
  and comparable target measurements, while rejected candidates retain their
  failed gates, explicit exclusion reasons and unscored/null measurements
- reference CLI scope, command effect budgets, and separation from runtime
  preflight and enforcement are accepted or clearly bounded
- extension loading and sandbox expectations are documented
- security boundaries for network, filesystem, credentials, and destructive actions are explicit
- packaging and distribution criteria are documented
- conformance test strategy is described
- the Runtime Architecture Decision review record identifies exact RFC,
  specification, prototype, and evidence revisions; every mandatory gate passes
  and every blocker is closed before acceptance

The [2026-10-28 completion review](../release/0.4-completion-review.md) records
the explicit forward amendment to the comparison criterion under delegated
maintainer authority. All four candidates must be evaluated; a failed hard gate
must not earn a weighted score merely to fill a table. TypeScript/Python have
two scorecards and 42 measured cells; Rust/Go remain rejected with 42 null/excluded
cells. The original all-four-success objective remains false. Other criteria,
weights, candidate sources and historical results are unchanged. The earlier
[October 26 review](../release/0.4-readiness-review.md) retains its original
`not-ready` result under the earlier wording. Architecture acceptance and release
publication remain separate decisions.

Non-goals:

- no final runtime language recommendation unless the decision process has completed
- no runtime engine implementation

## `0.5` Reference Tooling Preview

The `0.5` line may introduce validation-focused tooling if the runtime decision process supports it.

The [NF-104 CLI contract](0.5-cli-contract.md) and its
[bounded scope review](../rfcs/reviews/2026-10-28-cli-preview-scope.md) adopt
TypeScript validation/CLI package identities, `validate`/`inspect`/static `graph`,
explicit root grammar, preview JSON and a GitHub tarball channel with external
Node. `init` is deferred. The first candidate target is `v0.5.0-alpha.1`, not
an automatically approved beta or a new manifest dialect. Actual implementation,
installed-artifact qualification and publication remain separate gates.

The [Draft Reference CLI Alpha Release Notes](cli-alpha-release-notes.md)
prepare the evidence inventory, limitations, version separation, and
publication checklist for this milestone. Their blocked status does not make
the preview implemented or approve an alpha release.
The [Reference CLI Release Dry Run](cli-release-dry-run.md) rehearses
source-checkout checks and evidence capture; it does not close package,
artifact, or release-decision gates.
The [0.5 Beta Readiness Checklist](0.5-beta-readiness-checklist.md) defines
future candidate review gates; preparing it does not evaluate or approve a
beta release.

The [0.5 Beta Preparation Checkpoint](0.5-beta-checkpoint.md) assesses the eight
gates at one exact source revision and records `not-ready`, with evidence and
blocker-closing actions. This later preparation does not complete the preceding
`0.4` milestone or authorize a tag, package or version change.

Release readiness:

- schema distribution has an immutable, language-neutral bundle contract with
  explicit version, inventory, integrity, reproducibility, and consumer
  verification boundaries
- a reference CLI can validate and inspect manifests
- `nexflow validate` behavior is aligned with the validation model
- `nexflow inspect` output is useful for humans and future machine consumers
- `nexflow graph` remains explanatory and does not orchestrate work
- validation commands operate offline without credentials, executable
  extensions, runtime services, or hidden remote checks
- CLI and runtime packages or shared libraries preserve separate initialization
  and conformance claims
- CLI diagnostics are documented and compatible with conformance language

Non-goals:

- no task execution
- no LLM calls
- no autonomous workflow execution
- no runtime preflight presented as validation-only CLI behavior
- no deployment or production action support

## `0.6` Runtime Prototype Boundary

The `0.6` line may define how a runtime prototype can be explored safely.
The [NF-111 scope proposal](0.6/runtime-prototype-scope.md) defines the first
offline fixture, host boundary and admission checks for review before NF-112.
The [NF-114 release review](../release/0.6/review.md) maps the criteria below to
the tested prototype and the proposed source distribution.

Release readiness:

- runtime preflight checks are defined
- approval gate enforcement boundaries are explicit
- event emission requirements are documented
- provider abstraction is mapped to runtime responsibilities without binding the spec to one provider
- credential, network, and filesystem policies are described before any dangerous action is possible

Non-goals:

- no claim that the prototype is production-ready
- no default autonomous write, deploy, or destructive behavior

## `0.7` Integration and Extension Hardening

The `0.7` line should make extensions safer for independent tools.
The [NF-118 candidate review](../release/0.7/review.md) maps the criteria below
to immutable source, fixture and result evidence.

Release readiness:

- extension namespace ownership rules are clear
- lifecycle states are stable enough for tools to preserve unsupported extensions safely
- integration metadata expectations are documented
- the experimental MCP profile keeps context and action surfaces, capabilities,
  permissions, approvals, network access, credentials, and audit boundaries separate
- the experimental A2A profile keeps Agent Cards, remote identity, skill claims,
  messages, tasks, and artifacts separate from local authority and work state
- extension compatibility expectations are represented in conformance language
  with [offline fixtures and observed support](0.7/extension-compatibility.md)

## `0.8` Interoperability Review

The `0.8` line should test whether independent implementations can interpret NexFlow consistently.
The prepared [NF-119 corpus](0.8/interoperability-corpus.md) preserves all
selected inputs and unsupported profiles. The
[preliminary specification version review](0.8/specification-version-review.md)
records compatibility evidence before the freeze; the final version/Draft
decision remains part of the release review. The [NF-120 comparison](0.8/interoperability-comparison.md)
records the actual reference/Python intersection, five diagnostic/layer
differences and all unsupported profiles. The [NF-121 review](../release/0.8/review.md)
records ready-with-notes for source distribution and the explicit
[0.1 / Draft decision](0.8/version-decision.md). The separately authorized
[v0.8.0 publication](../release/0.8/publication-result.md) records the real source
archive/native checks; it adds no package, runtime or full conformance claim.

Release readiness:

- examples cover small, startup, enterprise, product, open-source, and research workflows without overfitting to one tool
- validators can compare results across common fixture sets
- runtime experiments can report limitations using shared conformance terms
- migration notes exist for known draft-era changes

## `0.9` Stabilization Candidate

The `0.9` line should reduce surprise before `1.0`.
The [NF-122 inventory](0.9/breaking-change-inventory.md) names the current
compatibility forms and pending core decisions with owning evidence, affected
consumers and migration/rollback conditions. It preserves the 0.8 findings and
0.1 / Draft boundary; listing a change does not accept its replacement or set a
removal deadline. Migration/support preparation and final release review remain
separate work; this inventory does not publish 0.9.

[NF-123 qualification](0.9/stabilization-qualification.md) exercises the
retained Draft authoring routes and byte restoration, with unsafe/unsupported
cases kept explicit. No replacement proposed by NF-122 is adopted by those
tests. NF-123 recorded the stable-support-policy criterion as pending; NF-124
resolves it through the later explicit adoption and affected evidence below.
Source CI never substitutes for that decision. The remaining included-contract
choices for 1.0 stay separate.

The [NF-124 review](../release/0.9/review.md) records the
[explicit 2026-12-01 adoption](../rfcs/reviews/2026-12-01-stable-support-policy-adoption.md)
of [RFC-0026 P1-P6](../rfcs/RFC-0026-stable-version-support-and-compatibility.md),
synchronized support/version documents, source archive rehearsals and notes.
The policy criterion is resolved through that real decision and affected
qualification, not waived by CI. Technical source readiness remains scoped,
with final-head CI and separate publication authority. Remaining 1.0 contract
decisions and optional implementation expansions stay distinct. The separately
authorized [v0.9.0 publication](../release/0.9/publication-result.md) records
the exact released source and real archive checks on all three native targets.
Prepared review files remain historical; no new dialect, package, runtime or
full conformance claim follows from publication.

Release readiness:

- remaining breaking changes are listed
- deprecations have migration notes
- schemas, docs, examples, RFCs, and changelog are synchronized
- security and human-approval expectations are reviewed
- version support and compatibility policy are ready for stable release

## `1.0` Stable Core Specification

[NF-125 / Accepted RFC-0027](../rfcs/RFC-0027-stable-core-contracts.md) fixes
S1-S6/C01-C18 and the future authored 1.0/schema-ID/migration choice on
2026-12-05. The [adoption review](../rfcs/reviews/2026-12-05-stable-core-adoption.md)
preserves the exact source decision and state at adoption. The
[implemented schema/reader/migration scope](1.0/schema-reader-migration.md) now
supplies 18 versioned schemas, a source-only 0.1/1.0 dispatcher and a qualified
minimal identity migration/rollback route. Original 0.1 inputs remain exact.
Static semantic qualification retains the declared support boundaries.

| Existing task / next PR | Required scope | Actual state |
| --- | --- | --- |
| NF-125 current PR | Normative contracts, owning-document/catalog/index synchronization and revision-bound adoption. | Adopted and integrated; exact source decision retained. |
| NF-125 follow-up implementation PR | Real 1.0 schemas with local-ref closure, 0.1/1.0 reader dispatch, before/after/unsupported migration and exact rollback evidence. Preserve original 0.1 inputs and reject unknown authority/target intent. | Implemented, qualified and integrated in main in bounded source-authoring scope. Explicit unsupported migration routes remain. |
| NF-126 | Qualify actual supported claims on the common normative corpus and real independent implementations, including safety/approval negatives. | NF-126 [qualification evidence](1.0/conformance-review.md): independent schema and static-semantic interfaces, exact inputs and retained limits. Release review remains NF-127; source qualification does not publish 1.0. |
| NF-127 | Exact-candidate stable readiness, ownership/support/security boundaries and separate publication approval. | [Source/static review](../release/1.0/review.md) ready-with-notes, [v1.0.0 published](https://github.com/iwizy/NexFlow/releases/tag/v1.0.0) and both source archives [verified natively](https://github.com/iwizy/NexFlow/actions/runs/49249575511). |

No duplicate task cards are introduced. New source-authoring checks qualify
their actual schema/migration scope; neither those nor existing 0.1/toolchain
checks establish full independent semantic conformance or release readiness.

The `1.0` release should mean that the core NexFlow specification can be adopted with confidence by projects, validators, CLIs, and runtimes.

Release readiness:

- core manifest semantics are stable
- required fields and reference rules are stable
- conformance vocabulary is stable
- validation behavior is documented
- compatibility and migration policy are clear
- security model and approval gate requirements are normative
- provider and runtime neutrality are preserved

After `1.0`, breaking changes should move to a major version and include migration guidance.

## Release Checklist

Before tagging a release, maintainers should verify:

- docs, schemas, examples, RFCs, and changelog are synchronized
- examples validate against the intended schemas
- compatibility impact is documented
- migration notes exist for breaking or behavior-significant changes
- runtime and provider claims match implemented reality
- release notes clearly separate implemented behavior, specified behavior, and planned behavior

For the `0.1` line, use the more detailed
[0.1 Readiness Checklist](readiness-checklist.md), validate its standalone
record with `npm run candidate-readiness-smoke`, and keep the outcome
`not-evaluated` until evidence review is complete.

## Relationship to Project Planning

This document intentionally does not publish delivery dates, contributor availability, task calendars, or scheduling commitments. Public release planning should describe readiness criteria and project direction.
