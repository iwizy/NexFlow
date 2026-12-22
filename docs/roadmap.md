# Roadmap

NexFlow is specification-first. Runtime work starts only after the core model is coherent.

Current architecture direction: [Accepted RFC-0025](../rfcs/RFC-0025-reference-implementation-architecture.md)
and the [exact decision](../evaluation/architecture/revised/decision.json) adopt
TypeScript/layout B for unsigned developer validation and future host interface
design. Subsequent bounded tooling and source milestones have their own
publication evidence; the decision alone authorizes no product release.
The dated preparation/review snapshots below preserve their historical scope.

For version-by-version readiness criteria from `0.1` draft through `1.0`, see the [Release Plan](release-plan.md).

For the first candidate review, see the [0.1 Readiness Checklist](readiness-checklist.md).

The exact feature boundary is frozen in the
[0.1 Candidate Scope](0.1-scope.md).

The experimental [Issue Tracker Extension Draft](../extensions/issue-tracker/README.md)
adds a provider-neutral policy profile and offline validation evidence.
Provider bindings, live issue operations, synchronization, and inbound events
remain unimplemented; this does not advance a release or CLI readiness gate.

## Current Checkpoint: `v1.0.0`

Current source release: [**`v1.0.0`**](https://github.com/iwizy/NexFlow/releases/tag/v1.0.0).
Stable core S1-S6/C01-C18, the 1.0 source reader and bounded migration are
published. Both source archives passed [native offline checks](https://github.com/iwizy/NexFlow/actions/runs/49249575511)
on Linux AMD64, macOS ARM64 and Windows AMD64. The maintenance policy follows
[adopted RFC-0026 P1-P6](../rfcs/RFC-0026-stable-version-support-and-compatibility.md).
The source release keeps the validated static scope and the published tooling
preview has its own support limits.

## Previous Stabilization Checkpoint `v0.9.0`
The Stabilization Candidate source milestone is published and
[download-verified](../release/0.9/publication-result.md) on Linux AMD64,
macOS ARM64 and Windows AMD64. The preceding sequence is 0.1 foundation,
0.2 validation/conformance, 0.3 semantic consistency, 0.4 decision readiness,
0.5.0-alpha.1 tooling, 0.6 fixture host, 0.7 extension hardening,
0.8 interoperability review and 0.9 stabilization source review.

The [0.9 review](../release/0.9/review.md) remains ready-with-notes. Its
[NF-122 inventory](0.9/breaking-change-inventory.md) records ten existing
deprecations, eighteen pending included-core decisions and eight optional
experimental groups. [NF-123 qualification](0.9/stabilization-qualification.md)
retains 24 migration observations and six byte restorations.
[RFC-0026](../rfcs/RFC-0026-stable-version-support-and-compatibility.md) P1-P6
is explicitly accepted; current Draft/alpha support remains best effort.

The `v0.9.0` snapshot retains manifest **0.1 / Draft**. The
[0.8 comparison](0.8/interoperability-comparison.md) retains 136 exact matches
and five differences in 141 shared cases, with 306 outside common support.
The [published tooling](https://github.com/iwizy/NexFlow/releases/tag/v0.5.0-alpha.1)
keeps its existing commands and exact Node 26.13.1 prerequisites. The host
remains a single-operation synthetic offline source fixture. Live integrations,
executable extension loading, production runtime and full conformance remain
deferred; public source checks do not expand installer or signing support.

### Stable Core Adoption And Qualification

[NF-125 / Accepted RFC-0027](../rfcs/RFC-0027-stable-core-contracts.md) now records
S1-S6/C01-C18 and the authored 1.0 choice, adopted on 2026-12-05.
The [adoption review](../rfcs/reviews/2026-12-05-stable-core-adoption.md) separates
the historical adoption from the implemented
[1.0 schemas/source reader/bounded migration](1.0/schema-reader-migration.md) in
NF-125, subsequent NF-126 qualification and NF-127 release review. Existing 0.1
support, all retained failures and the published milestones remain unchanged.
NF-126 is integrated into develop through #178 then #177, with successful
post-merge CI. [NF-127](../release/1.0/review.md) records the source/static
review and native archive rehearsal. [PR #181](https://github.com/iwizy/NexFlow/pull/181)
promoted the reviewed tree, and the [release](https://github.com/iwizy/NexFlow/releases/tag/v1.0.0) records the separate
publication and public-download validation. Dated snapshots retain their
original scope and outcomes.

The dated [0.2 validation/conformance checkpoint](0.2-validation-checkpoint.md)
consolidates later source evidence and remaining gaps. It does not rewrite the
published `0.2` decision, refresh a conformance claim or unblock `0.4` / `0.5`.

The repository currently provides the following specification evidence:

- a documented draft specification and manifest reference
- practical JSON Schemas for 17 manifest kinds plus common definitions
- a published `v0.1.0` baseline of 7 project examples containing 113
  schema-backed manifests; the reviewed `0.2` snapshot reduces Minimal Team to a
  three-manifest Core Profile path, adds the compact Solo Developer path, and
  currently validates 109 manifests across 8 projects
- reproducible schema syntax, structural validation, and semantic reference
  smoke commands
- a prioritized semantic reference inventory with explicit current coverage,
  gaps, and deferred ambiguous fields
- explicit conformance vocabulary, standalone claim templates, and a current
  compatibility matrix
- a public readiness checklist, release plan, known limitations, and governance
  process
- a cross-RFC review for the Actor Model, Effective Agent Configuration, Typed
  References, and Core Profile proposals
- an initial ActorSet schema and Minimal Team migration using shared typed
  reference contracts
- a compact AgentSet migration with legacy compatibility checks
- an explicit fail-closed human override policy, audit vocabulary, and focused
  schema checks without runtime enforcement
- a structured credential handling policy with opaque references,
  operation-scoped leases, no ambient discovery or direct actor exposure, and
  focused checks without a broker or runtime enforcement

Candidate readiness was evaluated against one exact commit. The completed
readiness record, command output, and cross-surface review are attached to the
[`v0.1.0` release](https://github.com/iwizy/NexFlow/releases/tag/v0.1.0).
The blocker IDs and closure evidence are maintained in the
[0.1 Candidate Scope](0.1-scope.md). Candidate publication does not resolve the
separate architecture decision; that candidate publication itself selected no
language. The current bounded direction is now recorded in RFC-0025 above.

The candidate boundary is deliberately narrow:

- manifest `specVersion` remains `"0.1"` unless a separate version decision is
  approved
- a repository candidate tag identifies one tested artifact snapshot; it does
  not create runtime conformance or an independent schema package version
- no reference CLI, runtime, provider adapter, live integration, workflow
  execution, policy enforcement, or deployment capability is implied
- post-`0.1` validation and conformance hardening is included in the reviewed
  `0.2` snapshot; the historical foundation decision is not rewritten

Relevant evidence: [Compatibility Matrix](compatibility-matrix.md),
[0.1 Candidate Scope](0.1-scope.md),
[0.1 Readiness Checklist](readiness-checklist.md), [Release Plan](release-plan.md),
and [Foundational Model Cross-RFC Review](../rfcs/reviews/2026-07-foundational-model-review.md).

## Milestone 1: Draft Specification

- Define core concepts.
- Document manifest semantics.
- Add draft schemas.
- Add examples.
- Create governance and RFC process.

Status: `v0.1.0` released; post-release corrections follow the published
compatibility and migration rules.

Relevant docs: [Concepts](concepts.md), [Glossary](glossary.md), [Manifest Reference](manifest-reference.md), [Actor Model](actor-model.md), [Actor Model Migration](actor-model-migration.md), [Agent Identity Migration](agent-identity-migration.md), [Agent Definitions](agent-definitions.md), [Human Override](human-override.md), [Credential Handling](credential-handling.md), [Context Model](context-model.md), [Memory Model](memory-model.md), [Approval Gates](approval-gates.md), [Prompt Sets](prompt-sets.md), [Retrieval Profiles](retrieval-profiles.md).

Agent definition authority checkpoint: implemented in documentation, schemas,
and focused repository checks. The unique unscoped active definition owns
requested behavior; Minimal Team remains a smaller identity-first onboarding
path and points to the versioning sequence.

Agent Assembly checkpoint: its documentation now defines a derived inspection
projection with authority, provenance, blocker, serialization, security, and
conformance boundaries. A resolver and machine-readable output remain future
tooling.

Typed reference primitive checkpoint: shared generic, scoped, transitional, and
kind-specific shapes now have lexical rules, migration guidance, and 53 focused
structural cases. Deliberate field normalization and complete semantic
resolution remain the next foundational slices.

Work reference namespace checkpoint: workflow steps now resolve in one
workflow-wide namespace across stages, while task artifacts resolve in one
assembly-wide namespace across tasks. Thirteen focused cases and repository
semantic smoke checks cover duplicate and unresolved references; graph and
provenance validation remain future work.

Core Profile checkpoint: the minimum Project and participant slots, ActorSet
authority with AgentSet fallback, optional module qualifiers, transitive
dependency policy, fail-closed omission, reduced Project source hints, and 16
focused cases are implemented.

Credential handling checkpoint: the Project policy shape, opaque external
requirement references, exact actor, purpose, capability, and target scope,
operation-only leases, fixed no-ambient and no-exposure controls, approval,
audit, Software Team composition, and focused structural and semantic checks
are implemented. Credential values, broker integration, authentication,
injection, rotation, revocation, and runtime isolation remain future work.

Manifest discovery checkpoint: explicit local files, Project source hints,
bounded selection of one root `project.yaml` or `project.yml`,
the plural `manifests.workflows` shape, conservative document cardinality,
multiple unique Workflow inventory, workflow-local step namespaces, and
focused cases are implemented. Directory scanning, general source indexes,
bundle equivalence, stable CLI diagnostics, complete dependency closure, and
runtime loading remain future work.

A [disposable repository CLI prototype](cli-prototype.md) exercises command
dispatch, discovery inventory, local JSON Schema validation, declared-only
[inspection](cli-inspection.md), bounded [static graphing](cli-graph.md),
[starter initialization](cli-init.md), and an experimental
versioned [JSON diagnostic envelope](cli-diagnostics.md). It is not a
reference CLI alpha or one of the independently evaluated language candidates.
The forward RFC-0025 choice does not rename that historical prototype or expand
its conformance claims.
Inspection lists declarations and selected references without resolving them;
it does not implement the separate Agent Assembly contract.
Initialization writes only a three-manifest, provider-neutral Core Profile
starter into an explicit local destination and does not initialize a runtime.

## Milestone 2: Community Review

- Collect feedback from agent tool builders, open-source maintainers, startups, enterprises, and researchers.
- Refine terminology.
- Identify missing safety and compatibility rules.
- Review approval gate semantics with maintainers and runtime implementers.
- Review RFC-0007 approval request, decision, evidence, scope, expiry, revocation, and enforcement boundary semantics.
- Review context source taxonomy, freshness rules, web boundaries, and MCP context/tool separation.
- Review MCP/A2A protocol ownership, remote identity, task correlation,
  artifact provenance, callback, and transitive-authority boundaries.
- Review memory sensitivity, ownership, allowed consumers, and cross-scope promotion rules.
- Review RFC-0008 memory retention, ownership, visibility, allowed consumers, allowed writers, correction, deletion, expiry, and audit expectations.
- Review RFC-0009 event envelope identity, actor, subject, correlation,
  causation, payload, audit, redaction, ordering, extension expectations, and
  CloudEvents and OpenTelemetry mapping profiles.
- Review model profile selection modes, pinned and floating references, constraints, fallback, and audit expectations.
- Review RFC-0010 provider preference, constraint, fallback, explainability, and runtime audit semantics.
- Review structured provider constraint composition, legacy training-use
  migration, unknown-fact handling, and static-versus-live evidence boundaries.
- Maintain the closed provider feature vocabulary and its separation from
  project action capabilities as provider selection evolves.
- Review prompt set identifiers, revisions, source references, safety review status, and compatibility impact.
- Review retrieval source references, index versions, chunking, freshness, citations, sensitivity, and audit expectations.
- Review agent definition component references, lifecycle status, activation criteria, autonomy, and audit expectations.
- Review human override authority, interruption boundaries, fail-closed behavior, resume gates, and audit expectations.
- Review credential reference scope, broker ownership, operation leases,
  approval, rotation and revocation behavior, redaction, and runtime isolation.
- Review extension namespace ownership, lifecycle transitions, the draft
  registry metadata model, publication and revocation expectations, and
  unsupported-extension behavior.
- Review RFC-0020 GitHub repository identity, immutable revision evidence,
  operation separation, pull request and review authority, webhooks, network,
  credentials, and fail-closed behavior without implementing a GitHub client.
- Review RFC-0018 MCP context/action mapping, allow-lists, protocol-version
  claims, network transports, and failure behavior without implementing MCP.
- Review RFC-0019 A2A external identity, skill, message, task, artifact,
  network, credential, and conformance boundaries without implementing A2A.

Relevant docs: [Security Model](security-model.md), [Capability Model](capability-model.md), [Autonomy Model](autonomy-model.md), [Provider Abstraction](provider-abstraction.md), [Agent Assembly](agent-assembly.md), [Agent Definitions](agent-definitions.md), [Model Profiles](model-profiles.md), [Prompt Sets](prompt-sets.md), [Retrieval Profiles](retrieval-profiles.md), [Extension Model](extensions.md), [Extension Registry Model](extension-registry.md), [GitHub Extension Draft](../extensions/github/README.md), [MCP And A2A Boundaries](mcp-a2a-boundaries.md), [Integrations](integrations.md).

## Milestone 3: Schema Hardening

- Improve cross-manifest consistency.
- Document validation workflow and current validation limits.
- Review RFC-0005 validation strategy for syntax, schema, semantic, diagnostic, and runtime preflight boundaries.
- Maintain the diagnostic code catalog as draft codes gain fixtures,
  structured details, implementation evidence, and compatibility status.
- Maintain cataloged negative schema fixtures and add positive schema fixtures.
- Review the [local schema candidate](1.0/offline-schemas.md) and decide
  version policy, channel, ownership, signing and retention before publishing.
  Keep [manifest bundling](manifest-bundle-review.md) under separate review.
- Review the initial ActorSet boundary cases before migrating another example.
- Review compact AgentSet and human override boundary cases before broader migration.
- Review active agent definition authority and the documented Agent Assembly
  projection before standardizing machine-readable inspection output.
- Maintain the P0-P3 semantic reference inventory as fields are normalized and
  smoke coverage expands.
- Maintain focused typed-reference primitive checks and migrate fields only
  after their target-kind, scope, and compatibility contracts are explicit.
- Keep approval gate target kinds, workflow scope, migration diagnostics, and
  semantic resolution aligned with broader approval coverage work.
- Keep workflow step and artifact namespace checks aligned with discovery,
  graph, handoff, and migration decisions.
- Define conformance expectations for validators.
- Refine draft conformance levels for manifests, validators, CLIs, runtimes, and extensions.
- Maintain the versioned machine-readable and human-readable conformance claim
  templates as validation behavior becomes more precise.

Relevant docs: [Validation](validation.md), [Conformance](conformance.md),
[Diagnostic Code Catalog](diagnostic-code-catalog.md),
[Conformance Claims](conformance-claims.md),
[Schema Bundle Publication](schema-bundle-publication.md),
[Approval Gate Targets](approval-gate-targets.md),
[Compatibility](compatibility.md), [Schema Guide](../schemas/README.md),
[Examples Guide](../examples/README.md).

## `0.3` Architecture Preparation Checkpoint

Historical checkpoint state: **prepared with decision blockers**. This
pre-requalification snapshot is retained below; RFC-0025 is the current decision.

This checkpoint records architecture boundary work completed alongside the
`0.3` semantic-consistency workstream. It does not redefine the public version
line: the [Release Plan](release-plan.md) keeps `0.3` focused on semantic
consistency and `0.4` focused on Runtime Architecture Decision readiness.

Preparing this checkpoint does not publish a `0.3` release, change manifest
`specVersion: "0.1"`, accept a Runtime Architecture Decision, select an
implementation language, or authorize a CLI or runtime package.

### Checkpoint Evidence

| Area | State at the preparation snapshot | Evidence |
| --- | --- | --- |
| Language evaluation | Ready as a neutral process; no candidate scored or selected | [Runtime Language Evaluation Matrix](language-evaluation-matrix.md) |
| CLI/runtime separation | Command effect budgets and static-versus-runtime fact ownership specified | [CLI And Runtime Responsibility Boundary](cli-runtime-boundary.md) |
| Extension loading | Runtime-neutral discovery, verification, isolation, activation, and authorization boundary specified | [Extension Loading Boundary](extension-loading-boundary.md) |
| Provider adapters | Host-owned selection and fallback plus bounded adapter responsibilities specified | [Provider Adapter Boundary](provider-adapter-boundary.md) |
| Event and audit storage | Authority, redaction, ordering, retention, durability, and failure boundary specified | [Event And Audit Storage Boundary](event-audit-storage-boundary.md) |
| Decision governance | Mandatory evidence, review gates, blocker classes, and acceptance rule published | [Runtime Architecture Decision Review](../rfcs/reviews/runtime-architecture-decision-review.md) |
| Public status | Architecture outcome and outcome-dependent next work documented as `not-ready` | [Architecture](architecture.md), [Runtime Options](runtime-options.md) |

### Checkpoint Blockers

At that snapshot the checkpoint could not become an accepted decision because:

- no Runtime Architecture Decision RFC proposes one language, architecture
  layout, package ownership model, and exact target matrix
- TypeScript, Python, Rust, and Go do not have comparable prototype evidence,
  completed hard-gate results, scorecards, or reviewer reconciliation
- package boundaries and cross-package compatibility remain undecided
- complete threat, credential, and conformance test strategies are not
  available as pinned decision evidence
- no candidate has demonstrated target artifacts, signing, provenance,
  installation, upgrade, rollback, or accepted maintenance ownership

The authoritative blocker and acceptance rules remain in the
[Runtime Architecture Decision Review](../rfcs/reviews/runtime-architecture-decision-review.md).
This checkpoint summarizes them; it does not create a second decision process.

### Exit Statement

The `0.3` architecture preparation checkpoint is ready to publish as a factual
status snapshot. It is **not ready to pass** the Runtime Architecture Decision
gate by itself. The later RFC-0025 decision supplies the bounded implementation
direction; it does not retroactively accept this preparation checkpoint or
authorize a product release/runtime implementation.

## Milestone 4: Runtime Architecture Decision

Status: RFC-0025 accepted for unsigned developer validation and future host
interface design. TypeScript/layout B is selected on original-weight scorecards,
six complete native measurement records and both revision-bound review lenses.
The current source-package route uses external Node and no project native
executable. Public signing/trust, product release and runtime implementation
remain unperformed; the original signing/all-four-success objectives stay false.

The [2026-10-11 single-maintainer review](../rfcs/reviews/2026-10-11-runtime-architecture-review.md)
pins the Draft, subsequent four-candidate library repair and adopted NF-101
ownership. Both evidence-analysis lenses were complete; its six remediation
cards led to the later requalification and forward RFC-0025 review. Historical
checkpoints below/above retain their own dated scope, not a current lack of prototypes.

[NF-102 is closed as a completed review](../rfcs/reviews/2026-10-11-runtime-review-closure.md)
under an explicit maintainer scope amendment. Its outcome remains `not-ready`;
its six recorded blockers remain historical dispositions at that revision.
The new scoped decision leaves RFC-0023's Draft bytes unchanged and publishes no
Milestone 5 package or product release.

The [0.4 Alpha Preparation Checkpoint](0.4-alpha-checkpoint.md) assesses the
current CLI-related evidence against this gate. It is prepared with blockers
and records a `not-ready` release decision; the checkpoint label does not alter
the public version plan or authorize Milestone 5.

### Completed Review Inputs

- neutral hard gates, weighted criteria, and a common validation-only prototype
  contract for TypeScript, Python, Rust, and Go
- validation-only CLI command scope and effect budgets
- runtime-neutral extension loading, provider adapter, and event and audit
  storage boundaries
- mandatory architecture review gates, evidence rules, blocker classes, and
  acceptance criteria
- four native validation candidates and preserved historical reports; current
  TypeScript/Python qualification and six complete measurements on three targets,
  with rejected Rust/Go Windows failures visible and unscored
- Draft RFC-0023, three architecture alternatives, adopted single-maintainer
  policy and seven bounded NF-101 maintenance roles
- Accepted RFC-0025, exact reviewed proposal/review/decision revisions, original
  weights and 85 inert boundary/failure controls

The exact decision binds these inputs and its scoped tradeoffs; publication,
CI and historical preparation alone are not architecture acceptance.

### Remaining Implementation And Public Distribution Work

- NF-103 completed the 0.4 source milestone review. Later 0.5–0.7 publications
  have their own exact evidence; new package/runtime delivery and any future
  native signing/notarization route require a fresh applicable review.
- Pure-kernel extraction, graph/init porting and broader semantic/Core/extension
  or stable CLI/ABI claims need separately reviewed implementation evidence.
- Actual host admission, credentials, durable storage and executable integration
  need their own bounded implementation/qualification before runtime support.
- Existing evaluation targets and unsigned capsules are not supported product
  installations; ownership grants no signing key, SLA or production authority.

### Decision Closure Sequence

1. Publish a draft decision RFC that states the candidate architectures,
   mandatory decisions, non-goals, and evidence still required.
2. Complete the package layout, threat, credential, and conformance strategy
   inputs without choosing a language by assumption.
3. Freeze one specification and fixture revision for all candidate prototypes.
4. Run the common prototype, target, security, supply-chain, distribution, and
   maintenance evaluations for every candidate.
5. Review through the adopted governance mode, score only eligible candidates
   and record rationale, ties, dissent, confidence, failed gates and residual risks.
   Single-maintainer mode uses both lenses and one written summary, not two people.
6. Review the pinned RFC and evidence against every mandatory gate.
7. Record exactly one decision outcome before changing implementation status.

### Outcome-Dependent Work

| Review outcome | Permitted next work |
| --- | --- |
| `not-ready` | Close the recorded blockers and repeat the review. Do not start CLI or runtime implementation. |
| `changes-requested` | Revise the proposal or evidence within the recorded scope, then repeat all affected gates. |
| `accepted` | Synchronize architecture, runtime options, compatibility, release, and conformance documents to the exact accepted revision before opening implementation work. |
| `rejected` | Do not implement the rejected proposal; document whether a materially different RFC will follow. |
| `superseded` | Continue only from the newer reviewed RFC and preserve the earlier decision record. |

Even after `accepted`, implementation is limited to the scope authorized by the
RFC. A validation-focused CLI does not authorize orchestration, and a runtime
architecture choice does not create an `NF-RUNTIME` conformance claim.

### Milestone Scope

- Compare TypeScript, Python, Rust, and Go through identical validation-only
  prototypes, hard gates, weighted criteria, and reviewable evidence.
- Define reference CLI scope.
- Review RFC-0011 validation-only reference CLI command boundaries.
- Freeze CLI command effect budgets and separation from runtime preflight,
  executable extensions, credentials, network access, and shared runtime code.
- Define security and extension loading boundaries.
- Define the provider adapter boundary between host-owned selection and
  provider-specific invocation.
- Define the event and audit storage boundary for authority, redaction,
  ordering, retention, integrity, access, durability, and failures.
- Decide packaging and conformance test strategy.
- Review the decision RFC against the
  [Runtime Architecture Decision Review](../rfcs/reviews/runtime-architecture-decision-review.md),
  pin all evidence revisions, close every blocker, and record an explicit
  outcome before implementation begins.

This milestone must reach an explicit `accepted` outcome before reference CLI
or runtime implementation begins.

Relevant docs: [Architecture](architecture.md), [Runtime Options](runtime-options.md),
[Runtime Language Evaluation Matrix](language-evaluation-matrix.md),
[CLI And Runtime Responsibility Boundary](cli-runtime-boundary.md),
[Extension Loading Boundary](extension-loading-boundary.md),
[Provider Adapter Boundary](provider-adapter-boundary.md),
[Event And Audit Storage Boundary](event-audit-storage-boundary.md),
[Runtime Architecture Decision Review](../rfcs/reviews/runtime-architecture-decision-review.md),
[Provider Abstraction](provider-abstraction.md), [Security Model](security-model.md).

## Milestone 5: Reference CLI

The published first preview follows the [adopted 0.5 implementation profile](0.5-cli-contract.md)
and [NF-104 scope review](../rfcs/reviews/2026-10-28-cli-preview-scope.md).
First-preview commands:

- `nexflow validate`
- `nexflow inspect`
- `nexflow graph`
- help/version

`init` remains deferred. The separate TypeScript validation and CLI packages
were implemented, qualified and published as `0.5.0-alpha.1` with external Node.
The [installation guide](reference-cli-installation.md) and
[compatibility guide](reference-cli-compatibility.md) identify the published
bytes and native target limits. Scope adoption alone did not complete delivery.

The CLI should validate and inspect manifests only. It should not orchestrate real work.
Its commands must preserve the offline, filesystem, process, extension,
credential, and runtime-preflight limits in the
[CLI And Runtime Responsibility Boundary](cli-runtime-boundary.md).

Relevant docs: [Validation](validation.md), [Conformance](conformance.md), [Compatibility](compatibility.md).

## Milestone 6: Runtime Prototype

The published [0.6 source fixture](../prototype/README.md) implements one
synthetic offline operation. The broader design goals below remain future work;
they do not describe production workflow interpretation or live providers.

- Interpret workflows.
- Enforce approval gates.
- Emit audit events.
- Integrate with provider abstractions.
- Keep provider-specific logic isolated.

Relevant docs: [Architecture](architecture.md), [Autonomy Model](autonomy-model.md), [Approval Gates](approval-gates.md), [Event Model](events.md), [Integrations](integrations.md).

## Milestone 7: Ecosystem Split

Evaluate splitting into:

- NexFlow Spec
- NexFlow Runtime
- NexFlow Desktop
- NexFlow Cloud
