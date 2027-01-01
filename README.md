# NexFlow

![Spec Version](https://img.shields.io/badge/spec-1.0--accepted-blue)
![Release](https://img.shields.io/github/v/release/iwizy/NexFlow)
![Status](https://img.shields.io/badge/status-specification--first-blue)
![Runtime](https://img.shields.io/badge/runtime-offline%20prototype-lightgrey)
![Provider Neutral](https://img.shields.io/badge/provider-neutral-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
[![XERJ Corpus Hub contributor](https://hub.xerj.org/contributors/iwizy/badge.svg)](https://hub.xerj.org/contributors/iwizy)

**Describe a development team in YAML and check who is responsible for what.**
NexFlow connects people, agents and approval rules across files. The checks
below read declarations locally. They never run the agent or grant approval.

## Five-minute quick start

In this 1.0 example, a documentation agent drafts changes. A human named `reviewer` is responsible
for them. Can you spot a typo in a maintainer ID before the team relies on it?

**Use the local 0.5.0-alpha.2 candidate.** You need Git, exactly Node.js
**26.15.0**, a POSIX shell, system tar and network access for the clone and
locked build tools. Start in an empty directory. The pinned checkout below
contains the [installer and example](tooling/quick-start/README.md) with
the repaired build tool. Follow the commands on this page throughout.

```sh
git clone https://github.com/iwizy/NexFlow.git
git -C NexFlow checkout --detach 2bf5108cecdbd40da0469111388cd40d19982d1e
node NexFlow/tooling/quick-start/install.mjs
cd nexflow-demo
./node_modules/.bin/nexflow validate --semantic --root team
```

The installer builds from source, verifies the local CLI archive and installs
it offline in a new `nexflow-demo` next to the clone. There is no global install.
Look for these last two lines.

```text
NexFlow validate --semantic: passed-scoped (exit 0).
Static declarations only. No execution is authorized.
```

Open `team/project.yaml` in the demo. Under `maintainers`, change only
`- id: reviewer` to `- id: missing-reviewer`. Keep the human declaration
in [actors.yaml](tooling/quick-start/team/actors.yaml) unchanged.

```sh
./node_modules/.bin/nexflow validate --semantic --root team
```

Expect exit **1** and `NF-REFERENCE-MISSING` in `project.yaml` at
`/project/maintainers/0/id`. The first maintainer points to nobody.
Plain `validate` still accepts the shape. Restore `- id: reviewer` and
repeat the same command. Expect `passed-scoped` and exit **0** again.

To trace a denied capability or context source, try the candidate's
[two single-agent examples](tooling/assembly/README.md). The read-only
`assembly` command explains declared restrictions and pending approvals.

Use the [consumer CI example](tooling/consumer-ci/README.md) to check a team in a pull request.

For a separate read-only check of human reviews on an exact PR revision,
see the experimental [PR approval checker](tooling/pr-approval/README.md).
It requires a trusted project mapping and explicit network access.

## Choose a version

Current source release: [**`v1.0.0`**](https://github.com/iwizy/NexFlow/releases/tag/v1.0.0).

| What you have | What to use |
| --- | --- |
| Published source v1.0.0 | [Source reader](docs/adopter-guide.md#released-source) on Node 26.15.0. Read 1.0 or retained 0.1. The source command checks schemas and assembly. |
| Published CLI and library 0.5.0-alpha.1 | [GitHub preview archives](docs/reference-cli-installation.md) on Node 26.13.1 for 0.1 only. |
| Unreleased CLI and library 0.5.0-alpha.2 | [Local build](docs/reference-package-candidate.md) on Node 26.15.0. One dialect per project. Optional [semantic checks](tooling/reference/semantics.md) cover selected 1.0 declarations. |

Continue with the [Adopter Guide](docs/adopter-guide.md), [1.0 contracts and evidence](docs/1.0/README.md)
or [support matrix](docs/compatibility-matrix.md). The [offline prototype](prototype/README.md)
uses synthetic fixtures. Live orchestration and policy enforcement remain outside this scope.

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

## Legacy Manifest Example · 0.1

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
| Reference tooling source | [Validation Library](packages/validation/README.md), [Source CLI And Adapter](packages/cli/README.md), [Installable Candidate](docs/reference-package-candidate.md) | Published preview source and a separate local candidate. |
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
| Onboard with the smallest useful project | [1.0 team](tooling/quick-start/README.md), [0.1 Minimal Team](examples/minimal-team/) |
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

See the [roadmap](docs/roadmap.md), [release plan](docs/release-plan.md)
and [feature status registry](docs/feature-status-registry.md). Historical
[validation](docs/0.2-validation-checkpoint.md) and
[beta preparation](docs/0.5-beta-checkpoint.md) checkpoints are preserved
in the [release history](release/README.md).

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
  onboarding path. This checkout also supports [preparing and restoring
  Minimal Team](docs/1.0/actor-migration.md) from source.
- Discovery is limited to explicit local files and Project source hints;
  directory scans, general indexes, bundles, remote sources, workflow selection,
  and runtime loading are not implemented.
- This checkout builds an [offline 1.0 schema candidate](docs/1.0/offline-schemas.md).
  No independent artifact is published. [Manifest bundles](docs/manifest-bundle-review.md)
  remain a separate draft proposal.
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
