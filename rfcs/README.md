# NexFlow RFCs

RFCs are design proposals for meaningful changes to NexFlow.

The [Feature Status Registry](../docs/feature-status-registry.md) inventories every
RFC-backed feature and manifest kind alongside experimental, deprecated and
planned implementation slices. This index still records the owning RFC stage;
schema or prototype implementation does not change a Draft RFC to Accepted.

## RFC Index

| RFC | Title | Status |
| --- | --- | --- |
| [RFC-0001](RFC-0001-project-vision.md) | Project Vision | Accepted |
| [RFC-0002](RFC-0002-core-manifest-model.md) | Core Manifest Model | Accepted |
| [RFC-0003](RFC-0003-conformance-levels.md) | Conformance Levels | Draft |
| [RFC-0004](RFC-0004-agent-definition-versioning.md) | Agent Definition Versioning | Draft |
| [RFC-0005](RFC-0005-validation-strategy.md) | Validation Strategy | Draft |
| [RFC-0006](RFC-0006-extension-namespaces.md) | Extension Namespaces | Draft |
| [RFC-0007](RFC-0007-approval-gates.md) | Approval Gates | Draft |
| [RFC-0008](RFC-0008-memory-retention.md) | Memory Retention | Draft |
| [RFC-0009](RFC-0009-event-envelope.md) | Event Envelope | Draft |
| [RFC-0010](RFC-0010-provider-selection.md) | Provider Selection | Draft |
| [RFC-0011](RFC-0011-reference-cli-scope.md) | Reference CLI Scope | Draft; bounded 0.5 implementation profile adopted separately in NF-104 |
| [RFC-0012](RFC-0012-manifest-bundling.md) | Manifest Bundling | Draft |
| [RFC-0013](RFC-0013-actor-model.md) | Actor Model | Draft |
| [RFC-0014](RFC-0014-effective-agent-configuration.md) | Effective Agent Configuration | Draft |
| [RFC-0015](RFC-0015-typed-references.md) | Typed References | Draft |
| [RFC-0016](RFC-0016-core-profile-and-discovery.md) | Core Profile And Logical Discovery | Draft; Core Profile and explicit local discovery slices implemented |
| [RFC-0017](RFC-0017-human-override.md) | Human Override | Draft |
| [RFC-0018](RFC-0018-mcp-extension-profile.md) | MCP Extension Profile | Draft; machine-readable profile implemented |
| [RFC-0019](RFC-0019-mcp-a2a-boundaries.md) | MCP And A2A Boundaries | Draft; boundary map and A2A profile implemented |
| [RFC-0020](RFC-0020-github-extension-profile.md) | GitHub Extension Profile | Draft; machine-readable profile implemented |
| [RFC-0021](RFC-0021-issue-tracker-extension-profile.md) | Issue Tracker Extension Profile | Draft; machine-readable policy profile and offline checks implemented |
| [RFC-0022](RFC-0022-security-policy-composition.md) | Security Policy Composition | Draft |
| [RFC-0023](RFC-0023-runtime-architecture-decision.md) | Runtime Architecture Decision | Draft; historical not-ready discussion, current developer/design direction recorded separately in RFC-0025 |
| [RFC-0024](RFC-0024-single-maintainer-governance.md) | Single-Maintainer Governance | Accepted; explicit maintainer adoption on 2026-10-11, technical gates unchanged |
| [RFC-0025](RFC-0025-reference-implementation-architecture.md) | Reference Implementation Architecture | Accepted; revision-bound TypeScript/layout B developer/design direction, unsigned evaluation only, no runtime implementation or release |
| [RFC-0026](RFC-0026-stable-version-support-and-compatibility.md) | Stable Version Support And Compatibility | Accepted; explicit 2026-12-01 adoption of P1-P6 on proposal 42fab29, current 0.1 remains Draft |
| [RFC-0027](RFC-0027-stable-core-contracts.md) | Stable Core Contracts | Draft; S1-S6 and C01-C18 dispositions prepared for explicit scope and separate language/schema/migration decisions |

The [0.1 Candidate Scope](../docs/0.1-scope.md) records how each RFC is treated
by the frozen candidate boundary. That treatment does not change an RFC's stage
or imply that an implemented slice accepts the entire RFC.

## Cross-RFC Reviews

- [NF-125 Stable Core Technical Review — 2026-12-02](reviews/2026-12-02-stable-core-review.md)
  prepares six proposed normative slices, source-bound required/reference data,
  C01-C18 dispositions and a separate 1.0 language/schema recommendation.
  No slice, Draft parent RFC, schema version, implementation or release is
  accepted by preparation; the maintainer decisions and qualification remain.

- [0.5 CLI Preview Scope — 2026-10-28](reviews/2026-10-28-cli-preview-scope.md)
  records both technical lenses and a delegated, bounded implementation decision
  on the exact contract bytes. RFC-0011 stays Draft for broader future scope;
  executable/package/target evidence and release approval are separate work.

- [NF-102-06 Immutable Review](../evaluation/architecture/revised/review.md)
  and [separate decision](../evaluation/architecture/revised/decision.json) bind
  the exact RFC-0025 proposal, both lenses, original weights, all eleven scoped
  gates and explicit maintainer delegation. TypeScript/layout B is accepted for
  developer validation and future host interface design. Original signing and
  all-four-success criteria remain false; public delivery/release and actual
  runtime implementation are unperformed. Historical records below retain their
  dated outcomes and are not the current language/layout decision.

- [Single-Maintainer Runtime Architecture Review — 2026-10-11](reviews/2026-10-11-runtime-architecture-review.md)
  reviews the exact Draft plus subsequent repairs and adopted governance through
  both lenses. Fragment coverage and bounded ownership are recognized; current
  cross-target qualification was incomplete at that review. Outcome not-ready, no scoring
  or acceptance; [six owned blocker cards](reviews/nf-102-remediation.md) precede
  a revised proposal and repeat decision review. [NF-102 is closed as a completed
  review](reviews/2026-10-11-runtime-review-closure.md) by explicit maintainer
  scope amendment; its original Accepted-decision objective is not satisfied.
  RFC-0023 stays Draft. Its six recorded blockers are historical; subsequent
  requalification and the bounded forward decision are recorded in RFC-0025.

- [Single-Maintainer Governance](../docs/single-maintainer-governance.md) defines
  the adopted forward-only review-mode amendment in RFC-0024. It replaces only
  the two-person/reconciliation requirement for that
  mode; all technical architecture gates and separate human acceptance remain.
  The following pinned reviews preserve the rules and absence of consent at
  their original dates, rather than describing a completed current review.

- [Single-Maintainer Assignment And Ownership — 2026-10-11](reviews/2026-10-11-single-maintainer-ownership.md)
  completes NF-101 organizationally: adopted policy, one assigned human and seven
  bounded maintenance roles. Self-review is disclosed; actual review, signing
  capability, architecture acceptance and release readiness remain separate.

- [Foundational Model Cross-RFC Review](reviews/2026-07-foundational-model-review.md)
  records compatibility, safety, migration dependencies, blockers, and the
  implementation order for RFC-0013 through RFC-0016. The reviewed RFCs remain
  Draft.
- [Runtime Architecture Decision Review](reviews/runtime-architecture-decision-review.md)
  defines the mandatory evidence, review gates, blocker classes, and acceptance
  rule for [Draft RFC-0023](RFC-0023-runtime-architecture-decision.md). Its
  [source-bound bundle](reviews/runtime-architecture-decision-draft.json) maps
  all eleven gates to its original evidence and blockers. RFC-0025 applies the
  same eleven-gate framework with the adopted single-maintainer policy and its
  explicit developer/design scope; the old discussion packet stays unchanged.
- [Runtime Reviewer And Ownership Record — 2026-10-09](reviews/2026-10-09-runtime-reviewer-ownership.md)
  records NF-101's two unconfirmed reviewer slots and seven pending maintenance
  roles against exact Draft/report revisions. It does not appoint people, supply
  consent or complete NF-101, independent technical review or architecture acceptance.

## When to Write an RFC

Write an RFC for:

- new core concepts
- manifest structure changes
- breaking schema changes
- security model changes
- autonomy model changes
- runtime architecture decisions
- extension lifecycle changes
- compatibility policy changes

Small typo fixes, examples, and clarifications may use normal pull requests.

## RFC File Naming

Use:

```text
RFC-0000-short-title.md
```

Numbers are assigned sequentially.

## RFC Template

```md
# RFC-0000: Title

## Status

Draft

## Summary

## Motivation

## Proposal

## Compatibility Impact

## Security and Safety Impact

## Alternatives Considered

## Open Questions
```

## Process

1. Open a draft RFC.
2. Discuss motivation, scope, safety, and compatibility.
3. Revise based on review.
4. Maintainers accept, reject, or request more work.
5. Accepted RFCs are implemented through docs, schemas, examples, and changelog updates.

## Acceptance Criteria

An RFC should not be accepted until it explains:

- why the change belongs in NexFlow
- how it affects manifests
- how it affects safety and approvals
- how it affects compatibility
- how examples and schemas will change

Runtime architecture RFCs must also satisfy the
[Runtime Architecture Decision Review](reviews/runtime-architecture-decision-review.md).
Its mandatory gates cannot be waived by an implementation preference, a vote,
or a high score without reproducible evidence.

## Breaking Changes

Breaking changes require explicit maintainer approval, migration notes, and a versioning plan.

## Deprecations

Deprecations should identify a replacement and expected removal timeline when possible.
