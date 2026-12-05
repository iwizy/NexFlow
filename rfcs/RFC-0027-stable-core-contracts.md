# RFC-0027: Stable Core Contracts

## Status

Accepted

On 2026-12-05 Alexander Agafonov accepted S1-S6/C01-C18 with their named
exclusions and separately selected the authored **1.0** language/schema/migration
option shown at proposal `828813f06275e8c618bcadad11124637010e82b5`.
The [revision-bound adoption](reviews/2026-12-05-stable-core-adoption.md)
records both decisions. The S1-S6 rule clauses below retain the approved bytes;
the separate version choice satisfies their decision predicate, not their
schema/tool/qualification requirements independently of the decision.

This accepts the bounded normative contract, not all parent Draft RFCs,
current tooling conformance, a production runtime, merge or publication.
The [NF-125 source-authoring implementation](../docs/1.0/schema-reader-migration.md)
now provides versioned 1.0 schemas, an explicit 0.1/1.0 reader and bounded
migration/rollback evidence. Original 0.1 inputs remain exact. Full independent
semantic qualification remains NF-126 and release readiness remains NF-127.

## Summary

Adopt six bounded normative slices for independent authors and implementers:

| Slice | Included contract | Primary decisions |
| --- | --- | --- |
| S1 | Document shape, core slots, local assembly, unknown/unsupported | C01/C02/C18 |
| S2 | Identity, reference namespaces, active selection and review links | C03/C04/C05 |
| S3 | Static work graphs, artifact provenance and handoff declarations | C06/C07 |
| S4 | Authority intersection, human approval, credentials and data boundaries | C08/C09/C10/C11/C12 |
| S5 | Event and extension declarations with independent operational axes | C13/C16 |
| S6 | Conformance vocabulary, evidence, versions and migration/rollback | C14/C15/C17/C18 |

The adopted core covers the **17 existing declaration kinds**, with optional
modules and dependency closure. It does not require every implementation to
support every module, make every field executable, implement integrations, or
ship a stable CLI. A claim for a smaller profile remains possible only when
its exact scope is named and every authored required dependency is supported.
One unresolved semantic field is explicitly excluded below, rather than given
an invented meaning or quietly counted as stable.

The selected authored contract is **specVersion 1.0**, with immutable
version-qualified schema IDs, exact 0.1 preservation and migration only after
source/target qualification. The reason is the selected semantic/support
boundary, not the repository release number. The snapshot-bound stable 0.1
alternative was not selected. No existing 0.1 file is mass-rewritten.

## Motivation

[NF-122's inventory](../docs/0.9/breaking-change-inventory.md) records C01-C18.
[NF-123](../docs/0.9/stabilization-qualification.md) qualified existing authoring
routes. [v0.9.0](../release/0.9/publication-result.md) preserved Draft limits and
adopted the separate support/change policy in RFC-0026. Those stages did not
accept the semantics of every Draft RFC. Implementers need determinate rules,
not an inference from schema validity, a repository tag, or a passing CLI exit.

The [shape/reference baseline](../docs/1.0/core-shape-baseline.json) binds the
existing schemas, required/closed-object sites, local references and owning
sources to one revision. It is source evidence, not a 1.0 schema, schema bundle
or conformance oracle. The full pinned schemas retain conditionals, enums,
cardinality and reference constraints not repeated in a short table.

## Adopted Contract

In the clauses below, **MUST** is a necessary condition of the accepted included
contract; **MUST NOT** prohibits behavior. S1-S6 are normative for the named 1.0
scope. Runtime clauses are conditional duties of a separately claimed enforcing
implementation, not evidence that it exists. Historical recommendation/decision
predicates in the unchanged clauses are resolved by the 2026-12-05 selection;
schema/tool/migration predicates require actual scoped evidence, not inference
from adoption. The current source-authoring scope and limitations are linked above.

### S1: Shapes, Assembly And Unknown Inputs

1. A supported document MUST identify its authored `specVersion` and exact
   `kind`. A tool MUST dispatch by that tuple, not file name or repository
   release. Unsupported dialects/kinds MUST be reported explicitly; a required
   unsupported document prevents a successful complete-core claim.
2. The existing required root fields are listed below. All nested required,
   conditional, closed-object, enum and cardinality rules MUST be retained from
   the selected exact schema. This proposal selects no optional field as
   required merely because it appears in an example. Projection to a new
   dialect requires the separately approved schema decision and qualification.

| Kind | Baseline schema | Required root fields |
| --- | --- | --- |
| `ActorSet` | `actors.schema.json` | `specVersion`, `kind`, `metadata`, `actors` |
| `AgentDefinitionSet` | `agent-definitions.schema.json` | `specVersion`, `kind`, `metadata`, `agentDefinitions` |
| `AgentSet` | `agents.schema.json` | `specVersion`, `kind`, `metadata`, `agents` |
| `CapabilitySet` | `capabilities.schema.json` | `specVersion`, `kind`, `metadata`, `capabilities` |
| `ContextSet` | `context.schema.json` | `specVersion`, `kind`, `metadata`, `contextSources` |
| `EventSet` | `events.schema.json` | `specVersion`, `kind`, `metadata`, `events` |
| `ExtensionSet` | `extensions.schema.json` | `specVersion`, `kind`, `metadata`, `extensions` |
| `HandoffSet` | `handoffs.schema.json` | `specVersion`, `kind`, `metadata`, `handoffs` |
| `MemorySet` | `memory.schema.json` | `specVersion`, `kind`, `metadata`, `memoryScopes` |
| `ModelProfileSet` | `model-profiles.schema.json` | `specVersion`, `kind`, `metadata`, `modelProfiles` |
| `PermissionSet` | `permissions.schema.json` | `specVersion`, `kind`, `metadata`, `permissions` |
| `Project` | `project.schema.json` | `specVersion`, `kind`, `metadata`, `project` |
| `PromptSet` | `prompt-sets.schema.json` | `specVersion`, `kind`, `metadata`, `promptSets` |
| `ProviderSet` | `providers.schema.json` | `specVersion`, `kind`, `metadata`, `providers` |
| `RetrievalProfileSet` | `retrieval-profiles.schema.json` | `specVersion`, `kind`, `metadata`, `retrievalProfiles` |
| `TaskSet` | `tasks.schema.json` | `specVersion`, `kind`, `metadata`, `tasks` |
| `Workflow` | `workflow.schema.json` | `specVersion`, `kind`, `metadata`, `workflow` |

3. One logical assembly MUST contain exactly one Project and an authoritative
   participant inventory. ActorSet takes precedence when present; otherwise
   the documented AgentSet/Project-maintainer legacy resolution remains.
   ActorSet and AgentSet may coexist through explicit bridges. Optional modules
   remain optional until a requested qualifier or authored reference needs them.
   Dependencies MUST close transitively; missing is an error, unsupported is
   explicit, and neither means unrestricted access or a synthesized empty module.
4. Local discovery MUST use an explicit input/root and bounded source list.
   Reject malformed/duplicate YAML keys, aliases, root escapes, ambiguous entry
   selection, duplicate singleton kinds, project mismatch and duplicate workflow
   IDs. Do not fetch a URL, scan arbitrary parent directories or execute a loader
   to repair discovery. Preserve both mutually exclusive `workflow` and
   nonempty unique `workflows` hints; physical paths are not resource identities.
5. Existing open objects MUST preserve uninterpreted additional data as inert
   data. Closed objects, including typed references, remain closed. Unknown
   fields do not introduce defaults, target kinds or authority. If a requested
   dependency/control needs unknown meaning, report unsupported and block that
   semantic/effect claim; do not silently pass it as evaluated. Optional opaque
   extension metadata may round-trip without an interpretation/execution claim.
6. Omission means no declaration in that domain. A schema-valid/core-profile
   result MUST NOT imply authenticated identity, complete semantic validation,
   effective permission, provider eligibility or execution authorization.

Owning slices: [RFC-0002](RFC-0002-core-manifest-model.md),
[RFC-0016](RFC-0016-core-profile-and-discovery.md),
[Core Profile](../docs/core-profile.md), [Discovery](../docs/manifest-discovery.md).
Directory bundles, remote resolution and arbitrary indexes are excluded.

### S2: Identity, References And Resource Eligibility

1. IDs MUST obey the pinned lexical rule: 1-128 characters, lower-case ASCII
   initial letter, lower-case letters/digits with single internal hyphen or
   underscore separators. No trimming, case folding, alias inference, separator
   rewriting, compact `kind:id`, path lookup or first-match search is permitted.
   Equality is exact. Event types use their separate dotted namespace.
2. Build declaration indexes before lookup and reject duplicate identities in
   their actual namespace. Assembly-level resources, workflow-owned stages/steps,
   assembly-wide artifacts and owner-nested prompts MUST NOT be conflated.
   Steps are unique across all stages of their workflow; artifacts across the
   assembly. The same spelling in a different declared namespace is not an alias.
3. Each field MUST use its pinned allowed target kind, cardinality, authored
   scalar/typed form and scope. A generic typed-reference primitive does not
   opt every scalar field into typed syntax. Resolve missing, ambiguous,
   wrong-kind, duplicate and unsupported cases distinctly. Suppress dependent
   conclusions after a prerequisite fails; retain the primary failure.
4. In ActorSet mode, participant/owner/approver references MUST resolve there;
   omission from ActorSet does not fall back to a legacy name. An agent actor's
   `agentRef` MUST explicitly identify one AgentSet entry. Equal IDs alone are
   not a bridge. Relationship kinds and required/forbidden fields retain the
   pinned ActorSet schema. Operated/represented relationships MUST resolve
   without cycles. A declaration or actor kind is never authentication.
5. Human override authority MUST be human or an authority whose complete
   representation graph resolves to humans. Missing, cyclic, ambiguous,
   non-human or unsupported authority MUST NOT become permission to proceed.
   Approval membership is a declaration; an actual host must authenticate the
   decision separately. The legacy mode does not invent an authenticated human.
6. Normal effective agent configuration MUST select exactly one complete,
   unscoped `active` definition for the exact agent. None/multiple fails closed.
   Draft-only data may be inspected as review data, not activated. No latest by
   order, implicit scoped activation, legacy-field union or automatic deprecated/
   retired activation. Active component resources must be eligible and have
   approved safety review when the owning `review.required` policy requires it.
7. `replaces` MUST resolve a prior resource of the same kind (and same agent for
   definitions), must not self-reference and must form an acyclic replacement
   graph. It records lineage, not selection or activation. `affectedAgents`
   resolves AgentSet IDs; `affectedWorkflows` resolves assembly workflow IDs.
   Recommendations, review identities and audit references must resolve in their
   owning namespaces, without becoming an approval or completed audit event.
8. The baseline [semantic reference rows](../docs/semantic-reference-inventory.md)
   identify field-specific namespaces. Partial/Gap rows are *requirements to
   qualify*, not already-passing evidence. This slice resolves their meanings
   as stated here; it does not relabel implementation coverage.
9. **Excluded semantic contract:** nonempty
   `PromptSet.promptSets[].prompts[].appliesTo[]` has no adopted target-kind/
   scope grammar. A complete stable semantic claim for an assembly depending on
   it MUST return unsupported. Preserve the authored value for inspection and
   migration; do not search every namespace, erase it, or guess from prompt kind.
   Omitting an unused optional field is allowed; removing actual intent requires
   author review. Defining a new typed prompt-target grammar remains a separate
   future change. This is an explicit excluded field, not complete PromptSet
   semantic support or a stable meaning assigned to the old scalar list.

Owning slices: [Actor Model](../docs/actor-model.md),
[Typed References](../docs/typed-references.md),
[Effective Configuration](../docs/effective-agent-configuration.md),
[Work Namespaces](../docs/work-reference-namespaces.md), RFC-0004/0013/0014/0015.
No external principal binding, resource fetch or agent runtime ABI is selected.

### S3: Static Work And Provenance

1. `task.dependsOn: predecessor` means predecessor-to-task dependency; a step's
   `dependsOn` has the same direction inside its owning workflow.
   `workflow.dependencies[].from` is predecessor and `.to` successor. Both edge
   spellings describe constraints on the same local step graph; identical edges
   represent one constraint, not repeated permission. Missing endpoints, self
   dependencies and cycles MUST fail semantic validation. Stage order groups
   presentation; it does not silently add an execution barrier or identity scope.
2. Task and workflow graphs MUST be evaluated in their own namespaces, including
   isolated nodes. No cross-workflow scalar edge, inferred scheduler ordering,
   stage-local fallback or task-local artifact lookup is supported.
3. A dependency declaration describes a prerequisite; it does not establish that
   a task ran, succeeded or reached a terminal state. A future executor must bind
   actual state and evaluate predecessor completion, required approvals and
   human override separately. This core does not select a runtime state-machine,
   retry ABI, scheduler, exactly-once protocol or terminal-event wire format.
4. Artifact IDs MUST be unique assembly-wide. `producedBy` resolves participant
   identity in the selected mode. A declaration is intended provenance, not
   proof of creation, ordering, integrity, delivery or acceptance. A handoff MUST
   resolve all from/to participants and artifact references with the authored
   cardinality. One-to-many and many-to-many are not reduced to first entries.
5. Handoff completion MUST NOT be inferred from declaration existence, file
   order, a referenced artifact, remote success or an emitted notification.
   Operational acceptance requires the receiving scope's actual policy/evidence.
   Restoring a graph file does not cancel in-flight work or undo a transfer.

Owning slices: [Work Namespaces](../docs/work-reference-namespaces.md),
[Handoff Protocol](../docs/handoff-protocol.md), RFC-0015/0016.
Cycle and provenance requirements remain unimplemented where the pinned current
inventory records gaps; a future claimant cannot hide those gaps as notes.

### S4: Safety, Approval And Authority

1. Capabilities define action vocabulary; requested agent/task configuration is
   not a grant. For an operation, a separately enforcing host MUST bind project,
   authenticated actor, capability, purpose, exact target, applicable task/
   workflow, classifications and policy/configuration revisions.
2. All applicable policy domains intersect. Explicit deny takes precedence;
   every applicable approval remains required; at least one allow in one domain
   cannot bypass another domain. Missing permission, unknown restrictive facts,
   ambiguous references or unsupported controls block the effect. Inapplicable
   is not unknown: omission requires an operation-specific reason. This adopts
   no global policy syntax, implicit rule-order override or policy-engine API.
3. A referenced policy, gate, provider, extension, event, context source or
   credential requirement MUST NOT confer any other domain's authority. Content
   from models, prompts, tools, retrieved documents or remote agents cannot
   modify local policy or supply human approval. Delegated/fallback/retried
   requests are evaluated in their actual new scope.
4. Destructive operations MUST require explicit human approval and audit before
   the effect. Missing, unsupported or weaker authored policy cannot turn that
   obligation into an allow; unknown destructive scope stays blocked until
   classified. An override may block or cancel, never bypass a required gate.
   Approvals MUST be authentic human decisions for the exact gated scope, not
   names in a manifest. Pending/rejected/expired/revoked/changed/out-of-scope
   decisions block; all required gates are conjunctive. Revalidate relevant
   identity/policy/configuration/input/target revisions at the effect boundary.
   A decision from another project or an earlier broader scope cannot be reused.
   Deprecated scalar gate `appliesTo` remains non-binding migration data; it
   MUST NOT be resolved across kinds. A target-binding claim needs explicit
   typed targets or an unsupported result, never a guess from legacy text.
5. Valid human override/veto MUST block further applicable effects and invalidate
   affected operation handles/approvals. Failure or unknown override state stays
   blocked. Resume needs a new explicit scoped human decision and all current
   checks; file restoration, timeout, cancellation or a previous allow is not
   automatic resume. Unknown external completion requires reconciliation before
   replay. No atomic external rollback/cancellation guarantee is invented.
6. Credential policy MUST retain typed external-only requirements, no raw secret
   or secret-store locator in manifests, no ambient discovery/direct actor
   exposure, operation-scoped mediation, expiry/revocation and redacted evidence.
   A credential binding and protected action are separate decisions. The old
   opaque foundation credential string remains a rejected current input, not
   a compatible credential policy or an automatically convertible value.
7. Structured network policy retains deny-by-default and exact actor, purpose,
   destination/transport, classification and approval scope. Legacy text remains
   advisory, never parsed as an allow. Provider/model selection and fallback
   cannot authorize connectivity, disclosure, credential use or tool invocation.
   Unknown hard provider constraints fail eligibility; no implicit training
   consent, model alias identity or price/availability promise follows.
8. Context deny entries MUST resolve and constrain allowed entries; unresolved
   deny scope cannot be ignored to enlarge access. Memory readers, writers,
   ownership, classification, retention/deletion and cross-scope reuse remain
   separate controls. Retrieval cannot broaden source permissions/freshness/
   citation rules. Mixed classifications retain the strictest applicable policy;
   absent/unknown policy cannot justify wider reuse. Resource revisions and
   relevant reviews MUST be pinned; restoration cannot undo disclosure/deletion.
9. Required pre-effect audit failure blocks the effect. After-effect evidence
   loss is an explicit gap/unknown outcome, not permission to replay or silently
   weaken storage. Record minimal classified/redacted scope, revisions, decision
   and uncertainty; never credentials or unrestricted prompt payloads.
10. Validation-only tooling MUST stay within its declared read/write/network/
    process budget. Shape/reference checks cannot perform live preflight,
    resolve secrets, contact providers, load executable extensions or start a
    runtime. Installation, deployment and operational enforcement require their
    own implementation/target qualification, not this normative text.

Owning slices: [Security Model](../docs/security-model.md),
[Approval Gates](../docs/approval-gates.md), [Override](../docs/human-override.md),
[Credentials](../docs/credential-handling.md), [Network](../docs/network-access-policy.md),
[Context](../docs/context-model.md), [Memory](../docs/memory-model.md),
[RFC-0022](RFC-0022-security-policy-composition.md). The optional external
mechanisms and broader RFCs remain separate. No runtime enforcement is claimed.

### S5: Events, Extensions And Neutrality

1. EventSet declares event types and envelope/audit expectations; it is not an
   event instance, an emitted event, evidence of execution or a storage receipt.
   Audit event references from gates, memory, model, prompt and retrieval
   declarations MUST resolve to exact declared event types, independently of IDs.
2. Event identity, actor, subject, correlation and causation MUST retain their
   distinct owning meanings. Declaration order is not total delivery order;
   correlation is not authentication; a projection/telemetry record is not an
   authoritative local transition or durable audit store. Instance wire APIs,
   CloudEvents/OpenTelemetry mappings, transport, storage retention guarantees
   and operational replay are excluded from this stable declaration claim.
3. Core extension namespace/attachment/lifecycle metadata MUST be preserved and
   interpreted only within its pinned contract. Authored `stable`, registry
   compatibility, package trust, revocation history and operational support are
   separate facts. Unknown optional metadata stays inert; a required unsupported
   profile or semantic dependency prevents the affected complete claim.
4. No automatic remote discovery, implementation loading, successor selection,
   credential binding or invocation follows from a known namespace. Revoked or
   withdrawn operational support is not restored by downgrading an index reader.
   Executable loaders, registries, external protocol profiles and live MCP/A2A/
   issue/provider bindings retain their own Experimental/Draft support axes.
5. Core meaning MUST NOT depend on one implementation language, operating system,
   provider brand, service account, SDK or runtime. Provider-specific requirements
   belong in explicit constraints/versioned extensions. Neutrality does not mean
   ignoring an unsupported requirement or promising every backend works.

Owning slices: [Events](../docs/events.md),
[Audit Boundary](../docs/event-audit-storage-boundary.md),
[Extensions](../docs/extensions.md), [Registry](../docs/extension-registry.md),
RFC-0006/0009. Operational event serialization and storage are not stabilized.

### S6: Claims, Versions And Migration

1. Keep the vocabulary `NF-MANIFEST`, `NF-SCHEMA`, `NF-SEMANTIC`, `NF-CLI`,
   `NF-RUNTIME`, `NF-EXTENSION`. Each claim identifies the actual subject/version,
   dialect, kind/profile/field scope, extension versions, evidence and limits.
   `supported`, `partial`, `unsupported`, `not-applicable`, `not-evaluated`
   are distinct. Partial needs limitations; unsupported/not-tested is not passed.
2. Document parsing, schema validity, reference resolution, lifecycle/policy/
   graph semantics, CLI behavior and runtime enforcement are separate layers.
   A small core-profile claim does not prove complete semantic conformance.
   A stable declaration language does not promote Draft/Experimental tooling.
3. A semantic claimant MUST distinguish invalid input from an unsupported rule
   and report a safe declaration-origin/path and reason where available. Exact
   diagnostic codes/messages/order/truncation/JSON envelope and package API/CLI
   grammar remain independently versioned preview interfaces. No current code is
   made Stable and no shared envelope ABI is inferred between implementations.
   The five retained comparisons and all 306 outside-common cases stay intact.
4. The recommended authored dialect is `1.0` only after a separate explicit
   decision and synchronized schema/tool/example support. Proposed schema IDs are
   `https://nexflow.dev/schemas/spec/1.0/<existing-schema-filename>`, for example
   `https://nexflow.dev/schemas/spec/1.0/project.schema.json` and
   `https://nexflow.dev/schemas/spec/1.0/common.schema.json`. Common definitions
   and local references close inside that one immutable dialect.
   A schema artifact/index version is independent; no public bundle is required
   or published by this proposal. Historical unqualified 0.1 IDs and bytes remain.
5. Keep all ten current deprecated compatibility fields under their documented
   precedence/advisory rules; no removal version/date is announced. Singular
   workflow hints also remain. A deprecated value does not gain authority or
   merge with an active definition. Any future removal must satisfy accepted
   RFC-0026 P4, its compatibility cycle, explicit migration and new-major decision.
6. Migration starts with exact original input/schema/validator versions, not an
   arbitrary historical 0.1 label. Evaluate each selected target rule and all
   dependencies; do not merely edit specVersion, delete unknown intent, drop
   conflicting fields, resurrect opaque credentials or guess prompt targets.
   Preserve before/after/unsupported results and require human re-authoring where
   intent is unknown. A syntactically valid deny example is not a lossless map.
7. Rollback restores original bytes AND their complete schema/tool/policy tuple
   for bounded inspection/validation. It MUST NOT restore revoked authority,
   automatically resume work, undo remote/state effects or claim to reverse
   disclosure/deletion. Actual installer/state rollback remains another axis.
8. Apply accepted RFC-0026 P1-P6: name included scope and exclusions, independent
   versions, one explicitly maintained stable line/latest corrective patch,
   announced compatible transitions and explicit security corrections. Existing
   0.1 Draft/alpha stays best effort; no new responder, SLA, support duration,
   publisher certificate or signing capability is accepted here.

Owning slices: [Conformance](../docs/conformance.md),
[Claims](../docs/conformance-claims.md), [Versioning](../docs/versioning.md),
[Accepted RFC-0026](RFC-0026-stable-version-support-and-compatibility.md).

## C01-C18 Adopted Dispositions

Every row is **adopted as the normative boundary**. An exclusion is part of named scope,
not a claim that missing mandatory implementation evidence passed.

| Inventory | Adopted decision | Compatibility / qualification obligation |
| --- | --- | --- |
| C01 | S1/S6: select authored 1.0; available 0.1 remains Draft pending 1.0 implementation. | Distinct dispatch and exact source/target tuple; no global 0.1 equivalence. |
| C02 | S1: retain 17 kinds, two required slots, optional modules, explicit local discovery and inert unknown data. | Keep singular/plural hints and closed typed objects; test unsupported dependency closure. |
| C03 | S2: retain explicit ActorSet precedence and documented legacy mode; no implicit bridge/fallback. | Preserve resolution mode with original assembly; verify human and relationship graphs. |
| C04 | S2: unique unscoped active selection; eligible components and acyclic same-owner replacement. | Missing/scoped/duplicate selection is not activation; lifecycle/review gaps need new evidence. |
| C05 | S2: field-specific scalar/typed rules; explicitly exclude unresolved prompt appliesTo semantics. | Preserve excluded values; require author review, not generic cross-kind search or silent removal. |
| C06 | S3: local task/step DAG, defined edge direction, no stage-order barrier or cross-workflow scheduler. | Cycle/order checks are adopted requirements, not already implemented coverage. |
| C07 | S3: global artifact IDs, participant producer, full handoff endpoint/reference cardinality. | Resolve declaration provenance; operational production/acceptance stays separate. |
| C08 | S4: deny precedence, all-domain intersection, all applicable approvals, unknown controls fail closed. | No global rule engine/merging API; qualify every enforcing implementation separately. |
| C09 | S4: preserve typed external credentials and structured deny-default network; old text cannot grant. | Retain historical credential rejection and explicit unsupported migration. |
| C10 | S2/S4: human authority, exact scoped decisions, veto/revocation blocking and explicit resume. | Declaration is not authenticated approval; no live cancellation/resume evidence claimed. |
| C11 | S2/S4: exact data/resource/review references and restrictive context/memory/retrieval boundaries. | Preserve classification, freshness, retention, citation and all unresolved deny/lifecycle gaps. |
| C12 | S4: explicit provider constraints/pins and revalidated fallback; no invocation/training grant. | D09/D10 compatibility remains; live backend/model equivalence is excluded. |
| C13 | S5: event declarations/reference meanings; instance transport/store/wire ABI excluded. | Resolve audit references; emission/durability is not proved by EventSet. |
| C14 | S6: portable layer/reason distinctions, safe location, no stable public code/envelope ABI. | Preserve all five raw differences and subject-specific diagnostics. |
| C15 | S6: pure library/workspace/CLI/runtime boundaries, independently versioned preview interfaces. | No new package, command, target support or native lifecycle qualification. |
| C16 | S5: inert declarations/unknown metadata, required-profile unsupported, independent registry/runtime axes. | No loader/live integration or automatic successor; preserve revocation history. |
| C17 | S6: exact scoped vocabulary and truthful status/evidence; no certification or invented review. | Stable specification adoption and NF-126 qualification / NF-127 release remain separate. |
| C18 | S1/S6: selected immutable version-qualified schema namespace and complete local-ref closure. | Human decision recorded; projected schemas/tools and migration evidence still required before 1.0 support. |

## Compatibility Impact

S1-S6 accept only the named declarative/conditional safety slices. Parent RFCs
retain their stages. The available 0.1 schemas, readers, examples, locks,
profiles, diagnostic interfaces and frozen corpus/oracle are unchanged.

The selected 1.0 contract adds real normative duties beyond current checked
semantics: cycles/lineage, resource eligibility, audit/deny references and strict
authority composition. Partial tools remain partial; the five retained
interoperability differences and 306 outside-common cases are not relabeled.
PromptSet appliesTo remains explicitly excluded/unsupported.

The [NF-125 implementation](../docs/1.0/schema-reader-migration.md) projects
complete 1.0 schemas/local references, provides explicit 0.1/1.0 source reader
dispatch and before/after/unsupported plus exact rollback fixtures without
changing original 0.1 inputs. Its qualified migration is limited to inert
Project/AgentSet identity assemblies; other intent returns unsupported. Old 0.1
readers continue to reject 1.0. No schema URL or new package is claimed published.
NF-126 then qualifies real implementation claims; NF-127 reviews release.

## Security and Safety Impact

The adopted safety clauses are normative conditions for a claimant and retain
human authority, neutral core semantics, least privilege and fail-closed unknown
facts. They implement no authentication, credential broker, network service,
policy evaluator, cancellation, state store or production runtime. A compromised
host, race behavior, audit durability and trusted distribution need separate
implementation/deployment evidence. There is no permission to use production,
real secrets, new paid infrastructure or someone else's signing credentials.

## Alternatives Considered

- Retain 0.1 as the stable dialect and add only a profile label. Fewer dispatch
  changes, but historical 0.1 snapshots have different acceptance and the new
  semantic/support contract still needs an exact identity and migration. Not
  recommended as an unqualified stable claim; the snapshot-bound option
  was not selected in the 2026-12-05 decision.
- Stabilize only Project/participants. A valid smaller profile, but insufficient
  to settle included work, policy and reference meanings. A smaller implementation
  claim remains allowed; it is not the selected complete declaration vocabulary.
- Make all tooling, runtime, events transport and integrations stable together.
  Rejected: it would expand implementation scope and erase real evidence gaps.
- Infer stable acceptance from CI or a 1.0 repository tag. Rejected: neither
  supplies a human policy decision or conformance qualification.

## Adoption And Completion

The [machine-readable decision](reviews/2026-12-05-stable-core-adoption.json)
binds the exact original proposal and unchanged S1-S6 clauses. It separately
records the scope and 1.0 language/schema/migration choices. The
[adoption review](reviews/2026-12-05-stable-core-adoption.md) maps owning documents,
current evidence and the remaining work without creating duplicate tasks.
The [original technical review](reviews/2026-12-02-stable-core-review.md) remains
historical source evidence, including its original failures/not-tested results.

NF-125's normative adoption, owning synchronization, versioned schemas, source
reader/dispatcher and bounded migration/rollback deliverables are implemented.
The [implementation scope](../docs/1.0/schema-reader-migration.md) records actual
checks and unsupported routes; completion requires exact-head CI and authorized
integration, never an inferred full-semantic or generic-migration pass.
NF-126 must then qualify supported semantics and safety with the common corpus
and real independent implementations; NF-127 must close exact-candidate release
criteria and obtain separate publication authority. Neither task is started.

No new owner, independent human reviewer, support SLA, signature, runtime,
merge or release consent is inferred. Single-maintainer/best-effort ownership
and accepted RFC-0026 P1-P6 remain unchanged.

## Remaining Qualification Questions

- NF-125 schema/reader/minimal-migration paths and checks are listed in the implementation scope; other migration profiles remain unsupported.
- Which new normative duties pass independent NF-126 conformance qualification?
- Which mandatory unsupported/failed/not-tested findings still block NF-127?
