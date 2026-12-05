# NexFlow Schemas

The [accepted 1.0 contract](../rfcs/RFC-0027-stable-core-contracts.md) selects future versioned schema IDs and preserves this exact 0.1 schema baseline. No 1.0 schemas or dual-dialect reader are supplied here yet; see the [adoption and remaining work](../rfcs/reviews/2026-12-05-stable-core-adoption.md).

This directory contains draft JSON Schemas for NexFlow manifests.

The schemas are practical validation aids. They are not a complete formal semantics for NexFlow.

Agent Assembly has no schema in this directory because it is a derived
inspection projection, not an authored manifest. A future standardized
machine-readable inspection format would require its own compatibility and
conformance contract.

See [Schema Design Notes](../docs/schema-design-notes.md) for the design rationale, strictness boundaries, extension flexibility, and non-goals behind these schemas.

## Schema Evidence Map

| Resource | Use it for |
| --- | --- |
| [Validation](../docs/validation.md) | Commands, validation layers, diagnostics, and known limits. |
| [Diagnostic Code Catalog](../docs/diagnostic-code-catalog.md) | Draft diagnostic families, severities, suggested messages, remediation, and code status. |
| [Fixtures Guide](../fixtures/README.md) | Focused positive and negative validation evidence. |
| [Examples Guide](../examples/README.md) | Complete reference manifest sets that should validate successfully. |
| [Conformance](../docs/conformance.md) | Requirements for evidence-backed schema and semantic support claims. |
| [Compatibility Matrix](../docs/compatibility-matrix.md) | Current support across schemas, examples, validators, and planned tooling. |
| [Schema Bundle Publication](../docs/schema-bundle-publication.md) | Proposed language-neutral artifact layout, index, integrity, versioning, publication, and consumer verification contract. |

Schemas define structural contracts. Examples demonstrate recommended
composition, fixtures isolate validation boundaries, and conformance claims
must cite evidence without extending what that evidence proves.

See the [Semantic Reference Inventory](../docs/semantic-reference-inventory.md)
for target namespaces, validator priorities, current smoke coverage, and
reference fields that remain unsafe to resolve generically.

See [Typed References](../docs/typed-references.md) for the shared reference
definitions, lexical rules, field-contract categories, migration forms, and
validation boundary.

See [Work Reference Namespaces](../docs/work-reference-namespaces.md) for the
semantic uniqueness and exact lookup rules applied to workflow steps and task
artifacts.

The Core Profile is a non-manifest specification asset under `profiles/`.
Its standalone schema intentionally lives beside the profile definition so it
is not counted as another project manifest kind. See
[Core Profile](../docs/core-profile.md).

Versioned extension policy profiles and their schemas live under `extensions/`
for the same reason. Current experimental profiles cover
[MCP](../extensions/mcp/README.md) and [A2A](../extensions/a2a/README.md).

Standalone release evidence formats and their schemas live under `release/`.
They validate repository release records, not authored NexFlow project
manifests, and are not counted as manifest kinds. See
[Release Evidence](../release/README.md).

## Current Scope

The schemas currently target `specVersion: "0.1"` and use JSON Schema draft 2020-12.

No independent schema bundle or package is published. The
[Schema Bundle Publication](../docs/schema-bundle-publication.md) contract
defines how a future one-version, checksummed, immutable artifact should be
assembled and verified without conflating schema distribution with manifest
bundling or runtime packaging.

| Schema | Manifest `kind` | Purpose |
| --- | --- | --- |
| `project.schema.json` | `Project` | Project identity, policies including structured credential handling, network access, and human override, maintainers, approval gates, optional source hints, and singular or plural Workflow sources. |
| `actors.schema.json` | `ActorSet` | First-class human, agent, automation, service, and authority identity with kind-specific typed relationships. |
| `agents.schema.json` | `AgentSet` | Stable AI identity, with deprecated behavior fields and legacy mixed-participant compatibility during migration. |
| `agent-definitions.schema.json` | `AgentDefinitionSet` | Versioned agent behavioral releases with complete reviewed active-definition requirements and component references. |
| `workflow.schema.json` | `Workflow` | Workflow stages, steps, dependencies, gates, and emitted events. |
| `tasks.schema.json` | `TaskSet` | Tasks, owners, dependencies, artifacts, required capabilities, and acceptance criteria. |
| `handoffs.schema.json` | `HandoffSet` | Responsibility transfers between actors. |
| `permissions.schema.json` | `PermissionSet` | Allow, deny, and approval-required rules for capabilities. |
| `capabilities.schema.json` | `CapabilitySet` | Capability vocabulary, categories, risk levels, and audit guidance. |
| `context.schema.json` | `ContextSet` | Context sources, access modes, classifications, freshness, web boundaries, and fail-closed MCP surface metadata. |
| `memory.schema.json` | `MemorySet` | Memory scopes, retention, ownership, visibility, sensitivity, consumers, writers, update modes, audit events, and promotion boundaries. |
| `providers.schema.json` | `ProviderSet` | Provider abstractions, features, structured eligibility constraints, legacy migration, and optional explainability hints. |
| `model-profiles.schema.json` | `ModelProfileSet` | Provider-neutral model profiles, selection modes, constraints, fallback rules, review triggers, and audit expectations. |
| `prompt-sets.schema.json` | `PromptSet` | Versioned prompt material, prompt revisions, source references, safety review status, compatibility impact, and audit expectations. |
| `retrieval-profiles.schema.json` | `RetrievalProfileSet` | Retrieval profiles for context source selection, index versions, chunking, freshness, citations, sensitivity, review triggers, and audit expectations. |
| `events.schema.json` | `EventSet` | Event types, optional envelope expectations, payload expectations, retention, and audit requirements. |
| `extensions.schema.json` | `ExtensionSet` | Extension namespaces, lifecycle state, and required capabilities. |
| `common.schema.json` | Shared definitions | IDs, metadata, typed references, autonomy levels, risk levels, artifacts, approval gates, credential handling, network access, human override, and common enums. |

## Design Rules

Schemas SHOULD:

- validate required top-level fields
- reject unsupported `specVersion` values
- reject unsupported manifest `kind` values
- encode stable enums when the draft spec defines them
- reuse definitions from `common.schema.json`
- allow extension metadata where the spec intentionally leaves room
- stay readable enough for contributors to review

Schemas SHOULD NOT:

- encode runtime behavior
- grant permissions
- imply that validation is enforcement
- hard-code provider-specific behavior into core schemas
- attempt complex graph validation better handled by semantic tooling

## Update Rules

When changing a manifest shape:

1. Update the relevant documentation in `docs/`.
2. Update the matching schema in this directory.
3. Update at least one maintained example or a focused fixture. Compatibility
   widening that intentionally preserves all complete examples may use focused
   fixtures and must document why no example migration is needed.
4. Update `CHANGELOG.md` for user-visible changes.
5. Consider whether an RFC is required.

Breaking schema changes require migration guidance and should be routed through the RFC process.

## Common Definitions

Use `common.schema.json` for shared concepts:

- IDs
- typed references, scalar-compatible migration unions, closed target-kind
  vocabularies, and approval gate targets
- dotted event types
- metadata
- autonomy levels
- permission effects
- task and handoff statuses
- risk levels
- access modes
- classifications
- memory scopes
- artifacts
- approval gates
- structured credential handling policies
- structured network access policies
- fail-closed human override policies
- extension attachments

Prefer adding shared definitions once rather than duplicating shapes across schemas.

Common IDs are case-sensitive, limited to 128 characters, and use lowercase alphanumeric segments separated by single hyphens or underscores. Dotted event types such as `task.completed` use a separate shared definition. A schema can validate these lexical forms, but uniqueness and cross-manifest reference resolution remain semantic checks.

## What JSON Schema Can Check

JSON Schema is useful for:

- required fields
- field types
- enum values
- simple patterns
- nested object shapes
- array item structure
- obvious authoring errors

## What JSON Schema Cannot Fully Check

JSON Schema does not fully validate project meaning.

Examples of future semantic checks:

- actor identity, agent bridge, operator, representative, integration, and cycle consistency
- referenced agent IDs exist
- agent definitions reference existing agents and component manifests
- no more than one active definition exists for an agent
- agent definition autonomy, permissions, memory, context, and review gates are compatible
- referenced permission IDs exist
- referenced capability IDs exist
- workflow dependencies form a coherent graph
- task owners have required permissions
- approval gates cover high-risk capabilities
- credential rules reference declared actors, capabilities, context sources, providers, extensions, approval gates, and audit events
- credential policy remains coherent with action permissions, network scope, external bindings, and no-exposure controls
- network rules reference declared actors, capabilities, context sources, providers, extensions, and approval gates
- network audit event references resolve to declared event types
- network rules are coherent with effective permissions, context boundaries, transport constraints, and destination resolution
- MCP extension, context source, capability, permission, approval, network, and audit declarations compose without hidden authority
- A2A extension, remote identity, skill claims, messages, tasks, artifacts,
  permissions, network callbacks, credentials, provenance, and audit boundaries
  compose without hidden authority
- human override authorities resolve to human-controlled actors
- human override resume gates and audit event references resolve
- handoff artifacts are produced by previous tasks
- memory access is consistent with project policy
- memory writers, prohibited content, and promotion paths are consistent with sensitivity
- referenced provider IDs in model profiles exist
- provider constraints satisfy model-profile requirements and project policy
- model profile references in agent definitions exist
- prompt source references exist
- prompt set owners and approvers exist
- prompt content digests match referenced prompt material
- prompt set references in agent definitions exist
- retrieval profile context source references exist
- retrieval profile index versions and source digests match referenced corpora
- retrieval profile freshness, citation, and sensitivity rules satisfy project policy
- retrieval profile references in agent definitions exist
- extension requirements are satisfied

See [Validation](../docs/validation.md) for the current validation model.

See the
[Semantic Reference Inventory](../docs/semantic-reference-inventory.md) for the
field-by-field boundary between current repository checks and future semantic
validator work.

See the [Compatibility Matrix](../docs/compatibility-matrix.md) for the supported spec, schema, example, validator, CLI, runtime, and extension combinations.

See [RFC-0005](../rfcs/RFC-0005-validation-strategy.md) for the draft validation strategy covering syntax checks, schema validation, manifest inventory, semantic validation, diagnostics, and safety boundaries.

See [RFC-0008](../rfcs/RFC-0008-memory-retention.md) for draft memory retention semantics beyond schema shape.

See [RFC-0009](../rfcs/RFC-0009-event-envelope.md) for draft event envelope semantics beyond schema shape.

See [Event Interoperability](../docs/event-interoperability.md) for the draft
CloudEvents and OpenTelemetry projections. This directory does not contain an
event-instance or external representation schema; `events.schema.json`
validates declarations only.

See [RFC-0010](../rfcs/RFC-0010-provider-selection.md) for draft provider selection semantics beyond schema shape.

See [RFC-0011](../rfcs/RFC-0011-reference-cli-scope.md) for draft reference CLI scope for schema validation, inspection, graph output, and initialization without orchestration.

## Local Validation

Install the pinned repository dependencies and run the unified validator from
the repository root:

```sh
npm ci --ignore-scripts
npm run validate
```

The command checks schema JSON syntax and compilation, safe example YAML
parsing, manifest-kind discovery and example coverage, and every reference
manifest against the schema selected by its `kind`. It does not perform
complete semantic validation; see [Validation](../docs/validation.md) for those
boundaries.

Run the focused validation checks with:

```sh
npm run negative-schema-fixtures
npm run typed-reference-schema-smoke
npm run approval-gate-target-schema-smoke
npm run work-reference-namespace-smoke
npm run actor-schema-smoke
npm run agent-identity-schema-smoke
npm run agent-definition-authority-smoke
npm run core-profile-smoke
npm run credential-handling-schema-smoke
npm run human-override-schema-smoke
npm run mcp-extension-smoke
npm run a2a-extension-smoke
npm run provider-feature-schema-smoke
npm run provider-constraint-schema-smoke
npm run conformance-claim-smoke
npm run semantic-smoke
```

The typed-reference command checks the shared primitive definitions directly.
It covers authored structure and lexical boundaries, not target existence,
cross-manifest resolution, or complete semantic conformance.

The approval gate target command checks the strict field-specific target kinds,
assembly and workflow scope, legacy coexistence boundary, duplicate rejection,
and closed object shape. Semantic target existence remains a separate check.

The work-reference namespace command checks workflow-wide step and
assembly-wide artifact identity, duplicate rejection, and exact dependency and
handoff lookup. It does not validate graph ordering or artifact provenance.

The credential handling command checks the fail-closed default, closed kind and
purpose vocabularies, exact target shape, operation-only lease, approval
coupling, fixed no-ambient and no-exposure controls, and mandatory redaction.
It does not inspect a secret store, resolve bindings, or prove runtime
isolation.

The provider feature command checks the closed model support vocabulary,
non-empty unique lists, migration coexistence, and separation from project
action capability IDs. It does not select or call providers.

The conformance claim command validates the standalone schema and templates
under `conformance/`. Those artifacts are not core manifest schemas and do not
add a manifest kind.

The Node.js dependency is limited to repository maintenance tooling and does not select the language of a future NexFlow runtime.

The files under `fixtures/schema/invalid/` are intentionally invalid and are
excluded from normal example validation. Their `index.json` catalog records the
expected rejection category and path. `npm run negative-schema-fixtures`
ensures each fixture remains invalid for the intended reason and that no YAML
fixture is omitted from the catalog. See the [Fixtures Guide](../fixtures/README.md)
for the complete fixture inventory and the boundary between fixtures and
reference examples.

## Extension Policy

Core schemas allow some `additionalProperties` intentionally. This lets projects attach future or private metadata without immediately breaking validation.

Custom behavior should still be documented under an extension namespace. Unknown extension fields MUST NOT be treated as granting additional access.

## Stability

The `0.1` schemas are draft schemas. They may change before NexFlow reaches `1.0`.

Contributors should prefer additive changes when possible and document migration paths for incompatible changes.
