# Stable Core 1.0 Contract Index

The normative source is [Accepted RFC-0027](../../rfcs/RFC-0027-stable-core-contracts.md).
Its S1-S6 clauses and C01-C18 dispositions were adopted on **2026-12-05** from
proposal `828813f06275e8c618bcadad11124637010e82b5`; the
[revision-bound decision](../../rfcs/reviews/2026-12-05-stable-core-adoption.md)
records the exact approved text and separate authored-version choice.
This versioned index synchronizes the owning 1.0 domains without rewriting the
0.1 guides used by existing frozen qualification. Legacy links below identify
immutable source bytes, not a blanket adoption of their broader Draft RFCs.
RFC-0027 controls the selected normative meaning; summaries do not expand it.

## Selected Version And Compatibility

- Target authored `specVersion` is **1.0**. Future immutable schema IDs use
  `https://nexflow.dev/schemas/spec/1.0/<existing-schema-filename>` with complete
  same-dialect local references. Schema artifact/package/CLI/diagnostic versions
  are independent. This decision does not publish an endpoint or schema bundle.
- Preserve exact original 0.1 source/schema/reader/policy tuples. No mass version
  substitution or removal of the ten deprecated forms/singular workflow hint.
- Migration must retain before/after/unsupported results and stop for author
  review on unknown target or authority intent. Rollback restores original bytes
  and compatible tools, never revoked authority or external effects.
- PromptSet prompt appliesTo remains an excluded/unsupported semantic contract.
  Optional modules remain optional until claimed scope/dependencies require them.
- Production runtime, live integrations, stable public API/diagnostics, publisher
  signing and additional support obligations remain separate axes.

## Owning Domain Map

| Adopted slice | Immutable 0.1 owning source | Selected 1.0 boundary |
| --- | --- | --- |
| S1/S2 | [Manifest Reference](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/manifest-reference.md) | The adopted vocabulary has 17 declaration kinds, exact required shapes and field-specific references. Project plus authoritative participants is the minimum; optional modules close their dependencies. Unknown required meaning is unsupported, never permission or an inferred default. |
| S1 | [Core Profile](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/core-profile.md) | One Project and authoritative participants remain required. ActorSet takes precedence when present, with explicit AgentSet bridges and documented legacy mode otherwise. A smaller claimed profile must close every required dependency; optional unsupported meaning cannot be counted as evaluated. |
| S1 | [Manifest Discovery](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/manifest-discovery.md) | Discovery uses explicit local inputs and a bounded root/source list. Duplicate singleton kinds, project/workflow ambiguity and escapes fail closed. Singular workflow and plural workflows hints remain mutually exclusive; neither file order nor a loader supplies identity. |
| S2 | [Typed References](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/typed-references.md) | Lexical equality, allowed target kind, cardinality and namespace are field-specific. No trimming, generic cross-kind search or implicit typed conversion is allowed. PromptSet prompt appliesTo has no stable target grammar; dependent semantic claims must be unsupported while preserving authored values. |
| S2/S3 | [Semantic Reference Inventory](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/semantic-reference-inventory.md) | The included target namespaces and exact resolution rules are normative requirements for a 1.0 claimant. Existing Checked/Partial/Gap rows remain implementation evidence at their original scope, not automatic proof of those duties. PromptSet prompt appliesTo remains explicitly excluded/unsupported. |
| S2 | [Actor Model](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/actor-model.md) | ActorSet presence selects authoritative participant lookup without fallback to a same-named legacy participant. Agent bridges are explicit; relationship graphs must resolve without cycles. A declared human or authority is not authenticated approval. |
| S2 | [Effective Agent Configuration](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/effective-agent-configuration.md) | Effective selection requires one complete unscoped active definition for the exact agent and eligible component resources. Replacement lineage is acyclic and same-owner; it does not activate a resource. Missing, scoped-only, duplicate or unsafe authority cannot become an effective grant. |
| S2/S3 | [Work Reference Namespaces](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/work-reference-namespaces.md) | Task/step dependencies have predecessor-to-successor direction and local acyclic scope. Stage order adds no implicit barrier. Artifact identities are assembly-wide, producedBy resolves participants, and declarations do not establish execution or acceptance. |
| S3 | [Handoff Protocol](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/handoff-protocol.md) | All from/to participants and artifacts must resolve with authored cardinality. A handoff declaration is not receipt, successful transfer or operational acceptance. File restoration cannot undo external delivery or resume work. |
| S4 | [Security Model](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/security-model.md) | Applicable domains intersect restrictively with deny precedence and every required gate. Destructive effects require explicit scoped human approval and audit; unknown facts block. Revalidation, revocation, redaction and external-only credentials remain mandatory for a separately claimed enforcing host, not evidence that such a host exists. |
| S2/S4 | [Approval Gates](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/approval-gates.md) | Approval must bind authentic human authority to exact target/scope and policy/input revisions; all applicable gates are conjunctive. Pending, expired, revoked or ambiguous decisions block. Legacy scalar gate appliesTo is non-binding migration data; target-binding claims need typed targets or unsupported. |
| S2/S4 | [Human Override Model](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/human-override.md) | Human authority must resolve completely, veto blocks further applicable effects, and unknown override state stays blocked. Resume needs a new scoped decision and current checks. No file rollback, old allow or timeout restores revoked authority or guarantees cancellation of external effects. |
| S4 | [Credential Handling](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/credential-handling.md) | Credential requirements remain external-only, operation-scoped and mediated, with expiry/revocation and redacted evidence. Authored content cannot disclose a secret/store locator, discover ambient credentials or grant the protected action. Old opaque credential intent must not be guessed during migration. |
| S4 | [Network Access Policy](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/network-access-policy.md) | Structured network policy stays deny-default and exact in actor, purpose, destination, transport, classification and approval scope. Legacy text is advisory. Provider/model selection and fallback grant no connectivity, disclosure or credential authority. |
| S4 | [Context Model](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/context-model.md) | Context deny references must resolve and constrain allowed sources; unknown deny scope cannot enlarge access. Retrieval, freshness, classification and reuse constraints remain separate. Model or retrieved content cannot alter local policy or supply approval. |
| S4 | [Memory Model](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/memory-model.md) | Readers, writers, ownership, retention/deletion and cross-scope reuse keep separate restrictive controls. Mixed classifications retain applicable restrictions. Missing policy cannot broaden reuse; restoring declarations cannot reverse disclosure/deletion or reactivate authority. |
| S2/S4 | [Retrieval Profiles](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/retrieval-profiles.md) | Source/resource/review references remain exact. Retrieval cannot broaden source permissions, freshness, classification or citation constraints. Unknown or unsupported required policy blocks the affected semantic/effect claim, not merely its diagnostic display. |
| S2/S4 | [Prompt Sets](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/prompt-sets.md) | Prompt content and reviewed resources supply no grant or human decision. Nonempty PromptSet.promptSets[].prompts[].appliesTo[] has no adopted target-kind/scope grammar: retain values and report dependent stable semantic claims unsupported; never guess or silently erase intent. |
| S4/S5 | [Provider Abstraction](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/provider-abstraction.md) | Hard provider constraints fail eligibility when unknown; selection/fallback is revalidated in its actual scope and grants no invocation or training consent. Core meaning is independent of provider, SDK, implementation language, OS and runtime; live adapters remain separately qualified. |
| S5 | [Event Model](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/events.md) | EventSet declares types, not emitted instances or durable audit evidence. Event identity, actor, subject, correlation and causation retain distinct meanings. Correlation is not authentication; transport, storage and wire APIs remain outside this declaration contract. |
| S4/S5 | [Event And Audit Storage Boundary](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/event-audit-storage-boundary.md) | Required pre-effect audit failure blocks an effect; later evidence loss is an explicit unknown/gap, not replay permission. Classification/redaction and minimal revision-bound evidence are required. No durable store, delivery guarantee or event-instance ABI is adopted by declaration support. |
| S5 | [Extension Model](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/extensions.md) | Core extension metadata remains inert until its exact supported contract applies. Required unsupported profiles prevent the affected complete claim. Namespace presence does not load an implementation, bind credentials or grant an action; registries and runtime integrations retain separate axes. |
| S5 | [Extension Registry Model](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/extension-registry.md) | Authored lifecycle metadata, registry compatibility, package trust and operational support are independent facts. Reader downgrade cannot restore revocation or withdrawn support. The core adoption creates no registry service, loader or automatic successor selection. |
| S6 | [Conformance](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/conformance.md) | NF-MANIFEST/NF-SCHEMA/NF-SEMANTIC/NF-CLI/NF-RUNTIME/NF-EXTENSION name separate scopes. Claims identify subject/version, dialect, profile, evidence and limits. Supported, partial, unsupported, not-applicable and not-evaluated are distinct; normative adoption cannot relabel absent implementation as passed. |
| S6 | [Conformance Claims](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/conformance-claims.md) | Every claim identifies exact subject/dialect/field/profile scope and actual evidence. Parsing, shapes, references, policy/graph semantics, CLI and enforcement remain separate layers. No stable diagnostic code/envelope, public API, certification or independent assurance is inferred. |
| S6 | [Versioning](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/versioning.md) | The maintainer selected future authored specVersion 1.0 and immutable IDs under https://nexflow.dev/schemas/spec/1.0/. Existing 0.1 schemas/readers/source tuples stay preserved; schema artifacts, packages, diagnostics and repository versions are separate. New 1.0 support requires actual schemas, dispatch and migration qualification; the current available dialect remains 0.1. |
| S6 | [Compatibility](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/compatibility.md) | Migration binds exact source/target schema-reader-policy tuples and preserves before/after/unsupported results. Ten deprecated forms and singular workflow hints remain; unknown targets/authority require author review. Rollback restores original bytes and compatible tools, never revoked authority, automatic execution or external effects. |
| S6 | [Migration Guide](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/migration-guide.md) | The selected destination is authored 1.0 with version-qualified immutable schema IDs. A version-string edit is not evidence of equivalent intent. Preserve originals and stop on unknown prompt targets or authority; qualify forward and rollback pairs before claiming a migration route. Current 0.1 fixtures are not new 1.0 evidence. |
| S1/S6 | [Schema Bundle Publication](https://github.com/iwizy/NexFlow/blob/828813f06275e8c618bcadad11124637010e82b5/docs/schema-bundle-publication.md) | Future 1.0 IDs use https://nexflow.dev/schemas/spec/1.0/<existing-schema-filename> with complete same-dialect local references. Old unqualified 0.1 IDs/bytes remain exact. The namespace decision does not publish schema bytes, a bundle, package or endpoint. |

## Current Implementation And Qualification

NF-125 schemas/reader and bounded identity migration are integrated in main.
NF-126 independently qualifies schema/static declaration interfaces in develop;
[qualification](conformance-review.md) retains all differences and unsupported
claims. [NF-127](../../release/1.0/review.md) prepares the source release review.
No 1.0 tag/package/runtime or general migration is published. The following
adoption-time snapshot remains historical and does not undo that later work.

## Implementation State At Adoption

At adoption the only available schemas/readers/examples support **0.1 / Draft**.
The [shape baseline](core-shape-baseline.json) preserves 18 schema inputs,
134 required/closed sites, 86 reference rows and 54 original owning-source pins.
Its 67 Checked / 6 Partial / 13 Gap rows, five interoperability differences and
306 outside-common cases are existing evidence, not tests of the new contract.

NF-125 still requires an implementation PR for actual 1.0 schemas/local-ref
closure, explicit reader/dispatcher scope and before/after/unsupported migration
plus exact rollback evidence. Then NF-126 qualifies actual claims on the common
corpus and independent implementations; NF-127 reviews an exact release
candidate and obtains separate publication authority. No later task is started
and no mandatory missing implementation is counted passed by this index.
