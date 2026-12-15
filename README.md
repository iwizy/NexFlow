# NexFlow

![Spec Version](https://img.shields.io/badge/spec-1.0--accepted-blue)
![Release](https://img.shields.io/github/v/release/iwizy/NexFlow)
![Status](https://img.shields.io/badge/status-specification--first-blue)
![Runtime](https://img.shields.io/badge/runtime-offline%20prototype-lightgrey)
![Provider Neutral](https://img.shields.io/badge/provider-neutral-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
[![XERJ Corpus Hub contributor](https://hub.xerj.org/contributors/iwizy/badge.svg)](https://hub.xerj.org/contributors/iwizy)

**Open specification and orchestration framework for AI developer teams.**

NexFlow is a specification-first project for describing how humans, AI agents, automation systems, tools, context sources, approvals, and workflows cooperate on software projects.

It is **not** an AI coding agent, an LLM API wrapper, a chat application, or a
personal productivity tool. The specification is the foundation. Repository
validation tools, a [published reference CLI and validation library](https://github.com/iwizy/NexFlow/releases/tag/v0.5.0-alpha.1)
and a [source-only offline fixture host](prototype/README.md) are available.
The [0.9 technical review](release/0.9/review.md) covers pre-1.0 changes,
retained authoring migrations and adopted version/support policy.

## Status

[NF-125 / Accepted RFC-0027](rfcs/RFC-0027-stable-core-contracts.md) records
the 2026-12-05 adoption of S1-S6/C01-C18 and the authored **1.0**
format/schema/migration choice. [1.0 contract index](docs/1.0/stable-core-contracts.md).
[Adoption and remaining work](rfcs/reviews/2026-12-05-stable-core-adoption.md).
Versioned **1.0 schemas and source authoring tools** now accompany the preserved
0.1 Draft inputs. [Schema/reader/migration scope](docs/1.0/schema-reader-migration.md)
covers all 17 kinds at schema level and a bounded minimal identity migration
with exact rollback. [NF-126 qualification evidence](docs/1.0/conformance-review.md) records the current
schema/semantic boundary and independent source-level static interpreters for
exact references, graphs and declared authority. The [NF-127 release review](release/1.0/review.md)
records the ready-with-notes source/static scope shipped in [v1.0.0](https://github.com/iwizy/NexFlow/releases/tag/v1.0.0).
Published preview packages still support 0.1.
The [next CLI and library candidate](tooling/reference/README.md) reads 0.1
and 1.0 with structural checks and declared inspection. For 1.0 projects,
[validate --semantic](tooling/reference/semantics.md) also checks references,
graphs and declared authority. It is available for
[local builds](docs/reference-package-candidate.md) only. The stable contract applies to
included declarations and source validation.

The [0.9 source review](release/0.9/review.md) records the explicit adoption of
[RFC-0026](rfcs/RFC-0026-stable-version-support-and-compatibility.md) and technical
readiness with retained limitations. The separately authorized
[publication verification](release/0.9/publication-result.md) records actual
public archives and native offline checks; manifest 0.1 stays Draft.

Latest published release: [GitHub release history](https://github.com/iwizy/NexFlow/releases/latest).
Current source release: [**`v1.0.0`**](https://github.com/iwizy/NexFlow/releases/tag/v1.0.0).
The Stable Core Specification source release was published on 2026-12-14.
Both public archives passed [native offline checks](https://github.com/iwizy/NexFlow/actions/runs/49249575511) on Linux AMD64,
macOS ARM64 and Windows AMD64. [Checksums](https://github.com/iwizy/NexFlow/releases/download/v1.0.0/SHA256SUMS).
The reference CLI and pure validator are distributed as
[`v0.5.0-alpha.1`](https://github.com/iwizy/NexFlow/releases/tag/v0.5.0-alpha.1).
Those published packages retain manifest `specVersion: "0.1"`. The completed
[0.9 version decision](docs/0.9/version-decision.md) retains **0.1 / Draft** for
the unchanged language. Five interoperability differences and 306 cases outside
common support remain; the source-milestone readiness stays ready-with-notes.
The [0.9 publication result](release/0.9/publication-result.md) binds both public
archive formats and native checks to the exact released source.

The [`v0.1.0` release scope](docs/0.1-scope.md) remains frozen as the evaluated
foundation baseline. It defines the baseline, optional and migration-only
surfaces, and deferred work. The exact commit, evaluated readiness record,
check output, and cross-surface review are published with the
[`v0.1.0` release](https://github.com/iwizy/NexFlow/releases/tag/v0.1.0).

The [v0.2.0 release](https://github.com/iwizy/NexFlow/releases/tag/v0.2.0)
includes its exact-commit checks, completed review, readiness record, and
checksums. The `0.3` semantic scope, manual specification expectations,
compatibility, and limitations received maintainer approval; its independent
exact-candidate evaluation passed and its own evidence is attached to
[v0.3.0](https://github.com/iwizy/NexFlow/releases/tag/v0.3.0).
See the [changelog](CHANGELOG.md).

The dated [0.2 validation/conformance checkpoint](docs/0.2-validation-checkpoint.md)
adds a later exact-source assessment and reproducible checks. It preserves the
published release history, partial semantics and draft conformance boundaries;
it is not another release or a new support claim.

The published release sequence is **`v0.1.0` → `v0.2.0` → `v0.3.0` → `v0.4.0` → `v0.5.0-alpha.1` → `v0.6.0` → `v0.7.0` → `v0.8.0` → `v0.9.0` → `v1.0.0`**, with separate
[validation/conformance](release/0.2-release-review.md) and
[semantic-consistency](release/0.3-release-review.md) reviews and commit-bound
evidence. Scope approval does not replace final candidate checks. The
[release plan](docs/release-plan.md) keeps
`0.4` architecture readiness ahead of `0.5` tooling publication; later task
completion does not skip these gates.

The [October 28 completion review](release/0.4-completion-review.md) records
**ready-with-notes** for a `0.4` repository source/decision/evidence milestone.
The explicit eligible-candidate amendment and per-input advisory dispositions
close its two previous blockers; the earlier
[October 26 assessment](release/0.4-readiness-review.md) remains historical
`not-ready` evidence. RFC-0025 retains its developer/design scope. Readiness
completion itself did not grant publication or introduce an installable CLI,
binary package or version bump. The subsequent explicit publication
instruction has now been executed: [publication verification](release/0.4-publication.md)
binds the tag, five downloaded assets and all 1,059 source-archive files to
the exact checked release commit. The earlier readiness records keep their
original authority boundaries and timestamps.

The historical [beta preparation checkpoint](docs/0.5-beta-checkpoint.md) and
[alpha preparation checkpoint](docs/0.4-alpha-checkpoint.md) retain their
dated `not-ready` assessments. The subsequent first alpha has its own
[release review](release/0.5-preview-review.md) and
[published archives](https://github.com/iwizy/NexFlow/releases/tag/v0.5.0-alpha.1).
Its complete semantic, extension and runtime checks remain `not-run`.

Feature lifecycle is tracked separately in the [Feature Status Registry](docs/feature-status-registry.md):
Accepted, Draft, Experimental, Deprecated and Planned are scoped design/lifecycle
states, not synonyms for the implementation evidence summarized below.

| Surface | Current State | Evidence |
| --- | --- | --- |
| Specification | Accepted 1.0 S1-S6/C01-C18 in the v1.0.0 source release; legacy 0.1 Draft remains readable in its existing scope | [1.0 contract](docs/1.0/stable-core-contracts.md), [release review](release/1.0/review.md), [legacy reference](docs/manifest-reference.md) |
| JSON Schemas | Implemented for 17 manifest kinds plus common definitions; language-neutral bundle publication is specified but no artifact is released | [Schemas](schemas/), [Schema Guide](schemas/README.md), [Schema Bundle Publication](docs/schema-bundle-publication.md) |
| Reference examples | Implemented as two compact learning examples and 6 complete project sets containing 109 schema-backed manifests | [Examples](examples/), [Examples Guide](examples/README.md) |
| Structural validation | Unified Node-based repository validation is implemented for schema and YAML syntax, manifest discovery and kind coverage, schema compilation, and all maintained examples; focused negative and model-boundary checks remain separate | `npm run validate`, `npm run negative-schema-fixtures`, [Validation](docs/validation.md) |
| Core Profile | Implemented for minimum Project and participant slots, optional module qualifiers, dependency closure, and fail-closed omission | `npm run core-profile-smoke`, [Core Profile](docs/core-profile.md), [Profile Definition](profiles/core.yaml) |
| Manifest discovery | Implemented for explicit local files, Project source hints, bounded Project filename selection, conservative cardinality, and multiple unique workflows | `npm run manifest-discovery-smoke`, [Manifest Discovery](docs/manifest-discovery.md) |
| Typed reference primitives | Implemented for shared structural shapes and lexical boundaries | `npm run typed-reference-schema-smoke`, [Typed References](docs/typed-references.md) |
| Approval gate targets | Implemented as closed typed target kinds with exact semantic resolution | `npm run approval-gate-target-schema-smoke`, [Approval Gate Targets](docs/approval-gate-targets.md) |
| Work reference namespaces | Implemented for workflow-scoped steps and assembly-scoped task artifacts | `npm run work-reference-namespace-smoke`, [Work Reference Namespaces](docs/work-reference-namespaces.md) |
| Provider feature vocabulary | Implemented as closed model support signals separate from action capabilities | `npm run provider-feature-schema-smoke`, [Provider Features](docs/provider-features.md) |
| Provider constraint vocabulary | Implemented as structured candidate eligibility fields with legacy migration | `npm run provider-constraint-schema-smoke`, [Provider Constraints](docs/provider-constraints.md) |
| GitHub extension draft | Implemented as an offline repository/review policy profile and focused checks; no live integration | `npm run github-extension-smoke`, [GitHub Extension Draft](extensions/github/README.md) |
| MCP extension draft | Implemented as an offline policy profile and focused schema checks; no live integration | `npm run mcp-extension-smoke`, [MCP Extension Draft](extensions/mcp/README.md) |
| A2A extension draft | Implemented as an offline external-agent/task/artifact policy profile; no live integration | `npm run a2a-extension-smoke`, [A2A Extension Draft](extensions/a2a/README.md), [MCP And A2A Boundaries](docs/mcp-a2a-boundaries.md) |
| Extension registry model | `0.1-draft` and `0.2-draft` metadata, exact profile pins, lifecycle/history checks and offline compatibility fixtures | `npm run extension-registry-smoke`, [Extension Registry Model](docs/extension-registry.md) |
| Event interoperability | Specified as CloudEvents and OpenTelemetry EventRecord mappings; no exporter or transport | [Event Interoperability](docs/event-interoperability.md), [Event Model](docs/events.md) |
| Conformance claim format | Implemented as a standalone schema, profile-qualified YAML and Markdown templates, and 37 cataloged claim-format cases; a revision-pinned repository-validator statement remains draft and partial, not an `NF-CLI` claim | `npm run conformance-claim-smoke`, [Conformance Fixtures](fixtures/conformance/), [Draft Validator Statement](conformance/REPOSITORY-VALIDATOR-CLAIM.md), [Conformance Claims](docs/conformance-claims.md) |
| Candidate readiness record | Standalone `0.1` schema/template with milestone-specific source and evidence bindings | `npm run candidate-readiness-smoke`, [0.1 Readiness Checklist](docs/readiness-checklist.md), [Release Evidence](release/README.md) |
| Current milestone | Published `v1.0.0` stable core source, static validation and bounded Project + AgentSet migration with exact rollback | [Publication Verification](https://github.com/iwizy/NexFlow/releases/tag/v1.0.0), [Changelog](CHANGELOG.md), [Release Reviews](release/README.md), [Roadmap](docs/roadmap.md) |
| Interoperability comparison | Reference/Python comparison recorded on all 447 case IDs: 141 shared cases, 136 exact matches, 5 retained differences; 306 outside common support | [Comparison report](docs/0.8/interoperability-comparison.md), [dispositions](docs/0.8/interoperability-resolution.md), [version decision](docs/0.8/version-decision.md) |
| Semantic reference checks | Partial repository smoke coverage | `npm run semantic-smoke`, [Validation](docs/validation.md) |
| Governance and RFC process | Implemented in documentation | [Governance](docs/governance.md), [RFCs](rfcs/README.md) |
| Foundational model changes | ActorSet, compact AgentSet, and authoritative unique-active-definition slices implemented; RFCs remain Draft | [Actor Model](docs/actor-model.md), [Effective Agent Configuration](docs/effective-agent-configuration.md), [Foundational Model Review](rfcs/reviews/2026-07-foundational-model-review.md) |
| Human override policy | Structured fail-closed manifest model implemented; runtime enforcement absent | [Human Override](docs/human-override.md), [RFC-0017](rfcs/RFC-0017-human-override.md) |
| Credential handling policy | Structured fail-closed manifest model and focused checks implemented; credential broker, values, and runtime mediation absent | `npm run credential-handling-schema-smoke`, [Credential Handling](docs/credential-handling.md) |
| Threat model | Current repository and conditional future-runtime trust boundaries, attacker stories, mitigations, assumptions, and severity calibration documented; not a vulnerability report or runtime claim | [Threat Model](docs/threat-model.md), [Security Policy](SECURITY.md) |
| Runtime architecture decision | Accepted TypeScript/layout B with a bounded source-only fixture host in v0.6.0 | [RFC-0025](rfcs/RFC-0025-reference-implementation-architecture.md), [Exact decision](evaluation/architecture/revised/decision.json), [Runtime Options](docs/runtime-options.md) |
| Runtime language candidates | Four independent Experimental prototypes; TypeScript/Python qualify in the current evaluation scope, while current Rust/Go fail Windows confinement. Original failed reports remain historical evidence | [Evaluation Packet](evaluation/README.md), [Current measurements](evaluation/measurement-qualification/README.md), [Feature Status Registry](docs/feature-status-registry.md) |
| Reference CLI | Published `0.5.0-alpha.1`: validate/inspect/static graph, help/version, fixed schemas and preview JSON; init deferred, complete extension and runtime checks `not-run` | [Source Preview](docs/reference-cli-preview.md), [0.5 CLI Contract](docs/0.5-cli-contract.md), [Reference CLI](docs/reference-cli.md), [Alpha Preparation Checkpoint](docs/0.4-alpha-checkpoint.md), [0.5 Beta Readiness Checklist](docs/0.5-beta-readiness-checklist.md), [Beta Preparation Checkpoint](docs/0.5-beta-checkpoint.md), [CLI Release Dry Run](docs/cli-release-dry-run.md), [CLI And Runtime Responsibility Boundary](docs/cli-runtime-boundary.md), [RFC-0011](rfcs/RFC-0011-reference-cli-scope.md) |
| Reference validation library | Separate pure TypeScript package, bundled production closure and root-bound CLI read adapter; published `0.5.0-alpha.1` archives with API/install/security/native evidence and partial validation coverage | [Library Scope And Qualification](docs/reference-validation-library.md), [Package API](packages/validation/README.md), [CLI And Adapter](packages/cli/README.md) |
| Repository CLI prototype | Experimental local discovery, JSON Schema validation, declared inspection, static graphing, bounded starter initialization, versioned JSON output, executable no-runtime guardrails, cataloged fixtures, and dedicated CI; not a reference CLI alpha, language decision, operating-system sandbox, or `NF-CLI` claim | `npm run cli-prototype -- --help`, `npm run cli-no-runtime-guardrails-smoke`, `npm run cli-fixture-smoke`, [CLI Workflow](.github/workflows/cli-smoke.yml), [Prototype Scope](docs/cli-prototype.md), [JSON Diagnostics](docs/cli-diagnostics.md), [Declared Inspection](docs/cli-inspection.md), [Static Graph](docs/cli-graph.md), [Starter Initialization](docs/cli-init.md) |
| Runtime and provider execution | Source-only host supports one synthetic offline fixture; live provider operations remain deferred | [Architecture](docs/architecture.md), [Runtime Options](docs/runtime-options.md) |
| Live integrations and extension loading | Not implemented | [Compatibility Matrix](docs/compatibility-matrix.md) |

Today, NexFlow can be used to author and review declarative team manifests,
validate the maintained examples structurally, and run limited cross-manifest
reference checks. It cannot execute tasks, call model providers, enforce policy,
load extensions, or orchestrate workflows.

Start with the [Adopter Guide](docs/adopter-guide.md) to choose a small pilot,
create your own manifests, validate the selected project, and record evidence
and implementation limits.

The [revision-bound decision](evaluation/architecture/revised/decision.json)
adopts TypeScript and separately owned static/host packages in RFC-0025. The
current delivery scope is unsigned evaluation source with external Node;
project signing/notarization and trusted public product delivery are unperformed.
Runtime implementation and product release require their own authorized work.

A disposable repository CLI prototype exercises local discovery and structural
validation using existing maintenance dependencies. Try
`npm run cli-prototype -- validate --root examples/minimal-team` to check a
selected assembly. It is not an accepted architecture candidate or a released
`nexflow` command; `npm run validate` remains the repository-wide schema and
example check. Neither command performs full semantic validation.

To see declarations and selected references, run
`node scripts/cli-prototype.mjs inspect --root examples/minimal-team`.
This [declared-only view](docs/cli-inspection.md) checks schemas first, but does
not resolve references, compute effective configuration, or expose prompt bodies.

To derive nodes and selected reference edges from the same bounded inventory,
run `node scripts/cli-prototype.mjs graph --root examples/minimal-team`. The
[static graph](docs/cli-graph.md) labels unresolved and ambiguous targets but
does not infer execution order, runtime state, or authority.

To create a minimal human-led starter in an existing directory, run
`node scripts/cli-prototype.mjs init --root path/to/project --id my-project`.
The [bounded initializer](docs/cli-init.md) creates three provider-neutral
manifests, skips exact matches, and refuses conflicting target files without an
overwrite mode.

For machine consumers, use
`node scripts/cli-prototype.mjs validate --root examples/minimal-team --format json`.
The [experimental JSON contract](docs/cli-diagnostics.md) reports codes, safe
locations, check states, and failure status without executing manifests.

See the [Compatibility Matrix](docs/compatibility-matrix.md) for the exact tested
artifact pairing and the [0.1 Readiness Checklist](docs/readiness-checklist.md)
for the evidence criteria used to publish `v0.1.0`. `Specified`, `Partial`, and
`Implemented` are distinct support claims; documented future behavior is not an
implementation claim.

For the installable first alpha, use the [portable quick start](docs/reference-cli-installation.md)
and [compatibility/support guide](docs/reference-cli-compatibility.md). Its release
review remains separate from the historical prototype commands above.

## Repository History Note

This repository was recreated on June 23, 2026 after personal files were accidentally committed during early bootstrapping.

The repository history was sanitized and republished with original commit author dates preserved where possible. Old pull request links from the previous repository instance should be considered obsolete.

No project specification content was intentionally removed as part of this cleanup.

## Problem

Software teams increasingly include humans, AI agents, CI systems, external tools, and automation services. Today, every tool describes agents, prompts, skills, memory, permissions, context, tasks, and workflow state differently.

That fragmentation makes it difficult to:

- audit what an agent is allowed to do
- understand which context sources are available
- coordinate work across tools
- hand work from one actor to another
- enforce approval gates
- preserve human authority
- compare or migrate between providers and runtimes

## Solution

NexFlow defines a common declarative layer for AI developer teams:

- **Team Structure as Code** for typed human, agent, automation, service, and authority identities, roles, responsibilities, and skills
- **Agent Definition as Code** for authoritative versioned behavior requests assembled from models, prompts, retrieval, permissions, memory, autonomy, and extensions
- **Workflow as Code** for tasks, dependencies, handoffs, and approvals
- **Context as Code** for repositories, docs, issue trackers, design systems, and knowledge bases
- **Permission as Code** for capabilities, access, and dangerous actions
- **Human Control as Code** for fail-closed pause, stop, revocation, and approval-gated resume
- **Memory as Code** for retention, ownership, visibility, and allowed consumers
- **Model Profile as Code** for provider-neutral model selection, constraints, fallback, and audit expectations
- **Prompt Set as Code** for prompt revisions, source references, ownership, safety review, and compatibility impact
- **Retrieval Profile as Code** for context sources, index versions, chunking, freshness, citations, and audit expectations
- **Integration as Code** for provider-neutral extensions

The goal is to make AI-assisted software delivery inspectable before anything runs.

## Core Concepts

- **Core Profile**: the minimum Project and participant assembly, with optional modules that become required when claimed or referenced.
- **Project**: the repository, product, or workstream governed by NexFlow manifests.
- **Team**: humans, agents, automation systems, and review authorities.
- **Actor**: a first-class human, agent, automation, service, or authority identity participating in project work.
- **Agent**: a stable AI identity with a role, responsibilities, and skills; versioned behavior belongs to agent definitions.
- **Agent Assembly**: the read-only inspection projection of an Effective Agent Configuration, including selected behavior, constraints, provenance, and blockers.
- **Agent Definition**: a versioned behavioral release; the unique unscoped active definition is authoritative for requested behavior but grants no access.
- **Capability**: something an actor can technically do, such as `read_repository` or `create_pull_request`.
- **Permission**: a policy rule with an `allow`, `deny`, or `approval_required` effect for capabilities.
- **Human Override**: a fail-closed project policy for human-controlled pause, stop, cancellation, blocking, revocation, and approval-gated resume.
- **Credential Reference**: a non-secret project-local requirement handle that a future runtime may bind through an external broker after independent authorization.
- **Context Source**: a repository, docs system, issue tracker, design file, web source, MCP server, or custom data source.
- **Memory Scope**: a declared retention and visibility boundary for remembered information.
- **Model Profile**: a provider-neutral model selection profile with pinned, floating, or policy-based selection and audit expectations.
- **Provider Feature**: a model support signal that is separate from project action capabilities and permissions.
- **Provider Constraint**: a provider-side eligibility fact or policy boundary
  that must be intersected with model-profile requirements and project policy.
- **Provider Adapter**: a future bounded translator for one host-selected and
  authorized provider invocation; it does not own selection, fallback, or tool
  execution.
- **Prompt Set**: versioned prompt material with source references, revisions, safety review, compatibility impact, and audit expectations.
- **Retrieval Profile**: versioned retrieval expectations for context sources, indexes, chunking, freshness, citations, sensitivity, and audit.
- **Workflow**: an ordered or event-driven set of tasks, dependencies, gates, and handoffs.
- **Handoff**: a structured transfer of responsibility between actors.
- **Event**: an auditable state transition such as `task.completed` or `review.requested`.
- **Audit Record**: an event instance accepted for durable review under an
  explicit storage policy; persistence does not authorize the recorded action.
- **Extension**: a namespaced integration surface for tools and protocols such as GitHub, Linear, Figma, Slack, MCP, A2A, or custom systems.

The experimental [`io.nexflow.mcp`](extensions/mcp/README.md) and
[`io.nexflow.a2a`](extensions/a2a/README.md) profiles specify policy boundaries
only. No MCP or A2A client, server, protocol binding, or live integration is
implemented. See [MCP And A2A Boundaries](docs/mcp-a2a-boundaries.md).

The experimental [Issue Tracker Extension Draft](extensions/issue-tracker/README.md)
adds a provider-neutral policy map for external issues, comments, and state
transitions. It includes offline validation evidence, not a live adapter or
task synchronization.

See [Concepts](docs/concepts.md) for the full domain model and [Glossary](docs/glossary.md) for quick terminology reference.

## Manifest Example

```yaml
specVersion: "0.1"
kind: ActorSet
metadata:
  project: nexflow-example
actors:
  - id: human-maintainer
    kind: human
    displayName: Human Maintainer
    description: Final human authority for accepted project changes.
    roles:
      - maintainer
    responsibilities:
      - Review proposed changes.
  - id: docs-architect
    kind: agent
    displayName: Documentation Architect
    description: AI participant that maintains specification clarity.
    roles:
      - technical_writer
    responsibilities:
      - Keep docs, schemas, and examples aligned.
      - Flag behavior that is not represented in the specification.
    skills:
      - specification_writing
      - schema_review
    agentRef:
      kind: agent
      id: docs-architect
```

## Architecture

```mermaid
flowchart TD
  H["Humans"] --> M["NexFlow Manifests"]
  A["AI Agents"] --> M
  CI["Automation Systems"] --> M
  M --> V["Validation"]
  M --> P["Policy and Approval Gates"]
  M --> C["Context Model"]
  M --> W["Workflow Model"]
  M --> E["Event Model"]
  W --> R["Future Runtime"]
  P --> R
  C --> R
  E --> R
  R -. planned .-> X["Providers and Integrations"]
```

NexFlow is intentionally split into layers:

1. **Specification**: stable language-independent model and manifest semantics.
2. **Schemas**: practical JSON Schemas for validation.
3. **Examples**: reference teams and workflows.
4. **Validation tooling**: repository checks, experimental prototypes and the
   separate reference validation library with its read-only workspace adapter.
5. **Runtime**: future implementation that interprets the manifests.
6. **Products**: possible future desktop, cloud, and hosted orchestration layers.

## Repository Map

Use the [Documentation Index](docs/index.md) for goal-based reading paths and
the complete documentation catalog.

| Area | Entry Point | Purpose |
| --- | --- | --- |
| Specification | [Documentation Index](docs/index.md) | Core models, safety boundaries, process, compatibility, and implementation guidance. |
| Schemas and profiles | [Schema Guide](schemas/README.md), [profiles/](profiles/) | Structural manifest contracts and machine-readable authoring profiles. |
| Examples | [Examples Guide](examples/README.md) | Compact learning projects and complete reference team configurations. |
| Extensions | [Extension Profiles](extensions/README.md) | Maintained policy profiles for non-core integration behavior. |
| Validation evidence | [Fixtures Guide](fixtures/README.md) | Focused positive and negative inputs with expected outcomes and owning checks. |
| Reference tooling source | [Validation Library](packages/validation/README.md), [Source CLI And Adapter](packages/cli/README.md), [Installable Candidate](docs/reference-package-candidate.md) | Unreleased library/CLI and offline package candidate; artifact security, native lifecycle and release remain separate. |
| Design proposals | [RFC Index](rfcs/README.md) | Proposal lifecycle, draft RFCs, reviews, and recorded decisions. |
| Conformance | [Conformance Templates](conformance/README.md) | Support-claim schema, templates, fixtures, and publication workflow. |
| Releases | [Release Evidence Guide](release/README.md), [Changelog](CHANGELOG.md) | Candidate decision records, release evidence, and unreleased changes. |
| Contribution and security | [Contributing](CONTRIBUTING.md), [Security Policy](SECURITY.md) | Change workflow, required checks, and reporting policy. |
| Reference package build tool | [Isolated build npm](docs/build-npm-toolchain.md) | Pinned private security overlay and current qualification; published archives stay unchanged. |

## Specification Guide

| Need | Start Here |
| --- | --- |
| Understand the vocabulary | [Concepts](docs/concepts.md), [Glossary](docs/glossary.md) |
| Adopt NexFlow in a project | [Adopter Guide](docs/adopter-guide.md), [Core Profile](docs/core-profile.md), [Examples Guide](examples/README.md) |
| Onboard with the smallest useful project | [Minimal Team](examples/minimal-team/), [Core Profile](docs/core-profile.md) |
| Start with the minimum project shape | [Core Profile](docs/core-profile.md), [Manifest Reference](docs/manifest-reference.md) |
| Discover one logical project assembly | [Manifest Discovery](docs/manifest-discovery.md), [Core Profile](docs/core-profile.md), [Validation](docs/validation.md) |
| Model participant identity | [Actor Model](docs/actor-model.md), [Actor Model Migration](docs/actor-model-migration.md) |
| Plan or review a migration | [Migration Guide](docs/migration-guide.md), [Compatibility](docs/compatibility.md), [Versioning](docs/versioning.md), [Compatibility Matrix](docs/compatibility-matrix.md) |
| Model resource references | [Typed References](docs/typed-references.md), [Approval Gate Targets](docs/approval-gate-targets.md), [Work Reference Namespaces](docs/work-reference-namespaces.md), [Semantic Reference Inventory](docs/semantic-reference-inventory.md), [Manifest Reference](docs/manifest-reference.md) |
| See every manifest shape | [Manifest Reference](docs/manifest-reference.md) |
| Understand safety boundaries | [Security Model](docs/security-model.md), [Human Override](docs/human-override.md), [Credential Handling](docs/credential-handling.md), [Network Access Policy](docs/network-access-policy.md), [Approval Gates](docs/approval-gates.md) |
| Version and select agent behavior | [Effective Agent Configuration](docs/effective-agent-configuration.md), [Agent Assembly](docs/agent-assembly.md), [Agent Definitions](docs/agent-definitions.md), [Versioning](docs/versioning.md), [Event Model](docs/events.md) |
| Model what agents can and may do | [Capability Model](docs/capability-model.md), [Autonomy Model](docs/autonomy-model.md) |
| Model what agents may know or retain | [Context Model](docs/context-model.md), [Memory Model](docs/memory-model.md) |
| Model provider-neutral model selection | [Model Profiles](docs/model-profiles.md), [Provider Abstraction](docs/provider-abstraction.md), [Provider Features](docs/provider-features.md), [Provider Constraints](docs/provider-constraints.md), [Provider Adapter Boundary](docs/provider-adapter-boundary.md), [Versioning](docs/versioning.md) |
| Model prompt revisions and safety review | [Prompt Sets](docs/prompt-sets.md), [Versioning](docs/versioning.md), [Event Model](docs/events.md) |
| Model retrieval, freshness, and citations | [Retrieval Profiles](docs/retrieval-profiles.md), [Context Model](docs/context-model.md), [Event Model](docs/events.md) |
| Model event evidence and audit storage | [Event Model](docs/events.md), [Event And Audit Storage Boundary](docs/event-audit-storage-boundary.md), [Event Interoperability](docs/event-interoperability.md), [Conformance](docs/conformance.md) |
| Separate validation tooling from runtime execution | [CLI And Runtime Responsibility Boundary](docs/cli-runtime-boundary.md), [Validation](docs/validation.md), [Runtime Options](docs/runtime-options.md), [Conformance](docs/conformance.md) |
| Validate manifests | [Examples Validation Walkthrough](docs/examples-validation-walkthrough.md), [Validation](docs/validation.md), [Diagnostic Code Catalog](docs/diagnostic-code-catalog.md), [Semantic Reference Inventory](docs/semantic-reference-inventory.md), [Schema Guide](schemas/README.md), [Conformance](docs/conformance.md), [Compatibility Matrix](docs/compatibility-matrix.md) |
| Publish a support claim | [Conformance Claims](docs/conformance-claims.md), [Claim Templates](conformance/README.md), [Compatibility Matrix](docs/compatibility-matrix.md) |
| Extend or integrate NexFlow | [Extension Profiles](extensions/README.md), [Extension Model](docs/extensions.md), [Extension Registry Model](docs/extension-registry.md), [Extension Loading Boundary](docs/extension-loading-boundary.md), [GitHub Extension Draft](extensions/github/README.md), [MCP And A2A Boundaries](docs/mcp-a2a-boundaries.md), [MCP Extension Draft](extensions/mcp/README.md), [A2A Extension Draft](extensions/a2a/README.md), [Integrations](docs/integrations.md), [Provider Abstraction](docs/provider-abstraction.md) |
| Review the `v0.1.0` release boundary and evidence | [0.1 Candidate Scope](docs/0.1-scope.md), [0.1 Readiness Checklist](docs/readiness-checklist.md), [Compatibility Matrix](docs/compatibility-matrix.md) |
| Review possible `0.5` tooling beta readiness | [0.5 Beta Readiness Checklist](docs/0.5-beta-readiness-checklist.md), [Alpha Preparation Checkpoint](docs/0.4-alpha-checkpoint.md), [CLI Release Dry Run](docs/cli-release-dry-run.md), [Release Plan](docs/release-plan.md) |
| Review future implementation choices | [Runtime Options](docs/runtime-options.md), [Runtime Language Evaluation Matrix](docs/language-evaluation-matrix.md), [Runtime Architecture Decision Review](rfcs/reviews/runtime-architecture-decision-review.md), [Roadmap](docs/roadmap.md), [Release Plan](docs/release-plan.md) |

## Roadmap

The current priorities are:

1. Preserve the published `0.1` through `0.4` milestones and their exact evidence.
   NF-103 is complete; the [0.4 publication receipt](release/0.4-publication.md)
   records the source/decision/evidence release.
2. Use NF-105's [separate validation library](docs/reference-validation-library.md)
   and NF-106's [source commands](docs/reference-cli-preview.md) for `validate`,
   `inspect`, static `graph`, help and version under
   the [adopted 0.5 contract](docs/0.5-cli-contract.md). `init` is deferred for
   this preview; the historical prototype's initializer remains experimental.
3. Package the exact CLI/library pair and fixed schemas, then qualify its actual
   dependencies, security boundaries and native installation/update/rollback
   behavior. Source checks and old evaluation artifacts do not replace that work.
4. Complete the candidate-bound release review, compatibility and support
   decisions before a separately authorized preview publication. Use the
   [Release Plan](docs/release-plan.md) and
   [0.5 readiness checklist](docs/0.5-beta-readiness-checklist.md); preparation
   does not establish beta readiness or a public CLI release.
5. Explore a runtime prototype only after its permission, approval, credential,
   network, extension, and audit boundaries are specified.

See [Roadmap](docs/roadmap.md), [Release Plan](docs/release-plan.md),
[0.1 Candidate Scope](docs/0.1-scope.md),
[0.1 Readiness Checklist](docs/readiness-checklist.md), and the
[Foundational Model Review](rfcs/reviews/2026-07-foundational-model-review.md).

## Governance Summary

NexFlow uses an RFC process for material changes. Breaking changes require migration notes, compatibility impact, and review by maintainers. Runtime implementations must not introduce behavior that is absent from the specification.

See [Governance](docs/governance.md) and [RFCs](rfcs/README.md).

## Known Limitations

- `specVersion: "0.1"` is pre-`1.0`; fields and semantics may change with
  documented compatibility and migration guidance.
- The current schemas validate useful structure, not complete cross-manifest
  meaning, policy correctness, graph safety, or runtime enforceability.
- Legacy semantic checks cover selected invariants. Separate 1.0 static libraries
  qualify exact declared references/graphs/authority; retained unsupported cases
  prevent a blanket full `NF-SEMANTIC` or enforcing-runtime claim.
- Minimal Team intentionally stops at Project, ActorSet, and compact AgentSet.
  Active-definition authority is demonstrated by focused checks and
  documentation; the six complete examples retain draft definitions and cannot
  produce a normal selected effective configuration.
- Six maintained examples use the legacy 16-manifest participant inventory;
  Minimal Team is the reduced maintained ActorSet migration and Core Profile
  onboarding path.
- Discovery is limited to explicit local files and Project source hints;
  directory scans, general indexes, bundles, remote sources, workflow selection,
  and runtime loading are not implemented.
- Schema bundle publication is specified, but no independently versioned
  artifact or package exists. Use a repository release, tag, or commit to
  identify a reproducible schema snapshot.
- Draft RFCs may describe behavior that has not yet been incorporated into the
  manifest reference, schemas, examples, or compatibility contract.
- The unsigned reference CLI developer preview is published with bounded
  validation/install evidence. Stable production CLI support, an enforcing
  runtime, provider adapter, executable extension loader, live integration,
  workflow orchestration and deployment support remain unavailable.
  The `0.5` beta checklist is preparation, not a release decision or
  support claim.
- GitHub, MCP, and A2A profiles are offline policy maps. They do not discover endpoints,
  negotiate protocol versions, authenticate, invoke tools or remote agents,
  read or mutate live repositories, synchronize task state, import artifacts,
  stream, or receive callbacks.
- Security and approval requirements constrain future implementations, but this
  repository does not enforce them at runtime.
- Human override manifests describe required pause, stop, revocation, resume,
  and audit behavior but do not interrupt processes or authenticate people.

## FAQ

**Is NexFlow an agent?**  
No. NexFlow describes agents and workflows.

**Does NexFlow call LLM providers?**  
No. Provider abstraction is specified, but no provider integration is implemented.

**Can this work without a runtime?**  
Yes. Teams can use NexFlow manifests as auditable documentation, planning artifacts, and reviewable policy.

**Why YAML?**  
YAML is readable in repositories and familiar to software teams. JSON compatibility is preserved through schemas.

**Which license does NexFlow use?**  
MIT during the current specification-first phase. The project has documented
the Apache-2.0 patent tradeoff and the events that require a future license
review in [Licensing And Patent Rationale](docs/licensing-and-patent-rationale.md).

## Contributing

Start with [CONTRIBUTING.md](CONTRIBUTING.md). Maintainers should also follow
the [Maintainer Guide](docs/maintainer-guide.md). Changes that alter the model,
manifests, schemas, or compatibility expectations should go through the RFC
process.

## License

NexFlow is licensed under the [MIT License](LICENSE). See
[Licensing And Patent Rationale](docs/licensing-and-patent-rationale.md) for the
current decision and mandatory review triggers.
