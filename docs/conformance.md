# Conformance

**Accepted 1.0 contract — S6:** [RFC-0027](../rfcs/RFC-0027-stable-core-contracts.md) and its [2026-12-05 decision](../rfcs/reviews/2026-12-05-stable-core-adoption.md). NF-MANIFEST/NF-SCHEMA/NF-SEMANTIC/NF-CLI/NF-RUNTIME/NF-EXTENSION name separate scopes. Claims identify subject/version, dialect, profile, evidence and limits. Supported, partial, unsupported, not-applicable and not-evaluated are distinct; normative adoption cannot relabel absent implementation as passed. The broader Draft proposals and current 0.1 implementation limits below retain their separate scope.

Conformance describes what it means for a manifest set, validator, CLI, runtime, or extension to support NexFlow.

This draft is intentionally lightweight. It gives implementers a shared vocabulary without pretending that a production runtime exists today.

[Accepted RFC-0025](../rfcs/RFC-0025-reference-implementation-architecture.md)
and the [exact decision](../evaluation/architecture/revised/decision.json) adopt
the developer implementation direction. Its
[claim/fixture/version mapping](../evaluation/architecture/revised/conformance-plan.md)
does not expand NF-SCHEMA, full NF-SEMANTIC, NF-CLI, NF-RUNTIME or extension support.
Qualified evaluation capsules and inert design models remain separate from
trusted public distribution and an implemented production runtime.

Related RFCs:

- [RFC-0003: Conformance Levels](../rfcs/RFC-0003-conformance-levels.md)
- [RFC-0005: Validation Strategy](../rfcs/RFC-0005-validation-strategy.md)
- [RFC-0006: Extension Namespaces](../rfcs/RFC-0006-extension-namespaces.md)
- [RFC-0007: Approval Gates](../rfcs/RFC-0007-approval-gates.md)
- [RFC-0008: Memory Retention](../rfcs/RFC-0008-memory-retention.md)
- [RFC-0009: Event Envelope](../rfcs/RFC-0009-event-envelope.md)
- [RFC-0010: Provider Selection](../rfcs/RFC-0010-provider-selection.md)
- [RFC-0011: Reference CLI Scope](../rfcs/RFC-0011-reference-cli-scope.md)
- [RFC-0018: MCP Extension Profile](../rfcs/RFC-0018-mcp-extension-profile.md)
- [RFC-0019: MCP And A2A Boundaries](../rfcs/RFC-0019-mcp-a2a-boundaries.md)
- [RFC-0020: GitHub Extension Profile](../rfcs/RFC-0020-github-extension-profile.md)

See the [Compatibility Matrix](compatibility-matrix.md) for the repository's current evidence-backed support claims.

## Evidence Navigation

| Resource | Conformance relevance |
| --- | --- |
| [Schema Guide](../schemas/README.md) | Defines the structural contracts covered by `NF-SCHEMA` evidence. |
| [Validation](validation.md) | Explains each maintained check and the limits of its result. |
| [CLI And Runtime Responsibility Boundary](cli-runtime-boundary.md) | Defines validation command effect budgets, runtime-preflight separation, and independent `NF-CLI` claims. |
| [Fixtures Guide](../fixtures/README.md) | Catalogs focused positive and negative inputs used as validation evidence. |
| [Examples Guide](../examples/README.md) | Documents complete reference manifest sets covered by repository validation. |
| [Diagnostic Code Catalog](diagnostic-code-catalog.md) | Distinguishes implemented draft, candidate, and reserved diagnostics plus severity and remediation semantics. |
| [Compatibility Matrix](compatibility-matrix.md) | Records the repository's current support status and gaps. |

Passing examples or focused fixtures can support a scoped claim, but do not by
themselves establish semantic, CLI, runtime, or extension conformance.

A tool claiming machine-readable diagnostic support should identify the exact
[Diagnostic Code Catalog](diagnostic-code-catalog.md) revision, implemented
code statuses and families, structured output version, severity policy, and
known omissions. Recognizing one code from a family is not support for the
whole family.

The prototype's [JSON diagnostic checks](cli-diagnostics.md) provide bounded
evidence for an experimental envelope, streams, exit status, redaction, and
truncation. They do not establish stable catalog support, semantic validation,
or `NF-CLI` conformance.

The [declared inspection checks](cli-inspection.md) add evidence for schema-first
projection, selected reference fields, workflow scope, and output limits. They
do not establish reference resolution, effective configuration, or Agent
Assembly conformance. Inspection IDs are declarations, not validated authority.

The [static graph checks](cli-graph.md) add bounded evidence for declaration
nodes and selected reference resolution labels. They do not establish complete
semantic graph coverage, dependency safety, execution order, or `NF-CLI`
conformance.

## Goals

- Make compatibility claims precise.
- Separate documentation-only use from executable runtime behavior.
- Let validators and runtimes advertise partial support honestly.
- Keep provider-specific and runtime-specific behavior outside the core spec.
- Preserve safety requirements for permissions, approvals, context, and memory.

## Conformance Targets

### Manifest Set

A NexFlow manifest set is a collection of YAML manifests that describe a project.

A conforming manifest set MUST:

- include `specVersion`
- use documented `kind` values
- satisfy its claimed authoring profiles and dependency closure
- declare capabilities separately from permissions
- declare context and memory access explicitly
- avoid raw secrets

### Core Profile Conformance

The `core` authoring profile requires exactly one `Project` and one
authoritative participant inventory. `ActorSet` is authoritative when present;
`AgentSet` remains the legacy `0.1` fallback.

A Core Profile claim MUST:

- validate every present supported document structurally
- satisfy both required profile slots
- satisfy every additionally claimed module qualifier
- close authored dependencies transitively
- reject missing or unsupported required modules
- treat omitted modules as contributing no declaration or authority

The machine-readable contract is
[`profiles/core.yaml`](../profiles/core.yaml). Repository evidence is provided
by `npm run core-profile-smoke`.

Core Profile conformance is not a new conformance level. It qualifies
`NF-MANIFEST`, `NF-SCHEMA`, or `NF-SEMANTIC` claims and does not imply
`NF-RUNTIME`, execution, permission enforcement, or provider support.

### Schema Validator

A schema validator checks manifest structure against JSON Schemas.

A conforming schema validator MUST:

- parse manifests into JSON-compatible data
- validate each supported manifest against the matching schema
- report unsupported `specVersion` values clearly
- report unsupported manifest `kind` values clearly

A schema validator SHOULD:

- produce file and path specific error messages
- validate all manifests in a project together when possible
- distinguish schema errors from semantic warnings

### Semantic Validator

A semantic validator checks relationships that JSON Schema cannot fully express.

Examples include:

- agent definition permission references resolve to existing permission IDs
- deprecated AgentSet behavior fields do not broaden effective configuration
- permission capabilities reference existing capability IDs
- approval gate targets resolve by their declared kind and required scope
- tasks reference existing owners and dependencies
- workflow steps reference existing tasks
- handoffs reference existing actors and artifacts
- events referenced by workflows are declared

Complete semantic validation is planned future work. The repository includes limited semantic reference smoke checks for maintained examples, but they do not establish `NF-SEMANTIC` conformance.

The [Semantic Reference Inventory](semantic-reference-inventory.md) defines the
recommended P0-P3 implementation order, target namespaces, current coverage,
known gaps, and fields that remain unsafe to resolve generically.

### Typed Reference Support

The repository implements shared typed-reference shapes and focused structural
checks. This evidence supports the schema definitions described in
[Typed References](typed-references.md), including the closed approval target
contract described in [Approval Gate Targets](approval-gate-targets.md); it does not establish
`NF-SEMANTIC` conformance.

A tool claiming complete typed-reference support MUST cover:

- every reference field contract included in the claim
- allowed target kinds and effective scope
- exact target resolution and uniqueness
- duplicate, missing, wrong-kind, and ambiguous outcomes
- version-specific scalar-to-object migration behavior
- diagnostics required by the claimed specification version

Parsing a valid `{kind, id, scope}` object is not sufficient for a semantic
support claim.

### Work Reference Namespace Support

The repository implements workflow-wide step and assembly-wide task artifact
namespace checks described in
[Work Reference Namespaces](work-reference-namespaces.md).

A tool claiming this support MUST:

- reject duplicate stage IDs within one workflow
- reject duplicate step IDs across all stages in one workflow
- resolve step dependencies only in the containing workflow
- reject duplicate task artifact IDs across the logical assembly
- resolve handoff artifact IDs only in the assembly artifact namespace
- avoid file-order, nearest-container, or cross-workflow fallback

This support does not establish workflow graph correctness, artifact provenance,
policy enforcement, or complete `NF-SEMANTIC` conformance.

### Provider Feature Support

The repository implements the closed provider feature vocabulary described in
[Provider Features](provider-features.md).

A tool claiming this support MUST:

- keep provider features separate from `CapabilitySet` action identifiers
- reject unknown, duplicate, and empty feature declarations
- reject simultaneous `features` and legacy `capabilities`
- treat legacy provider `capabilities` as migration data, not references
- avoid inferring permission, tool access, network access, or provider
  availability from a feature

This support does not establish provider selection, live model capability,
provider availability, authorization, or runtime conformance.

### Agent Assembly Inspection

Agent Assembly is a derived projection of Effective Agent Configuration, not a
manifest or independent conformance target in the current draft. No repository
tool currently computes or serializes the complete view.

A future tool claiming Agent Assembly inspection support MUST:

- preserve the authority of authored manifests and domain policies
- derive values deterministically without generic merging or file-order rules
- expose provenance, unresolved facts, and blockers
- fail closed on ambiguity and unsupported required semantics
- redact sensitive content without hiding blocker existence
- avoid treating exported output as a grant, override, or resolution input

Such a claim would require appropriate `NF-SEMANTIC` behavior and, when exposed
through a command, an `NF-CLI` output compatibility contract.

### Reference CLI

A future reference CLI may support commands such as:

- `nexflow init`
- `nexflow validate`
- `nexflow inspect`
- `nexflow graph`

An initial conforming CLI SHOULD focus on validation, inspection, static
graphing, and bounded starter-file generation. It MUST operate within the
command effect budgets defined by the
[CLI And Runtime Responsibility Boundary](cli-runtime-boundary.md) and MUST NOT
imply runtime preflight, orchestration, or enforcement.

[RFC-0011](../rfcs/RFC-0011-reference-cli-scope.md) proposes the initial validation-only reference CLI scope for `validate`, `inspect`, `graph`, and `init`.

An `NF-CLI` claim must identify supported validation layers, command-specific
writes, discovery and overwrite behavior, network and process posture,
extension handling, output compatibility, redaction, and unsupported runtime
facts. Sharing a binary or library with a runtime does not imply `NF-RUNTIME`.

### Runtime

A runtime interprets NexFlow manifests and coordinates work.

Runtime conformance is planned future work. A future conforming runtime MUST enforce:

- supported `specVersion`
- declared capabilities
- permissions
- approval gates
- human override blocking, revocation, failure, and resume requirements
- autonomy levels
- context access boundaries
- memory scope boundaries
- credential policy, external binding, approval, operation lease, mediation,
  revocation, failure, redaction, and no-ambient-access boundaries
- audit event expectations
- event construction, classification, minimization, redaction, persistence,
  ordering, retention, deletion, access, integrity, gap, and recovery boundaries
- host-owned provider selection and fallback decisions
- provider adapter request, credential, network, tool, response, error, retry,
  and redaction boundaries for every claimed provider surface

Unsupported extension behavior MUST NOT silently grant additional access.

An event or audit persistence claim must identify designated audit store,
index, archive, projection, and evidence roles; stable identity and duplicate
behavior; ordering scope; redaction stage; pre-effect failure posture;
durability, retention, deletion, access, integrity, gap, and recovery
limitations. Telemetry export alone is not audit persistence. See
[Event And Audit Storage Boundary](event-audit-storage-boundary.md).

A provider execution claim must identify exact selector, adapter, provider API,
host interface, model and operation mappings, retry and fallback behavior,
credential and network enforcement, audit evidence, and limitations. See
[Provider Adapter Boundary](provider-adapter-boundary.md) and
[Credential Handling](credential-handling.md).

### Event Interoperability

CloudEvents and OpenTelemetry support are separate, versioned implementation
claims. A tool claiming either mapping MUST identify the mapping profile,
external specification versions, supported direction, event type coverage,
source identity rules, lossy fields, severity and trace-context behavior,
redaction policy, and evidence.

Mapping a NexFlow event to CloudEvents or an OpenTelemetry EventRecord does not
establish `NF-RUNTIME` conformance. Importing a CloudEvent as a local transition
requires a separately declared, authenticated, fail-closed importer. Importing
OpenTelemetry telemetry as control-plane state is unsupported.

See [Event Interoperability](event-interoperability.md).

### Extension

An extension adds namespaced behavior for integrations or implementation-specific metadata.

A conforming extension MUST:

- declare a namespace
- declare lifecycle status
- document required capabilities
- document permission implications
- avoid redefining core semantics incompatibly

Executable extension support additionally requires the runtime to satisfy the
[Extension Loading Boundary](extension-loading-boundary.md): explicit
implementation sources, immutable resolution, integrity and compatibility
verification, fail-closed unsupported handling, isolation, and independent
authorization for each operation. Recognizing a namespace or loading a package
is not sufficient evidence.

An `NF-EXTENSION` claim for `io.nexflow.mcp` should also identify the supported
MCP profile version and external protocol versions in evidence or limitations.
Listing the namespace alone does not claim transport, discovery, credential,
client, server, or runtime execution support.

An `NF-EXTENSION` claim for `io.nexflow.a2a` should identify the supported A2A
profile version, protocol versions, bindings, discovery and authentication
modes, remote identity binding, operation and task behavior, artifact import
provenance, callback support, and fail-closed limitations. Fetching an Agent
Card or using an A2A SDK is not sufficient evidence by itself.

## Draft Conformance Levels

| Level | Name | Meaning |
| --- | --- | --- |
| `NF-MANIFEST` | Manifest Conformance | A project uses documented manifest shapes and required metadata. |
| `NF-SCHEMA` | Schema Conformance | Manifests pass the published JSON Schemas for their `specVersion`. |
| `NF-SEMANTIC` | Semantic Conformance | Cross-manifest references and policy relationships are validated. |
| `NF-CLI` | CLI Conformance | A CLI validates or inspects manifests without hidden orchestration behavior. |
| `NF-RUNTIME` | Runtime Conformance | A runtime enforces permissions, approvals, autonomy, context, memory, and events. |
| `NF-EXTENSION` | Extension Conformance | An extension is namespaced, lifecycle-aware, and permission-transparent. |

## Conformance Claims

Tools SHOULD publish explicit, versioned conformance claims. NexFlow provides a
[machine-readable schema and YAML template](../conformance/README.md) plus a
matching [human-readable template](../conformance/CONFORMANCE-CLAIM.template.md).
The complete contract is documented in
[Conformance Claims](conformance-claims.md).

Every claim identifies:

- one exact subject version
- supported NexFlow `specVersion` values
- supported manifest kinds
- supported extension namespaces
- a status for every current conformance level
- validation behavior and enforcement behavior
- evidence and limitations
- a responsible party

Level status is one of `supported`, `partial`, `unsupported`,
`not-applicable`, or `not-evaluated`. `supported` and `partial` require evidence.
`partial` also requires explicit limitations. Missing or unevaluated support MUST
NOT be inferred as compatibility.

Claims are self-declared compatibility statements. They are not NexFlow
certification, permission grants, approvals, or proof of runtime safety.

Conformance claims are compatibility claims. A change can affect one conformance
level without affecting another. For example, an optional schema field may
preserve `NF-SCHEMA`, while a change to approval gate meaning may affect
`NF-RUNTIME`.

## Non-Conforming Behavior

The following behavior is non-conforming:

- treating capability declarations as permissions
- granting access through an extension by presence alone
- ignoring approval gates for high-risk actions
- ignoring a valid human override or resuming automatically after one
- discovering ambient credentials, exposing credential material to an actor,
  or reusing a binding outside its authorized operation scope
- using undeclared context sources
- writing memory outside declared scopes
- treating provider preferences or provider availability as permission to call a provider
- emitting audit events that omit required envelope metadata while claiming complete runtime audit conformance
- treating a CloudEvent or OpenTelemetry record as automatic authority for a local state transition
- deriving OpenTelemetry trace or span identity from NexFlow correlation or causation IDs
- executing workflows while claiming validation-only behavior
- a reference CLI calling providers, executing commands, writing memory, or mutating remote systems while claiming validation-only `NF-CLI` behavior
- a reference CLI performing live runtime preflight, loading executable extensions, resolving credentials, or initializing runtime services while claiming validation-only `NF-CLI` behavior
- silently accepting unsupported spec versions

## Current Repository Status

Current evidence includes the 0.1 Draft manifests/schemas, 109 maintained
example manifests, the published reference validator/CLI
[0.5.0-alpha.1](https://github.com/iwizy/NexFlow/releases/tag/v0.5.0-alpha.1),
limited semantic/reference checks and the source-only synthetic offline host.
The [current matrix](compatibility-matrix.md) and
[0.9 publication result](../release/0.9/publication-result.md) bound those claims.
They do not establish complete NF-SEMANTIC, production runtime enforcement,
live integration support or a stable public diagnostic/API contract.

[Draft RFC-0027](../rfcs/RFC-0027-stable-core-contracts.md) proposes future core
rules and a separate language/schema/migration choice. Preparation does not
adopt those rules, make current manifest kinds stable or qualify an implementation
for them. Missing/unsupported/not-tested meanings remain explicit; conformance
claim syntax alone is not certification or execution authority.
