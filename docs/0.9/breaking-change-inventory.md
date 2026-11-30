# Pre-1.0 Breaking Changes And Deprecations Inventory

Status: **inventory complete for the named baseline; stabilization decisions pending**.
Task: NF-122, reviewed 2026-11-30. This is a non-normative decision backlog,
not a migration release or an acceptance of the proposed replacements.

## Baseline And Preserved Evidence

- Source baseline: `300d09bbc2bdfc89a2a0ab6e44593b615fd19395`, synchronized
  main/develop after the publication documentation. Released `v0.8.0` source:
  `0998ee5739beb714a4d1409140d321d0791d7852`.
- [0.8 publication result](../../release/0.8/publication-result.md) and
  [public receipt](https://github.com/iwizy/NexFlow/releases/download/v0.8.0/PUBLICATION.json)
  retain the actual archive/native results and ready-with-notes limitations.
- [NF-121 version decision](../0.8/version-decision.md): manifest **0.1 / Draft**;
  no new authored dialect is selected here. All historical 0.1 snapshots are
  not interchangeable: the foundation accepted an opaque credential-policy
  value that the current typed policy rejects.
- [Five dispositions](../0.8/interoperability-resolution.md), their
  [original observations](../0.8/nf-120-evidence/summary.json) and
  [reconciliation](../../release/0.8/reconciliation.json) remain unchanged:
  447 cases, 141 in common scope, 136 exact matches, five retained differences,
  306 outside common support. Runtime/live integration remains not-run.

The inventory covers all 17 current manifest kinds, all ten schema annotations
with `deprecated: true`, every Partial/Gap/Deferred row in the semantic
inventory, and the independently versioned diagnostic/CLI/extension/claim
contracts. The coverage maps below make this boundary inspectable; they are
not a claim that every possible downstream use has been discovered.

## Version Domains

| Domain | Current identity | Decision before changing it |
| --- | --- | --- |
| Repository source milestone | v0.8.0 and exact Git/source archive bytes | A release number does not select a manifest dialect or stabilize an RFC. |
| Manifest language | `specVersion: "0.1"`, Draft | C01: name the accepted/rejected language delta and coordinated migration before selecting a new dialect. 0.2 is currently rejected. |
| Repository schemas/examples | Exact tag/commit, current schema IDs and local-reference closure | C18: pin a schema/validator pair; no independently published schema bundle exists. |
| Future schema artifact | Independent artifact version and `bundleFormatVersion` | C18: index/layout and payload versions are separate from the language. The CLI's packaged schema index is not a separately published language-neutral bundle. |
| CLI and validation packages/API | Published matching `0.5.0-alpha.1` pair; source builds are separate candidates | C15: qualify changed API/package bytes and consumers independently. A source milestone does not republish these packages. |
| JSON/diagnostic interfaces | Reference `0.5-preview.1`; repository CLI and Python evaluation envelopes `0.4-draft` | C14/C15: equal envelope labels across different subjects do not establish equal interfaces. No diagnostic code is Stable. |
| Conformance claim | `claimVersion: "0.1"` plus exact subject, scope and evidence | C17: a format-valid claim is not certification; change claim format independently from evaluated capability. |
| Extension/profile/registry | Four policy profiles `0.1-draft`; registry `0.1-draft` and `0.2-draft` | C16/E03/E04: keep namespace lifecycle, profile pin, registry history and external protocol version separate. |
| Behavioral resources and future runtime/state | Selected definition/model/prompt/retrieval revision; separately owned host/state contracts | C04/C11/E01/E08: no implicit activation, stable runtime ABI or stored-state conversion follows. |

Owners are the maintainer acting through the cited RFC/owning guide and the
[accepted review process](../../rfcs/RFC-0024-single-maintainer-governance.md).
A cited Draft RFC remains Draft. Inventory completion neither accepts it nor
substitutes for a recorded compatibility/security decision or an independent
human review. The selected developer architecture in RFC-0025 does not accept
RFC-0023's historical runtime proposal.

## Which Decisions Are Mandatory For 1.0

| Priority | Required decision, not automatic implementation |
| --- | --- |
| Any stable core release | C01/C02/C17/C18: exact language and included kind/profile/field scope, compatibility/version policy, claim vocabulary and schema identity. A source milestone number is insufficient. |
| A kind or policy included in that stable scope | C03-C13/C16: settle its identity, reference, graph, policy, event and extension-declaration meanings. Explicitly exclude an unresolved contract rather than labeling it stable. |
| A stable diagnostic, library or CLI promise | C14/C15: select its own API/output/support contract and evidence. A 1.0 manifest specification may explicitly retain experimental tooling; it need not ship a stable CLI. |
| Optional implementation expansions | E01-E08: separate adoption/qualification if advertised. No production runtime, live backend, native installer or independent schema artifact must be created just to close this inventory. |

Retaining a compatible deprecated form can be the stable decision. If retiring
it instead, its D entry and G0 apply; there is no automatic remove-at-1.0 rule.

## Common Transition Conditions

### G0: Removal Or Meaning-Change Gate

No removal version, deadline or new compatibility window is adopted here.
For each proposed change below, the owning decision must first:

1. Select retain, migrate, retire or explicitly exclude from a named stable
   profile. Being deprecated, experimental, or in a 0.9/1.0 release is not a
   removal condition by itself.
2. Record the accepted RFC/amendment or maintainer decision, owner, affected
   consumers and exact old/new language, schema, API/output and artifact tuple.
3. Publish coexistence/precedence or mutual-exclusion rules, support-window
   entry/exit conditions, diagnostics and an announced removal boundary.
4. Provide old/preferred/mixed/invalid/ambiguous evidence without changing the
   frozen corpus/oracle or hiding retained failures. A new implementation or
   normative contract needs its own scoped qualification.
5. Document authority, privacy, human-approval and external-effect consequences;
   synchronize schemas, guides, examples, tools and release notes as applicable.
6. Demonstrate the row's migration and last reversible point. Retain the
   original representation and paired schema/tool artifacts for rollback.

An implementation gap can be excluded from an honest implementation claim;
an undefined meaning in an included stable core field cannot be hidden by an
implementation exclusion. A 1.0 specification does not require a production
runtime, live integration, every experimental API or a new installer.

### M0 And R0: Common Migration And Rollback

Use the [migration record](../migration-guide.md). Preserve original files,
hashes and exact schema/validator/output revisions. Determine the intended
identity, target and policy before a minimal rewrite; unknown intent stops the
migration. Validate the supported destination and review authority separately.
NF-122 supplies no automatic migration or new target implementation.

R0 restores original files **and their compatible schema/tool pair**, not just
an old `specVersion` label. It requires revalidation and removal of target-only
dependencies. Authoring rollback does not re-enable credentials, permissions,
network, extensions or an old unsafe interpretation. Remote effects, published
artifacts and audit/state changes need separately authorized compensation;
restoring YAML does not undo them. Row-specific constraints below add to M0/R0.

## Existing Deprecated Forms: D01-D10

All ten are still schema-valid within their documented 0.1 compatibility
boundary. None is removed by this task. Each row has its own removal gate and
consumer impact even where the migration guide is shared.

### D01: AgentSet permissions

- **Owner and basis:** [RFC-0013](../../rfcs/RFC-0013-actor-model.md) and [RFC-0014](../../rfcs/RFC-0014-effective-agent-configuration.md) (Draft); [Agent Identity Migration](../agent-identity-migration.md); `schemas/agents.schema.json#/properties/agents/items/properties/permissions`.
- **Current:** `AgentSet.agents[].permissions` is explicitly deprecated and structurally checked. It grants no authority and is not merged into an active definition.
- **Proposed disposition:** Prefer compact AgentSet identity and explicit AgentDefinitionSet `components.permissionRefs`; retention/removal remains pending G0, not scheduled.
- **Affected consumers:** Authors, AgentSet schema consumers, definition selectors, semantic validators and future hosts.
- **Removal/change condition:** G0 plus complete reviewed definition/profile closure for `permissions`, no authority broadening, and maintained legacy/preferred/conflict evidence.
- **Migration:** Keep PermissionSet effects authoritative; compare every requested permission without unioning legacy grants. Preserve identity and source policy, resolve conflicts with the author, then remove the duplicate only in the migrated source. See M0.
- **Rollback:** R0 restores the legacy declaration with its paired validator; it must not union it with a surviving active definition or revive access.

### D02: AgentSet capabilities

- **Owner and basis:** [RFC-0013](../../rfcs/RFC-0013-actor-model.md) and [RFC-0014](../../rfcs/RFC-0014-effective-agent-configuration.md) (Draft); [Agent Identity Migration](../agent-identity-migration.md); `schemas/agents.schema.json#/properties/agents/items/properties/capabilities`.
- **Current:** `AgentSet.agents[].capabilities` is explicitly deprecated and structurally checked. It grants no authority and is not merged into an active definition.
- **Proposed disposition:** Prefer compact AgentSet identity and explicit AgentDefinitionSet `components.capabilityRefs`; retention/removal remains pending G0, not scheduled.
- **Affected consumers:** Authors, AgentSet schema consumers, definition selectors, semantic validators and future hosts.
- **Removal/change condition:** G0 plus complete reviewed definition/profile closure for `capabilities`, no authority broadening, and maintained legacy/preferred/conflict evidence.
- **Migration:** Resolve each requested action in CapabilitySet; a selected capability remains distinct from permission. Preserve identity and source policy, resolve conflicts with the author, then remove the duplicate only in the migrated source. See M0.
- **Rollback:** R0 restores the legacy declaration with its paired validator; it must not union it with a surviving active definition or revive access.

### D03: AgentSet context access

- **Owner and basis:** [RFC-0013](../../rfcs/RFC-0013-actor-model.md) and [RFC-0014](../../rfcs/RFC-0014-effective-agent-configuration.md) (Draft); [Agent Identity Migration](../agent-identity-migration.md); `schemas/agents.schema.json#/properties/agents/items/properties/contextAccess`.
- **Current:** `AgentSet.agents[].contextAccess` is explicitly deprecated and structurally checked. It grants no authority and is not merged into an active definition.
- **Proposed disposition:** Prefer compact AgentSet identity and explicit AgentDefinitionSet `components.contextSourceRefs`; retention/removal remains pending G0, not scheduled.
- **Affected consumers:** Authors, AgentSet schema consumers, definition selectors, semantic validators and future hosts.
- **Removal/change condition:** G0 plus complete reviewed definition/profile closure for `contextAccess`, no authority broadening, and maintained legacy/preferred/conflict evidence.
- **Migration:** Resolve the same ContextSet sources and preserve source access/classification boundaries. Preserve identity and source policy, resolve conflicts with the author, then remove the duplicate only in the migrated source. See M0.
- **Rollback:** R0 restores the legacy declaration with its paired validator; it must not union it with a surviving active definition or revive access.

### D04: AgentSet memory access

- **Owner and basis:** [RFC-0013](../../rfcs/RFC-0013-actor-model.md) and [RFC-0014](../../rfcs/RFC-0014-effective-agent-configuration.md) (Draft); [Agent Identity Migration](../agent-identity-migration.md); `schemas/agents.schema.json#/properties/agents/items/properties/memoryAccess`.
- **Current:** `AgentSet.agents[].memoryAccess` is explicitly deprecated and structurally checked. It grants no authority and is not merged into an active definition.
- **Proposed disposition:** Prefer compact AgentSet identity and explicit AgentDefinitionSet `components.memoryScopes`; retention/removal remains pending G0, not scheduled.
- **Affected consumers:** Authors, AgentSet schema consumers, definition selectors, semantic validators and future hosts.
- **Removal/change condition:** G0 plus complete reviewed definition/profile closure for `memoryAccess`, no authority broadening, and maintained legacy/preferred/conflict evidence.
- **Migration:** Resolve the same MemorySet scopes and retain independent consumer, writer and retention constraints. Preserve identity and source policy, resolve conflicts with the author, then remove the duplicate only in the migrated source. See M0.
- **Rollback:** R0 restores the legacy declaration with its paired validator; it must not union it with a surviving active definition or revive access.

### D05: AgentSet autonomy

- **Owner and basis:** [RFC-0013](../../rfcs/RFC-0013-actor-model.md) and [RFC-0014](../../rfcs/RFC-0014-effective-agent-configuration.md) (Draft); [Agent Identity Migration](../agent-identity-migration.md); `schemas/agents.schema.json#/properties/agents/items/properties/autonomyLevel`.
- **Current:** `AgentSet.agents[].autonomyLevel` is explicitly deprecated and structurally checked. It grants no authority and is not merged into an active definition.
- **Proposed disposition:** Prefer compact AgentSet identity and explicit AgentDefinitionSet `autonomyLevel`; retention/removal remains pending G0, not scheduled.
- **Affected consumers:** Authors, AgentSet schema consumers, definition selectors, semantic validators and future hosts.
- **Removal/change condition:** G0 plus complete reviewed definition/profile closure for `autonomyLevel`, no authority broadening, and maintained legacy/preferred/conflict evidence.
- **Migration:** Move the requested autonomy to the definition and retain project/task/workflow/human narrowing; do not raise autonomy. Preserve identity and source policy, resolve conflicts with the author, then remove the duplicate only in the migrated source. See M0.
- **Rollback:** R0 restores the legacy declaration with its paired validator; it must not union it with a surviving active definition or revive access.

### D06: AgentSet provider preferences

- **Owner and basis:** [RFC-0013](../../rfcs/RFC-0013-actor-model.md) and [RFC-0014](../../rfcs/RFC-0014-effective-agent-configuration.md) (Draft); [Agent Identity Migration](../agent-identity-migration.md); `schemas/agents.schema.json#/properties/agents/items/properties/providerPreferences`.
- **Current:** `AgentSet.agents[].providerPreferences` is explicitly deprecated and structurally checked. It grants no authority and is not merged into an active definition.
- **Proposed disposition:** Prefer compact AgentSet identity and explicit AgentDefinitionSet `components.modelProfileRef`; retention/removal remains pending G0, not scheduled.
- **Affected consumers:** Authors, AgentSet schema consumers, definition selectors, semantic validators and future hosts.
- **Removal/change condition:** G0 plus complete reviewed definition/profile closure for `providerPreferences`, no authority broadening, and maintained legacy/preferred/conflict evidence.
- **Migration:** Create/reuse a reviewed ModelProfileSet preserving provider/model constraints and fallback intent; do not translate preferences into an eligibility grant. Preserve identity and source policy, resolve conflicts with the author, then remove the duplicate only in the migrated source. See M0.
- **Rollback:** R0 restores the legacy declaration with its paired validator; it must not union it with a surviving active definition or revive access.

### D07: AgentSet extensions

- **Owner and basis:** [RFC-0013](../../rfcs/RFC-0013-actor-model.md) and [RFC-0014](../../rfcs/RFC-0014-effective-agent-configuration.md) (Draft); [Agent Identity Migration](../agent-identity-migration.md); `schemas/agents.schema.json#/properties/agents/items/properties/extensions`.
- **Current:** `AgentSet.agents[].extensions` is explicitly deprecated and structurally checked. It grants no authority and is not merged into an active definition.
- **Proposed disposition:** Prefer compact AgentSet identity and explicit AgentDefinitionSet `components.extensionRefs`; retention/removal remains pending G0, not scheduled.
- **Affected consumers:** Authors, AgentSet schema consumers, definition selectors, semantic validators and future hosts.
- **Removal/change condition:** G0 plus complete reviewed definition/profile closure for `extensions`, no authority broadening, and maintained legacy/preferred/conflict evidence.
- **Migration:** Resolve the same ExtensionSet declarations; selecting a component does not enable, load or authorize it. Preserve identity and source policy, resolve conflicts with the author, then remove the duplicate only in the migrated source. See M0.
- **Rollback:** R0 restores the legacy declaration with its paired validator; it must not union it with a surviving active definition or revive access.

### D08: Scalar approval appliesTo

- **Owner and basis:** [RFC-0007](../../rfcs/RFC-0007-approval-gates.md) and [RFC-0015](../../rfcs/RFC-0015-typed-references.md) (Draft); [Approval Gate Targets](../approval-gate-targets.md); `schemas/common.schema.json#/$defs/approvalGate/properties/appliesTo`.
- **Current:** Scalar `appliesTo` is deprecated, schema-valid, mutually exclusive with typed `targets`, and not semantically resolved.
- **Proposed disposition:** Prefer explicit kind/ID and workflow scope where required. Retain the legacy syntax until a separately adopted removal boundary.
- **Affected consumers:** Project authors, gate editors, schema/semantic validators, policy reviewers and future approval hosts.
- **Removal/change condition:** G0 plus an author-confirmed target kind/scope for every affected scalar; no cross-kind search or guessed authority.
- **Migration:** Resolve intended declarations, produce exact typed targets, validate attachments and review all gate users. Ambiguity leaves the original and requires human review (M0).
- **Rollback:** R0 restores the scalar and original tools; do not pretend it had resolved authority or keep both mutually exclusive fields.

### D09: Boolean provider training policy

- **Owner and basis:** [RFC-0010](../../rfcs/RFC-0010-provider-selection.md) (Draft); [Provider Constraints](../provider-constraints.md); `schemas/providers.schema.json#/$defs/providerConstraints/properties/allowTrainingUse`.
- **Current:** `allowTrainingUse` is deprecated, schema-valid and mutually exclusive with `trainingUse`.
- **Proposed disposition:** Prefer explicit `trainingUse`; keep false/true/unknown intent distinct. No removal date is selected.
- **Affected consumers:** Provider/model policy authors, eligibility validators, fallback planners and future adapters.
- **Removal/change condition:** G0 plus reviewed training, classification, fallback and approval consequences for every affected model/profile.
- **Migration:** False maps to prohibited. Map true to allowed only with reviewed intent; otherwise explicitly review requires_approval/unspecified. Do not manufacture consent (M0).
- **Rollback:** R0 restores the original boolean/schema pair; an old allowance does not authorize processing or reverse remote training/data retention.

### D10: Provider capabilities vocabulary

- **Owner and basis:** [RFC-0010](../../rfcs/RFC-0010-provider-selection.md) (Draft); [Provider Features](../provider-features.md); `schemas/providers.schema.json#/properties/providers/items/properties/capabilities`.
- **Current:** Provider `capabilities` is a deprecated feature-label vocabulary, not CapabilitySet action references; it cannot coexist with `features`.
- **Proposed disposition:** Prefer the closed provider `features` vocabulary. Retain old form until a reviewed, versioned cutover.
- **Affected consumers:** Provider authors, schema consumers, selection/model-profile tools and extension adapters.
- **Removal/change condition:** G0 plus exact feature mapping, no action-permission inference, and negative/conflict fixtures for the supported vocabulary.
- **Migration:** Map supported labels to the reviewed features with explicit author handling of unknown labels; do not search action IDs. Remove the old key only in the migrated source (M0).
- **Rollback:** R0 restores old feature labels and their schema; it does not grant technical capabilities or authorize provider invocation.

## Core Decisions Required Before A Stable Included Contract: C01-C18

All entries below are **pending stabilization decisions**. They name a proposal
or a decision to retain/exclude, not an enacted behavior change. Their presence
is a reason to review the included contract before 1.0, not to silently broaden
current validators or remove supported input.

### C01: Language version and snapshot compatibility

- **Owner and basis:** [RFC-0002](../../rfcs/RFC-0002-core-manifest-model.md) (Accepted foundation, fields still Draft); [NF-121 decision](../0.8/version-decision.md), [Versioning](../versioning.md).
- **Current:** All 17 kinds select 0.1. Current tools reject 0.2. Exact historical 0.1 schema acceptance differs, including the retained opaque credential-policy counterexample.
- **Proposed disposition:** Before a stable included contract, select an explicit language delta or a documented retain decision. A new dialect must name dispatch/schema/example/tool support; do not rename 0.1 to the repository milestone.
- **Affected consumers:** All authors, schema selectors, validators, editors, CLI/API clients and claim publishers.
- **Removal/change condition:** G0 plus a reviewed compatibility table for every supported historical source/target pair; 1.0/Draft removal is a separate evidence-backed decision.
- **Migration:** Preserve exact source/schema/input pins, classify semantic versus structural deltas and test supported/rejected versions. C09 owns credential intent; changing only specVersion is not conversion (M0).
- **Rollback:** R0 restores the paired snapshot. Historical schema acceptance does not permit unsafe policy or unqualified execution.

### C02: Core slots, open fields and local discovery

- **Owner and basis:** [RFC-0002](../../rfcs/RFC-0002-core-manifest-model.md), [RFC-0016](../../rfcs/RFC-0016-core-profile-and-discovery.md) (Draft slice); [Core Profile](../core-profile.md), [Discovery](../manifest-discovery.md), [Schema Design](../schema-design-notes.md).
- **Current:** Seventeen Draft kinds, profile-qualified optional modules and dependency closure; one Project, bounded explicit local sources, unique Workflow identities. Singular workflow/plural workflows are mutually exclusive valid hints. Many objects allow extra properties; strict typed-reference objects do not.
- **Proposed disposition:** Freeze the included kind/field/cardinality and unknown-field policy, parse/discovery precedence and omission semantics. Retain valid singular hints unless a separate change is accepted; singular is not one of the ten deprecated annotations.
- **Affected consumers:** Manifest generators, schema engines, discovery/workspace adapters, example owners and all consumers of extra metadata.
- **Removal/change condition:** G0 plus exact accepted/rejected parser, root containment, alias/duplicate-key, discovery and unknown-property cases; do not introduce implicit scans, bundles or remote reads.
- **Migration:** For supported multi-workflow adoption, preserve file identity and replace the singular hint with an explicit nonempty unique list. Inventory extension/unknown fields before any tightening; never discard them silently (M0).
- **Rollback:** R0 retains original source lists, omitted-module meaning and metadata; a source hint must not become authority to read outside root.

### C03: Participant identity and legacy resolution

- **Owner and basis:** [RFC-0013](../../rfcs/RFC-0013-actor-model.md) (Draft); [Actor Model Migration](../actor-model-migration.md), [Identity Migration](../agent-identity-migration.md).
- **Current:** ActorSet is optional. Presence selects explicit ActorSet mode; absence retains Project-maintainer/mixed-AgentSet participant resolution. Omitted explicit actors do not fall back to legacy names.
- **Proposed disposition:** Select the stable identity mode and coexistence rule explicitly. Requiring ActorSet, changing actor kinds/bridges, case rules or relationship resolution is a separate breaking decision.
- **Affected consumers:** Participant authors, owner/reference resolvers, approval/handoff tools and future principal-binding hosts.
- **Removal/change condition:** G0 plus exact human/agent/automation/service/authority mappings, cycle/ambiguity evidence and a declared legacy support window if retiring fallback.
- **Migration:** Classify existing participants, preserve IDs, create typed actor/agent/integration relationships and review all owner/approver/consumer edges; never guess a human principal from a display name (M0).
- **Rollback:** R0 restores the complete participant assembly and its resolution mode; restoring one AgentSet file must not silently switch authority mode.

### C04: Active definitions and resource lifecycle links

- **Owner and basis:** [RFC-0004](../../rfcs/RFC-0004-agent-definition-versioning.md) and [RFC-0014](../../rfcs/RFC-0014-effective-agent-configuration.md) (Draft); [Effective Configuration](../effective-agent-configuration.md), [semantic inventory](../semantic-reference-inventory.md).
- **Current:** Normal selection requires one complete unscoped active definition; draft-only declarations are review data. Prompt/retrieval eligibility is Partial; replaces/affectedWorkflows links have gaps. Earlier-draft components.memoryPolicyRef is explicitly rejected; components.memoryScopes selects scopes, not an equivalent arbitrary policy ID.
- **Proposed disposition:** Freeze eligibility, active/scoped selection, lifecycle/replacement and dependency-review rules before stable use. Retain current fail-closed selection until a reviewed amendment; do not activate latest-by-order or deprecated-field unions.
- **Affected consumers:** Agent/definition/model/prompt/retrieval authors, selectors, semantic validators, inspectors and future hosts.
- **Removal/change condition:** G0 plus uniqueness, lifecycle/review, replacement-cycle and affected-workflow evidence. Acceptance of scoped activation or complete derived resolution requires its own decision.
- **Migration:** Complete definition metadata and exact component closure; review historical memoryPolicyRef intent instead of mechanically renaming an ID into memoryScopes. Map replacement links and re-review behavior (M0; D01-D07).
- **Rollback:** R0 restores definition and all selected resource revisions together; rollback cannot auto-reactivate retired behavior, union legacy requests or bypass approval.

### C05: Typed reference adoption and ambiguous prompt targets

- **Owner and basis:** [RFC-0015](../../rfcs/RFC-0015-typed-references.md) (Draft); [Typed References](../typed-references.md), [Deferred Field Contracts](../semantic-reference-inventory.md#deferred-field-contracts).
- **Current:** Only fields whose schema opts in accept typed/scalar unions. PromptSet.promptSets[].prompts[].appliesTo[] still has no precise allowed kind/scope contract and must not be resolved by generic ID search.
- **Proposed disposition:** Decide each included scalar/typed boundary and the prompt target-kind/scope grammar before stability, or explicitly exclude that unresolved semantic contract. No field-wide conversion is implied by reusable primitives.
- **Affected consumers:** Prompt authors, ID generators, editors, field resolvers and NF-SEMANTIC consumers.
- **Removal/change condition:** G0 plus field-specific allowed kinds, scope, coexistence and collision/ambiguity fixtures. Undefined included core meanings must be resolved, not scored as conformance.
- **Migration:** Resolve author intent per field; preserve scalar syntax where it remains supported. Introduce typed targets only under an accepted field contract; stop at ambiguous prompt targets (M0).
- **Rollback:** R0 restores field forms and their exact resolver/schema; never strip kind/scope if that would reintroduce ambiguous authority.

### C06: Task and workflow dependency meaning

- **Owner and basis:** [RFC-0015](../../rfcs/RFC-0015-typed-references.md), [RFC-0016](../../rfcs/RFC-0016-core-profile-and-discovery.md) (Draft); [Work Reference Namespaces](../work-reference-namespaces.md), [Workflows](../manifest-reference.md).
- **Current:** Workflow steps have workflow-wide IDs, tasks assembly-scoped IDs. Exact task/step dependency lookup is Partial: cycle, reachability and terminal-state semantics are broader work; cross-workflow ordering is unsupported.
- **Proposed disposition:** Freeze graph edge namespaces, cycle/ordering/terminal-state rules for the included stable profile. Do not silently change to stage-local IDs or infer cross-workflow scheduling.
- **Affected consumers:** Task/workflow authors, graph renderers, semantic validators, planners and future schedulers.
- **Removal/change condition:** G0 plus missing/wrong-scope/duplicate/cycle and unsupported-cross-workflow cases, distinguishing a static graph from executable scheduling.
- **Migration:** Preserve workflow and step ownership, rewrite edges explicitly only after the selected graph contract is accepted, and review collisions and approval dependencies (M0).
- **Rollback:** R0 restores complete graphs and paired static tooling; file restoration cannot cancel running work or undo scheduler state.

### C07: Artifacts and handoff provenance

- **Owner and basis:** [RFC-0015](../../rfcs/RFC-0015-typed-references.md) (Draft); [Handoffs](../handoff-protocol.md), [Work Reference Namespaces](../work-reference-namespaces.md), [semantic inventory](../semantic-reference-inventory.md).
- **Current:** Artifact IDs are assembly-wide; handoff artifact lookup is Partial and TaskSet.tasks[].artifacts[].producedBy is a Gap. Existence of a declaration is not production, order, acceptance or a completed handoff.
- **Proposed disposition:** Freeze producer identity, artifact namespace, handoff cardinality/acceptance and evidence meaning for included stable contracts; keep operational acceptance outside unsupported static claims.
- **Affected consumers:** Task/handoff authors, artifact indexers, semantic validators, reviewers and future stateful hosts.
- **Removal/change condition:** G0 plus unique artifact/producer and handoff-edge/evidence cases; a task-local artifact interpretation or remote import needs a separate contract.
- **Migration:** Preserve artifact IDs and source/producer identities, resolve all handoff endpoints and repair ambiguous provenance with author review, not document order (M0).
- **Rollback:** R0 restores the whole declaration graph; previously delivered/imported artifacts or acceptance events need separate compensation.

### C08: Permission and security-policy composition

- **Owner and basis:** [RFC-0022](../../rfcs/RFC-0022-security-policy-composition.md) (Draft); [Security Model](../security-model.md), [Permissions](../security-model.md), [Capability Model](../capability-model.md).
- **Current:** Capability and permission declarations are separate; references do not grant access. The broader actor/project/task/workflow/context/extension policy composition is a Draft proposal, not a complete evaluator.
- **Proposed disposition:** Choose normative precedence, deny/approval handling, scope, delegation, revocation and failure behavior for included core semantics before stability. No default widening or runtime enforcement is introduced here.
- **Affected consumers:** Policy authors, approval reviewers, semantic tooling, adapters and future hosts.
- **Removal/change condition:** G0 plus explicit conflicts, missing authority, denial, expiry/revocation and redaction cases for any claimed evaluator; an included security rule needs a determinate meaning even without a runtime.
- **Migration:** Compare effective requested and allowed scopes with the owner, retain denials and explicit approval, and stage any behavior-significant change under a version decision (M0).
- **Rollback:** R0 cannot restore an unsafe effective grant; rollback of effects/credentials or revocation needs explicit human authorization.

### C09: Typed credential and network policy cutovers

- **Owner and basis:** [RFC-0022](../../rfcs/RFC-0022-security-policy-composition.md) (Draft); [Credential Handling](../credential-handling.md), [Network Policy](../network-access-policy.md), [retained 0.8 counterexample](../0.8/version-decision.md#retained-compatibility-counterexample).
- **Current:** Current credential policy is typed and external-only; the old foundation opaque string is rejected. Network declarations have a structured deny-by-default contract; advisory legacy text is not executable authority.
- **Proposed disposition:** Make accepted policy shapes/defaults and the historical narrowing explicit in the stable boundary. Do not re-accept opaque credential values merely to label all 0.1 snapshots compatible.
- **Affected consumers:** Project/policy authors, schema validators, secret brokers, network-policy consumers and future hosts.
- **Removal/change condition:** G0 plus explicit actor/target/purpose, credential, network, approval and audit mappings and preserved original rejection evidence; no secret/network effect is a migration test by default.
- **Migration:** Preserve old policy evidence and ask its owner to express reviewed external-only bindings and deny/approval posture. A syntactically valid deny example is not a lossless translation of unknown old policy (M0).
- **Rollback:** R0 may reproduce old structural acceptance only in its bounded authoring context; it never restores credentials, network connectivity or old unsafe authority.

### C10: Approval and human-override authority

- **Owner and basis:** [RFC-0007](../../rfcs/RFC-0007-approval-gates.md), [RFC-0017](../../rfcs/RFC-0017-human-override.md) (Draft); [Approval Gates](../approval-gates.md), [Human Override](../human-override.md).
- **Current:** Typed targets and ActorSet-based human authority are authored contracts. Declarations/reviewer names are not authenticated decisions. No live interruption, revocation or automatic resume is qualified.
- **Proposed disposition:** Freeze eligible human authority, decision lifetime/scope, veto/failure and resume conditions for the stable included contract; D08 owns the scalar migration. Runtime services remain separately qualified.
- **Affected consumers:** Gate/override authors, reviewers, audit clients, semantic validators and future operation hosts.
- **Removal/change condition:** G0 plus author-confirmed target scope and human-only authority; accepted rejection, stale approval, remain_blocked and explicit resume rules must survive cutover.
- **Migration:** Resolve gate users and human representation, preserve scope/lifetime evidence and re-obtain human decisions if meaning changes. Do not turn a declaration into approval (M0).
- **Rollback:** R0 preserves blocked/revoked states; restoring a file cannot resurrect a consumed approval or automatically resume work.

### C11: Context, memory, prompts and retrieval policy meaning

- **Owner and basis:** [RFC-0004](../../rfcs/RFC-0004-agent-definition-versioning.md), [RFC-0008](../../rfcs/RFC-0008-memory-retention.md) (Draft); [Context](../context-model.md), [Memory](../memory-model.md), [Prompts](../prompt-sets.md), [Retrieval](../retrieval-profiles.md).
- **Current:** Declarations describe classification, access, freshness, retention, consumers/writers, prompt provenance and retrieval revisions. Context deniedActors is a Gap; prompt/retrieval lifecycle eligibility is Partial; complete policy and backend effects are unimplemented.
- **Proposed disposition:** Freeze included privacy, freshness/retention, read/write, citation, revision and cross-scope reuse semantics. Preserve the distinction between a source/profile reference and actual retrieval or storage authorization.
- **Affected consumers:** Source/memory/prompt/retrieval authors, validators, privacy reviewers and future backends.
- **Removal/change condition:** G0 plus explicit denied-actor and version/lifecycle rules, safety-review/classification and stale/citation cases; no silent expansion through new defaults.
- **Migration:** Pin prompt/index/corpus and policy revisions, preserve purpose/classification/retention/citations, review affected definitions and unsupported intent, and record any non-equivalence (M0).
- **Rollback:** R0 restores the full selected policy/resource tuple; expired/deleted data, retrieval disclosure or model-visible prompt content cannot be undone by YAML.

### C12: Provider and model selection semantics

- **Owner and basis:** [RFC-0010](../../rfcs/RFC-0010-provider-selection.md) (Draft); [Provider Features](../provider-features.md), [Constraints](../provider-constraints.md), [Model Profiles](../model-profiles.md), [Provider Abstraction](../provider-abstraction.md).
- **Current:** Closed feature/constraint declarations, provider/model pins and requested fallback exist. They neither grant actions nor prove live eligibility, availability, price or model identity; D09/D10 remain compatibility forms.
- **Proposed disposition:** Freeze feature/constraint meanings, preference precedence, pinned/floating alias and fallback rules for included stable semantics; actual provider invocation stays E02.
- **Affected consumers:** Provider/model authors, eligibility and policy tools, adapter authors and audit consumers.
- **Removal/change condition:** G0 plus supported/unknown constraint and fallback cases, explicit revision/alias handling and preserved provider neutrality; no implicit permission or training consent.
- **Migration:** Review exact provider/model/profile pins and constraint equivalence, migrate D09/D10 only under their routes and compare all fallback candidates (M0).
- **Rollback:** R0 restores selected declarations without treating a historical provider/model as live or reversing remote training, retention, usage or cost.

### C13: Event and audit meaning

- **Owner and basis:** [RFC-0009](../../rfcs/RFC-0009-event-envelope.md) (Draft); [Events](../events.md), [Event Interoperability](../event-interoperability.md), [Audit Storage](../event-audit-storage-boundary.md).
- **Current:** EventSet declares types; event instances, projections, evidence and storage receipts are distinct. Gate/model/prompt/retrieval/memory audit-event references have gaps; no general emitter/transport/store is qualified.
- **Proposed disposition:** Freeze included envelope identity, actor/subject/correlation/causation, ordering, payload/redaction and audit-before-effect semantics; separate external mappings and persistence from declaration validity.
- **Affected consumers:** Event authors, semantic validators, audit/projection consumers and future stores/hosts.
- **Removal/change condition:** G0 plus exact reference and event identity/redaction cases and an explicit boundary for omitted operational guarantees; unsupported emission/persistence cannot become passed.
- **Migration:** Version event/mapping contracts independently, resolve audit references and retain original events with lineage/corrections rather than rewriting history (M0).
- **Rollback:** R0 restores authoring/projection versions; published events, deletions, audit durability and remote deliveries require separate compensation (E08).

### C14: Public diagnostic compatibility

- **Owner and basis:** [RFC-0005](../../rfcs/RFC-0005-validation-strategy.md), [RFC-0011](../../rfcs/RFC-0011-reference-cli-scope.md) (Draft); [Diagnostic Catalog](../diagnostic-code-catalog.md), [NF-121 dispositions](../0.8/interoperability-resolution.md).
- **Current:** No code is Stable. Schema-helper/unknown-kind diagnostics, declaration-origin versus redacted-target locators, and eligible-Project cascades differ by interface. Five 0.8 differences remain findings, not a proven implementation defect.
- **Proposed disposition:** Select stable condition/code/severity/details/order/truncation/redaction/remediation contracts and name which interfaces share them. Do not erase multiplicity or fill absent data to obtain parity.
- **Affected consumers:** Editors, CI rules, API/CLI clients, independent validators and support tooling.
- **Removal/change condition:** G0 plus versioned diagnostic consumers and retained unknown-kind, outside-root and unsupported-dialect counterexamples. A changed meaning needs its own compatibility decision even without schema changes.
- **Migration:** Pin producer/interface versions, map only accepted semantically equivalent fields, keep raw and normalized reports and requalify changed conditions. Message prose alone is not a machine ABI (M0).
- **Rollback:** R0 restores producer and consumer together; never alias distinct meanings or suppress the original discrepancy to satisfy old automation.

### C15: Library, CLI commands and output envelopes

- **Owner and basis:** [RFC-0011](../../rfcs/RFC-0011-reference-cli-scope.md) (Draft broader scope), adopted [0.5 profile](../0.5-cli-contract.md), [RFC-0025](../../rfcs/RFC-0025-reference-implementation-architecture.md) (Accepted bounded architecture); [CLI Compatibility](../reference-cli-compatibility.md).
- **Current:** Published matching validation/CLI 0.5.0-alpha.1 support bounded validate/inspect/static graph, help/version, output 0.5-preview.1. Repository CLI and Python evaluation envelopes 0.4-draft belong to different subjects. Source inspection is declared-only, and init/full semantics/runtime are not public reference support.
- **Proposed disposition:** Select the API, command grammar, exit codes, envelope schema and effect budget to stabilize; retire or retain prototype consumers explicitly. Keep pure library and filesystem adapter/host boundaries independent.
- **Affected consumers:** Library importers, workspace adapters, shell/CI/editor clients, packagers and experimental CLI consumers.
- **Removal/change condition:** G0 plus exact matching package/API/output fixtures, no hidden effects, explicit supported runtime/target pairing and scoped package qualification for changed bytes.
- **Migration:** Pin interfaces, update each consumer for its actual grammar/envelope and preserve not-run/unsupported meanings. Keep historical repository init separate; no automatic migrate command is added (M0).
- **Rollback:** R0 restores the genuine package/schema/runtime pairing and original source. Native install upgrade/rollback evidence and external state are separate, not implied by this inventory.

### C16: Extension declarations, lifecycle and registry metadata

- **Owner and basis:** [RFC-0006](../../rfcs/RFC-0006-extension-namespaces.md) (Draft); [Extension Registry](../extension-registry.md), [0.7 Compatibility](../0.7/extension-compatibility.md), [Extension Model](../extensions.md).
- **Current:** Unknown structurally valid namespace/metadata remains inert. Authored lifecycle and registry revoked/withdrawn/history states are different domains. Published CLI leaves extensionProfiles/runtime not-run; fixture compatibility reasons are not public CLI diagnostic codes.
- **Proposed disposition:** Freeze core preservation, namespace/lifecycle meanings, exact compatibility pins and unsupported handling. Do not require every tool to execute profiles or equate authored stable with a stable implementation.
- **Affected consumers:** Extension authors, schema/registry clients, editors, compatibility checkers and future loaders.
- **Removal/change condition:** G0 plus namespace/profile/source/dialect/attachment and historical downgrade evidence. Any rejection/preservation change must distinguish schema, metadata compatibility and executable support.
- **Migration:** Preserve old registry snapshots; create explicit exact-version successors and retain owner/provenance/replacement history. Never auto-select a successor for a revoked row (M0).
- **Rollback:** R0 may restore a historical reader for inspection; known revocation/history or denial must not be downgraded to regain operation authority.

### C17: Stable scope, claims and acceptance language

- **Owner and basis:** [RFC-0003](../../rfcs/RFC-0003-conformance-levels.md) (Draft), [RFC-0024](../../rfcs/RFC-0024-single-maintainer-governance.md) (Accepted); [Conformance Claims](../conformance-claims.md), [Feature Status Registry](../feature-status-registry.md).
- **Current:** All manifest contracts are Draft; Accepted foundations/developer architecture are narrower decisions. claimVersion 0.1 validates a standalone record, not the named subject or its evidence. Common 141-case support does not cover all 447 cases.
- **Proposed disposition:** Before 1.0, select the stable core/profile vocabulary and required evidence, support/limitation wording and independent version/subject fields. An implementation can make a smaller truthful claim; do not promote all Draft/Experimental rows.
- **Affected consumers:** Specification/claim publishers, validators, reviewers, release/support maintainers and independent implementers.
- **Removal/change condition:** G0 plus named stable scope and source-bound evidence. Single-maintainer review must remain labeled; no invented independent reviewer, certification, target support or full parity.
- **Migration:** Reissue a changed claim for the actual subject/version/evidence and retain old records. Classify excluded surfaces and missing evidence explicitly rather than changing old findings (M0).
- **Rollback:** R0 restores reader/claim compatibility, never rewrites an issued decision or turns a withdrawn/unsupported claim into authority.

### C18: Schema identity and artifact compatibility

- **Owner and basis:** [RFC-0002](../../rfcs/RFC-0002-core-manifest-model.md) (Accepted foundation); [Schema Bundle Publication](../schema-bundle-publication.md), [Schema Guide](../../schemas/README.md), [Versioning](../versioning.md).
- **Current:** Repository schema snapshots are selected by exact revision. Canonical schema IDs are not version-qualified; the future independent bundle must currently contain one specVersion. The CLI ships its own pinned schema payload/index.
- **Proposed disposition:** Select stable schema IDs/dispatch/reference closure and immutable artifact/index compatibility before promising multi-version coexistence or independent distribution. A public bundle itself need not ship for core stability.
- **Affected consumers:** Schema caches/engines, editor integrations, offline packagers, CLI builders and independent validators.
- **Removal/change condition:** G0 plus no ID collision across supported versions, exact inventory/local-ref closure and separately versioned artifact/index decisions; never replace published bytes in place.
- **Migration:** Choose and qualify a distinct schema namespace/resolver or explicitly supported single-version policy; update caches, references, manifests/tools and hashes as the accepted language delta requires (M0).
- **Rollback:** R0 restores the complete artifact and resolver/cache pairing; retain published snapshots rather than retagging or mutating their contents.

## Experimental Or Out-Of-Core Implementation Changes: E01-E08

These are explicit **scope exclusions, not implemented replacements or promises**.
If selected for a later stable claim, their owning decision and row-specific
conditions become applicable. Core declaration meanings in C01-C18 remain
separate obligations; excluding a runtime does not excuse ambiguous core policy.

### E01: General runtime and fixture-host promotion

- **Owner and basis:** [RFC-0025](../../rfcs/RFC-0025-reference-implementation-architecture.md) (Accepted developer/design scope), [historical RFC-0023](../../rfcs/RFC-0023-runtime-architecture-decision.md) (Draft/not-ready), [host scope](../0.6/runtime-prototype-scope.md).
- **Current:** The source host supports one synthetic offline operation; full workflow execution, OS containment and general NF-RUNTIME support are not claimed.
- **Proposed disposition:** Keep general runtime/host implementation outside the stable-core delivery promise unless separately scoped and accepted. This inventory does not select a new runtime or reopen the rejected architecture.
- **Affected consumers:** Future host/API/state consumers, operators, packagers and security reviewers.
- **Removal/change condition:** G0 plus independent runtime/API/state, threat-boundary, target, dependency and applicable publisher-trust qualification before promotion; a green fixture run is insufficient.
- **Migration:** Version host inputs/state and package boundaries explicitly; retain actual predecessor artifacts and stop on unqualified effects/targets (M0).
- **Rollback:** R0 is authoring-only. Runtime upgrade/rollback must use real artifacts and state/side-effect compensation, not a restored fixture file.

### E02: Live provider adapters and fallback execution

- **Owner and basis:** [RFC-0010](../../rfcs/RFC-0010-provider-selection.md) (Draft); [Provider Adapter Boundary](../provider-adapter-boundary.md).
- **Current:** Provider/model eligibility declarations and adapter boundaries exist, but no live selection, invocation or fallback engine is qualified.
- **Proposed disposition:** Keep live adapters, remote sessions, streaming/tool invocation, retries and actual-model detection outside current core implementation claims; C12 still owns their declarative meaning.
- **Affected consumers:** Future adapter/host implementers, provider account owners and usage/audit consumers.
- **Removal/change condition:** G0 plus explicit adapter/API/provider-version compatibility, redaction and credential/network authority; fallback must return to host policy instead of broadening eligibility.
- **Migration:** Use exact reviewed provider/model/adapter pins and a bounded operational cutover; preserve usage/error/provenance interpretation and human approval (M0).
- **Rollback:** R0 cannot reverse billed requests, provider retention or external tool effects; define compensation separately.

### E03: Live GitHub, issue-tracker, MCP and A2A integrations

- **Owner and basis:** [RFC-0020 GitHub](../../rfcs/RFC-0020-github-extension-profile.md), [RFC-0021 issue tracker](../../rfcs/RFC-0021-issue-tracker-extension-profile.md), [RFC-0018 MCP](../../rfcs/RFC-0018-mcp-extension-profile.md), [RFC-0019 A2A](../../rfcs/RFC-0019-mcp-a2a-boundaries.md) (Draft); [profiles](../../extensions/README.md).
- **Current:** All four 0.1-draft profiles are offline experimental policy mappings. They provide no client/server/webhook, issue synchronization, remote task/artifact import or executable integration.
- **Proposed disposition:** Keep each protocol implementation and binding outside stable core implementation claims; if adopted, give each its own profile/protocol compatibility and authority decision, not one blanket version.
- **Affected consumers:** GitHub/issue-tracker operators, MCP server/client and A2A implementers, identity/artifact owners and future hosts.
- **Removal/change condition:** G0 per profile plus exact external protocol/operation coverage, local identity binding, approval, concurrency/retry and untrusted inbound-data evidence.
- **Migration:** Preserve local/external IDs and source provenance. Review GitHub review/check mapping, issue state authority, MCP surface allow-lists and A2A task/artifact ownership separately; never import remote output as a local grant (M0).
- **Rollback:** R0 restores declarations/profile readers; provider writes, callbacks, issue changes and remote tasks need separately authorized compensation.

### E04: Executable extensions and hosted registry operations

- **Owner and basis:** [RFC-0006](../../rfcs/RFC-0006-extension-namespaces.md) (Draft); [Extension Loading Boundary](../extension-loading-boundary.md), [registry model](../extension-registry.md).
- **Current:** Metadata/history verification is separate from implementation discovery, integrity/trust verification, enablement, loading, activation and per-operation authorization; no general loader or hosted registry is implemented.
- **Proposed disposition:** Keep loading/isolation, registry write APIs and live ownership verification outside the stable source milestone; C16 still owns metadata preservation and lifecycle.
- **Affected consumers:** Plugin/registry clients, hosts, namespace owners and security/release operators.
- **Removal/change condition:** G0 plus exact interface/integrity/publisher, isolation, precedence, partial-support and revocation handling evidence before any executable promotion.
- **Migration:** Publish new immutable implementation/profile references and explicit enablement decisions; retain old registry history and inert unknown declarations (M0).
- **Rollback:** R0 must preserve known revocations and denial. Unloading or restoring metadata cannot reverse an extension effect or manufacture publisher trust.

### E05: Manifest bundles and remote source discovery

- **Owner and basis:** [RFC-0012](../../rfcs/RFC-0012-manifest-bundling.md) (Draft); [Manifest Discovery](../manifest-discovery.md).
- **Current:** Current supported inputs are bounded explicit local files and Project hints; no general bundle expansion, remote loading or manifest bundle format is implemented.
- **Proposed disposition:** Keep archive/remote discovery outside core support until its versioned selection, integrity and authority contract is accepted; do not confuse manifest bundles with C18 schema artifacts.
- **Affected consumers:** Manifest authors, loaders, offline distribution tools and future remote source consumers.
- **Removal/change condition:** G0 plus root/path/collision/content-integrity, version/association/cardinality, network and no-implicit-authority evidence for the selected format.
- **Migration:** Materialize reviewed sources within an explicit root and preserve origin/pins; convert only under an accepted format/locator contract rather than changing a local hint into a URL (M0).
- **Rollback:** R0 restores original explicit file inventory; cached remote data, published archives or remote access need separate retention/compensation treatment.

### E06: Derived Agent Assembly and complete semantic implementation

- **Owner and basis:** [RFC-0014](../../rfcs/RFC-0014-effective-agent-configuration.md), [RFC-0005](../../rfcs/RFC-0005-validation-strategy.md) (Draft); [Agent Assembly](../agent-assembly.md), [semantic inventory](../semantic-reference-inventory.md).
- **Current:** Agent Assembly is documentation-defined, not an authored schema or emitted full resolver view. Existing source inspection is declared-only; reference checks and smoke evidence are partial.
- **Proposed disposition:** Keep a complete resolver, machine-readable effective view and broad NF-SEMANTIC claim outside current implementation support. Decide included field meanings in C03-C13 before later promotion.
- **Affected consumers:** Future semantic library/CLI clients, editors, inspectors and runtime assemblers.
- **Removal/change condition:** G0 plus versioned projection fields/state, provenance, blockers, redaction, deterministic ordering and actual full-scope evidence; never reinterpret inspection as effective authorization.
- **Migration:** Introduce a separately versioned derived interface and exact producer/consumer pins, with unsupported/missing meanings explicit (M0).
- **Rollback:** R0 restores the old declared-only producer/consumer pair; it cannot use cached derived output to override authored authority.

### E07: Evaluation candidates and distribution/support promotion

- **Owner and basis:** [RFC-0025](../../rfcs/RFC-0025-reference-implementation-architecture.md) (Accepted bounded choice), [0.8 comparison](../0.8/interoperability-comparison.md), [CLI support](../reference-cli-compatibility.md).
- **Current:** TypeScript/reference tooling and independent Python observations cover the named intersection. Python, Rust and Go evaluation sources and their old evidence are not stable product distributions; five differences and 306 outside-common cases remain.
- **Proposed disposition:** Keep evaluation APIs, new language backends, broader targets/runtimes and native/signing distribution out of stable support unless separately qualified. No winner or performance ranking is selected here.
- **Affected consumers:** Evaluation users, independent implementers, package installers, maintainers and claim consumers.
- **Removal/change condition:** G0 plus exact payload/lock/toolchain/target/lifecycle/security and applicable signing evidence for the actual changed artifact; reuse old evidence only after proving identical applicable inputs.
- **Migration:** Retain frozen candidates/corpus/oracle and genuine predecessors; introduce versioned successor packages/reports without relabeling an experiment as the published product (M0).
- **Rollback:** R0 restores genuine qualified artifacts and their runtime pairing; old target failures or missing signing/containment evidence cannot be converted into passes.

### E08: Operational backends, telemetry and persistent state

- **Owner and basis:** [RFC-0008](../../rfcs/RFC-0008-memory-retention.md), [RFC-0009](../../rfcs/RFC-0009-event-envelope.md) (Draft); [Audit Storage](../event-audit-storage-boundary.md), [Event Interoperability](../event-interoperability.md).
- **Current:** Memory/context retrieval, audit persistence/delivery and CloudEvents/OpenTelemetry mappings are distinct contracts. Mapping/schema/fixture checks do not establish a running backend, transport or durability.
- **Proposed disposition:** Keep actual backend integrations, state formats and remote retention/deletion operations outside the stable-core implementation promise; C11/C13 own included declarations and event meaning.
- **Affected consumers:** Future stores/exporters, retention/privacy owners, operators and audit/projection readers.
- **Removal/change condition:** G0 plus independently versioned state/mapping/transport contracts and actual redaction/order/gap/durability/deletion tests for any advertised guarantee.
- **Migration:** Stage explicit state/export conversions with retained provenance and original records, approved privacy/retention rules and defined loss/non-equivalence (M0).
- **Rollback:** R0 is not state recovery: erased data, disclosed context, delivered telemetry or irreversible audit mutations need explicit backup/compensation and human authority.

## Coverage Map

### Every Current Manifest Kind

All 17 remain Draft. These mappings identify review ownership, not a decision
to include all optional modules in a future stable core/profile.

| Kinds | Inventory ownership |
| --- | --- |
| Project | C01, C02, C08, C09, C10 |
| ActorSet, AgentSet | C03, C05, D01-D07 |
| AgentDefinitionSet, ModelProfileSet, PromptSet, RetrievalProfileSet | C04, C05, C11, C12 |
| TaskSet, Workflow, HandoffSet | C06, C07 |
| CapabilitySet, PermissionSet, ContextSet, MemorySet | C08, C09, C10, C11 |
| ProviderSet | C12, D09, D10 |
| EventSet | C13 |
| ExtensionSet | C16, E03, E04 |

### Every Partial, Gap And Deferred Semantic Row

The baseline [semantic inventory](../semantic-reference-inventory.md) owns
current coverage. These 19 Partial/Gap rows and one Deferred field are carried
forward without upgrading their status. Abbreviated source paths below are
qualified by their owning kind/resource to disambiguate repeated table labels.
Checked example references also remain bounded smoke evidence, covered by
the corresponding core decisions above.

| Owning resource / field | Baseline state | Decision |
| --- | --- | --- |
| AgentDefinitionSet: components.promptSetRef | Partial | C04, C11 |
| AgentDefinitionSet: components.retrievalProfileRef | Partial | C04, C11 |
| ContextSet.contextSources[].access.deniedActors[] | Gap | C03, C11 |
| MemorySet.memoryScopes[].auditEvents[] | Gap | C11, C13 |
| Project.project.approvalGates[].events[] | Gap | C10, C13 |
| ModelProfileSet.modelProfiles[].audit.events[] | Gap | C12, C13 |
| TaskSet.tasks[].dependsOn[] | Partial | C06 |
| TaskSet.tasks[].artifacts[].producedBy | Gap | C07 |
| Workflow.workflow.stages[].steps[].dependsOn[] | Partial | C06 |
| Workflow.workflow.dependencies[].from / .to | Partial | C06 |
| HandoffSet.handoffs[].artifacts[] | Partial | C07 |
| AgentDefinitionSet.agentDefinitions[].replaces | Gap | C04 |
| AgentDefinitionSet: compatibility.affectedWorkflows[] | Gap | C04, C06 |
| PromptSet.promptSets[].compatibility.replaces | Gap | C04, C11 |
| PromptSet: compatibility.affectedWorkflows[] | Gap | C04, C06 |
| PromptSet.promptSets[].audit.events[] | Gap | C11, C13 |
| RetrievalProfileSet: compatibility.replaces | Gap | C04, C11 |
| RetrievalProfileSet: compatibility.affectedWorkflows[] | Gap | C04, C06 |
| RetrievalProfileSet: audit.events[] | Gap | C11, C13 |
| PromptSet.promptSets[].prompts[].appliesTo[] | Deferred | C05 |

### Existing Migration Evidence And Explicit Non-Deprecations

The [0.8 migration corpus](../../fixtures/interoperability/v1/supplemental.json)
retains 15 before/preferred/conflict schema cases for provider features,
trainingUse, singular/plural workflow hints, typed approval targets and the
opaque credential-policy narrowing. It is structural evidence, not lossless
policy translation or a general migration tool. D01-D07 additionally have the
identity/definition checks named in the owning guides. No oracle is changed.

Singular Project workflow hints, legacy participant mode, ordinary scalar
references, and earlier JSON envelopes are not new schema deprecations merely
because they are listed here. A rejected historical memoryPolicyRef or opaque
credential value is not an accepted transitional form. C02-C05/C09/C14/C15 own
those distinctions. The ten D entries exactly correspond to schema annotations;
lifecycle enum values such as retired/removed are not additional deprecated fields.

## Decisions Recorded Now And Decisions Still Needed

NF-122 records these current dispositions: preserve all ten compatibility
forms; retain the 0.1 / Draft version decision and separate version domains;
keep the five original findings, 306 outside-common cases and security/support
limits; select no removal deadline, new runtime, dialect, package or stable claim.
These are preservation of existing decisions, not approval of C01-C18 proposals.

Before a stable included contract, the maintainer must resolve C01-C18 through
their owning decisions, including keep/exclude choices, a support window for
any retired D form, the normative security/human-control boundary, exact
schema/validator and diagnostic/CLI compatibility, and truthful stable claim
scope. E01-E08 stay experimental/out-of-core unless separately adopted and
qualified. Inventory completion does not report these decisions as completed.

Follow-on migration/support preparation and the 0.9 release review have their
own task/acceptance scope. This document does not start them, merge a PR,
promote develop, authorize a tag/release or remove Draft.

## Verification Boundary

Review the schema-derived ten deprecated pointers and 17 kinds against the
[feature registry](../feature-status-registry.md), and the 20 semantic coverage
rows against the owning inventory. Run the existing documentation, feature
registry, structural/negative, identity/definition, actor, approval-target,
provider-feature/constraint, discovery, typed/work-reference and semantic
checks when reviewing this inventory. They verify its current-behavior basis;
they do not execute the proposed replacements or establish stable conformance.
The frozen [0.8 readiness check](../../scripts/release-0-8-readiness-smoke.mjs)
continues to verify unchanged prior evidence, not a new 0.9 release decision.

### NF-122 Verification Result

At the named source baseline, the source audit matched all 36 records to their
owning scopes, all ten exact deprecated schema pointers, all 17 kind names,
and the semantic table's six Partial, thirteen Gap and one Deferred mappings.
All 93 NF-121 source-input digests remain unchanged. This is coverage of the
inventory boundary, not newly passing semantic implementation evidence.

Existing checks passed: documentation navigation/status (235 Markdown files,
2,914 local links), feature-status registry (17 kinds, 25 RFCs, ten deprecated
fields), structural validation (109 manifests / 17 kinds), four negative schema
fixtures, agent identity, actor, active-definition authority, approval targets,
provider features/constraints, discovery, typed/work-reference namespaces and
semantic smoke. The prior 0.8 readiness verifier retains ready-with-notes,
0.1 / Draft, 136 exact matches, five differences and 306 outside-common cases.
No new implementation, migration execution, stable ABI/conformance or release
qualification is asserted by those results. Exact PR-head CI is recorded in
the pull request and task status rather than predicting it in this document.
