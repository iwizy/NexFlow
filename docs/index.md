# NexFlow Documentation

NexFlow is an open specification and reference framework for describing AI
developer teams. The documentation is the canonical source for the
specification. Schemas, examples, profiles, and repository tools provide
evidence for the written model; they do not replace it.

The [v1.0.0 source release](https://github.com/iwizy/NexFlow/releases/tag/v1.0.0) includes the
[1.0 core](1.0/README.md), [contracts at adoption](1.0/stable-core-contracts.md) and
[source reader and migration guide](1.0/schema-reader-migration.md).
The current checkout adds [actor migration and recovery](1.0/actor-migration.md).

Check a proposed team in a separate project with the [consumer CI example](../tooling/consumer-ci/README.md).

## Choose A Path

Start with one route and use the catalog below when you need a deeper contract.

| Goal | Read In Order | Outcome |
| --- | --- | --- |
| Understand NexFlow | [Vision](vision.md) -> [Concepts](concepts.md) -> [Glossary](glossary.md) -> [Minimal Team](../examples/minimal-team/) | Learn the vocabulary and see the smallest maintained project shape. |
| Adopt NexFlow | [Five-minute exercise](../tooling/quick-start/README.md) -> [Adopter Guide](adopter-guide.md) -> [1.0 support](1.0/README.md) | Choose a pilot, create and validate your own manifests, and record scope and evidence limits. |
| Author manifests | [Core Profile](core-profile.md) -> [Manifest Reference](manifest-reference.md) -> [Schema Guide](../schemas/README.md) -> [Examples Guide](../examples/README.md) | Choose required documents, author supported shapes, and compare complete project sets. |
| Validate a project | [Examples Validation Walkthrough](examples-validation-walkthrough.md) -> [Validation](validation.md) -> [Diagnostic Code Catalog](diagnostic-code-catalog.md) -> [Conformance](conformance.md) | Run repository tools and interpret their evidence without widening the claim. |
| Review safety and authority | [Threat Model](threat-model.md) -> [Security Model](security-model.md) -> [Human Override](human-override.md) -> [Credential Handling](credential-handling.md) -> [Network Access Policy](network-access-policy.md) | Trace trust boundaries, human control, credentials, network access, and fail-closed behavior. |
| Design an extension | [Extension Profiles](../extensions/README.md) -> [Extension Model](extensions.md) -> [Extension Registry Model](extension-registry.md) -> [Extension Loading Boundary](extension-loading-boundary.md) -> [Integrations](integrations.md) | Separate declaration, discovery, implementation, activation, and per-operation authority. |
| Implement validation or a future runtime | [Architecture](architecture.md) -> [CLI And Runtime Responsibility Boundary](cli-runtime-boundary.md) -> [Provider Adapter Boundary](provider-adapter-boundary.md) -> [Runtime Options](runtime-options.md) -> [Compatibility Matrix](compatibility-matrix.md) | Preserve current tooling limits while evaluating future implementation boundaries. |
| Maintain or release the project | [Maintainer Guide](maintainer-guide.md) -> [Governance](governance.md) -> [Provider Neutrality Checklist](provider-neutrality-checklist.md) -> [0.1 Readiness Checklist](readiness-checklist.md) -> [Release Evidence Guide](../release/README.md) | Route changes, collect evidence, review compatibility, and make an explicit release decision; use the [CLI Release Dry Run](cli-release-dry-run.md) for a separate source-checkout rehearsal. |
| Plan a migration | [Migration Guide](migration-guide.md) -> [Compatibility](compatibility.md) -> [Versioning](versioning.md) -> [Compatibility Matrix](compatibility-matrix.md) | Classify the change, select the correct version domain, define evidence and rollback, and find current migration routes. |

## Repository Guides

| Area | Entry Point | What It Contains |
| --- | --- | --- |
| Specification | [Documentation Catalog](#core-models) | Conceptual models, safety boundaries, compatibility, process, and implementation guidance. |
| Manifest shapes | [Manifest Reference](manifest-reference.md) and [Schema Guide](../schemas/README.md) | Human-readable field semantics and machine-readable structural contracts. |
| Learning projects | [Examples Guide](../examples/README.md) | Compact onboarding projects and complete reference teams. |
| Extension policies | [Extension Profiles](../extensions/README.md) | Maintained provider and protocol policy profiles; no executable integrations. |
| Validation evidence | [Fixtures Guide](../fixtures/README.md) and [Validation](validation.md) | Positive and negative cases, repository commands, and evidence limits. |
| Design proposals | [RFC Index](../rfcs/README.md) | Draft proposals, review state, cross-RFC reviews, and decision process. |
| Support claims | [Conformance Templates](../conformance/README.md) | Claim schema, templates, fixture catalog, and publication workflow. |
| Release evidence | [Release Evidence Guide](../release/README.md) | Candidate record schema, template, gates, and decision rules. |
| Project policy | [Contributing](../CONTRIBUTING.md) and [Security Policy](../SECURITY.md) | Contribution requirements, local checks, and reporting boundaries. |

Every first-level `docs/*.md` page is cataloged below. The repository runs
`npm run documentation-navigation-smoke` to reject missing local link targets,
uncataloged documentation pages, and missing top-level guide links.

## Core Models

| Model | Purpose |
| --- | --- |
| [Threat Model](threat-model.md) | Maps current repository and conditional future-runtime assets, actors, trust boundaries, attacker stories, controls, assumptions, and severity. |
| [Security Model](security-model.md) | Maps safety principles and trust boundaries, with Draft policy composition, failure handling, review scenarios, and evidence limits. |
| [Core Profile](core-profile.md) | Defines the minimum Project and participant assembly, optional module qualifiers, dependency closure, and fail-closed incremental adoption. |
| [Actor Model](actor-model.md) | Defines first-class human, agent, automation, service, and authority identity plus migration behavior. |
| [Capability Model](capability-model.md) | Defines technical actions separately from authorization. |
| [Autonomy Model](autonomy-model.md) | Defines how independently actors may act. |
| [Approval Gates](approval-gates.md) | Defines human or policy approvals before sensitive actions. |
| [Approval Gate Targets](approval-gate-targets.md) | Defines typed resources governed by reusable gates, exact namespaces, workflow scope, and legacy migration. |
| [Human Override](human-override.md) | Defines human-controlled pause, stop, cancellation, revocation, fail-closed response, resume, and audit policy. |
| [Agent Assembly](agent-assembly.md) | Read the projection contract and [trace two restrictions](../tooling/assembly/README.md) with the candidate CLI. |
| [Agent Definitions](agent-definitions.md) | Defines versioned behavioral releases assembled from model, prompt, retrieval, permission, context, memory, autonomy, and extension references. |
| [Effective Agent Configuration](effective-agent-configuration.md) | Defines authoritative unique-active-definition selection and domain policy boundaries. |
| [Context Model](context-model.md) | Defines declared information sources, freshness, classification, and access boundaries. |
| [Credential Handling](credential-handling.md) | Defines external-only credential references, exact policy scope, operation leases, mediation, approval, revocation, failure, redaction, and audit boundaries. |
| [Network Access Policy](network-access-policy.md) | Defines fail-closed outbound connection rules, destinations, approvals, transport constraints, audit, and legacy migration. |
| [Memory Model](memory-model.md) | Defines retention, ownership, sensitivity, and cross-scope reuse boundaries. |
| [Model Profiles](model-profiles.md) | Defines provider-neutral model selection, pinned and floating references, constraints, and audit expectations. |
| [Provider Features](provider-features.md) | Defines closed model support signals separately from project action capabilities and permissions. |
| [Provider Constraints](provider-constraints.md) | Defines structured provider-side eligibility facts, model-profile composition, migration, and validation boundaries. |
| [Provider Adapter Boundary](provider-adapter-boundary.md) | Defines host-owned selection and fallback, bounded provider-specific translation, mediated credentials and network, normalized outcomes, and audit explanations. |
| [Prompt Sets](prompt-sets.md) | Defines versioned prompt material, prompt revisions, ownership, safety review, and compatibility impact. |
| [Retrieval Profiles](retrieval-profiles.md) | Defines context source selection, index versions, chunking, freshness, citations, sensitivity, and audit expectations. |
| [Handoff Protocol](handoff-protocol.md) | Defines structured responsibility transfer between actors. |
| [Event Model](events.md) | Defines auditable state transitions and payload expectations. |
| [Event And Audit Storage Boundary](event-audit-storage-boundary.md) | Defines future audit record authority, redaction, ordering, retention, deletion, access, integrity, durability, and failure boundaries without selecting storage technology. |
| [Event Interoperability](event-interoperability.md) | Maps NexFlow event instances to CloudEvents and OpenTelemetry without selecting transport, storage, or runtime behavior. |
| [Extension Model](extensions.md) | Defines namespaced extension lifecycle and integration surface. |
| [Extension Registry Model](extension-registry.md) | Defines optional registry snapshots, namespace ownership claims, pinned profile sources, compatibility and risk metadata, publication lifecycle, and strict no-authority boundaries. |
| [Unsupported Extension Compatibility](0.7/extension-compatibility.md) | Observed registry, schema, validator, CLI and fixture-host support, diagnostics, preservation and migration. |
| [Extension Loading Boundary](extension-loading-boundary.md) | Defines explicit implementation discovery, immutable resolution, verification, fail-closed unsupported handling, isolation, activation, and per-operation authorization for future runtimes. |
| [GitHub Extension Draft](../extensions/github/README.md) | Maps repository, revision, pull request, review, check, and webhook surfaces to independent capability, approval, network, credential, trust, and audit boundaries. |
| [MCP Extension Draft](../extensions/mcp/README.md) | Maps MCP context and action surfaces to independent capability, permission, approval, network, credential, and audit boundaries. |
| [MCP Integration Profile](mcp-integration-profile.md) | Applies the existing draft mapping to adoption evidence, scoped effects, operation review, declaration fragments, and unsupported behavior. |
| [A2A Extension Draft](../extensions/a2a/README.md) | Maps remote agent, skill, message, task, and artifact surfaces without treating external metadata as local authority. |
| [MCP And A2A Boundaries](mcp-a2a-boundaries.md) | Defines protocol ownership, namespace collisions, identity binding, work correlation, artifact import, and cross-protocol authority rules. |
| [Issue Tracker Extension Draft](../extensions/issue-tracker/README.md) | Defines provider-neutral issue identity, mutation, state correlation, event, credential, and authority boundaries with offline checks only. |
| [Provider Abstraction](provider-abstraction.md) | Defines provider-neutral preferences, features, and constraints. |

## Project Process

| Process Area | Purpose |
| --- | --- |
| [Adopter Guide](adopter-guide.md) | Practical pilot setup, pinned tooling, starter customization, incremental adoption, project validation, troubleshooting, and evidence review. |
| [Governance](governance.md) | Contribution, review, and decision rules. |
| [Single-Maintainer Governance](single-maintainer-governance.md) | Explicit one-person review mode, preserved technical gates, ownership acknowledgements and separate acceptance. |
| [Provider Neutrality Checklist](provider-neutrality-checklist.md) | Evidence-based review of portable core adoption, provider constraints, independent authority, adapter boundaries, offline tooling, and support claims. |
| [Maintainer Guide](maintainer-guide.md) | Change routing, synchronization, validation, review, merge, RFC, release, security, and handoff workflow for maintainers. |
| [Feature Status Registry](feature-status-registry.md) | Complete kind/RFC lifecycle inventory with separate experimental, deprecated and planned slices; does not promote implementation evidence into acceptance or runtime support. |
| [Licensing And Patent Rationale](licensing-and-patent-rationale.md) | Records the current MIT decision, the Apache-2.0 patent tradeoff, and mandatory review triggers. |
| [Versioning](versioning.md) | Spec versioning and migration policy. |
| [Migration Guide](migration-guide.md) | Reusable migration record skeleton, version-domain map, safe procedure, validation evidence, rollback boundary, and current migration routes. |
| [Actor Model Migration](actor-model-migration.md) | Defines the staged, identity-preserving transition from legacy participant resolution. |
| [Agent Identity Migration](agent-identity-migration.md) | Defines the transition from duplicated AgentSet behavior fields to compact stable AI identity. |
| [Conformance](conformance.md) | Draft support levels for manifests, validators, CLIs, runtimes, and extensions. |
| [Conformance Claims](conformance-claims.md) | Versioned machine-readable and human-readable support statements, evidence requirements, and trust boundaries. |
| [Validation](validation.md) | Structural validation workflow and semantic validation boundary. |
| [Validation Diagnostic Data Contract v1](validation-diagnostic-contract.md) | Four native versioned validation-only library entries, explicit raw/public separation, declared scope, compatibility and qualification limits. |
| [0.2 Validation And Conformance Checkpoint](0.2-validation-checkpoint.md) | Dated eight-criterion assessment, exact-source checks and retained diagnostic/conformance gaps; preserves existing releases without approving a new one. |
| [Examples Validation Walkthrough](examples-validation-walkthrough.md) | Runs the maintained validation tools against compact and complete examples and explains a cataloged structural failure. |
| [CLI And Runtime Responsibility Boundary](cli-runtime-boundary.md) | Separates offline static validation and bounded authoring commands from runtime preflight, executable extensions, credentials, remote access, orchestration, and enforcement. |
| [Reference CLI](reference-cli.md) | Maps the proposed public commands to runnable repository evidence, compatibility boundaries, safety limits, and promotion gates without claiming a released CLI. |
| [Reference CLI Source Preview](reference-cli-preview.md) | NF-106 source entry, grammar, concrete output schema, diagnostics, static graph, actual-entry verification and remaining distribution gates. |
| [Reference Package Candidate](reference-package-candidate.md) | NF-107 actual CLI/library tarballs, complete offline closure, embedded schema indexes, reproducible build and installed verification, with native/security/release gates separate. |
| [Reference Package Security](reference-package-security.md) | NF-108 installed-entry refusals, current graph/SBOM/advisory evidence, corrected candidate and bounded tooling risks; native/publisher/release gates remain separate. |
- [Isolated reference build npm](build-npm-toolchain.md)
| [Reference Native Lifecycle](reference-native-lifecycle.md) | NF-109 genuine predecessor/current installs, upgrade/refusals/rollback, scoped uninstall and OS network controls on the three exact native targets. |
| [Reference CLI Installation](reference-cli-installation.md) | First alpha runtime/asset selection, offline install, portable quick start, safe failure and scoped uninstall. |
| [Reference CLI Compatibility](reference-cli-compatibility.md) | Exact preview matrix, historical-output migration, genuine rollback, best-effort support and correction/withdrawal. |
| [0.5 CLI Preview Contract](0.5-cli-contract.md) | Adopted implementation profile: exact command grammar, separate packages, version/output domains, external-runtime tarball channel, coverage, limits and remaining qualification work. |
| [Reference Validation Library](reference-validation-library.md) | Separate pure TypeScript package, root-bound adapter, exact schema snapshot, package relocation and frozen-catalog qualification; the separate source CLI has its own evidence, with no product release. |
| [Draft Reference CLI Alpha Release Notes](cli-alpha-release-notes.md) | Prepares candidate scope, source-checkout evidence, limitations, version boundaries, and publication gates without announcing or approving an alpha. |
| [Reference CLI Release Dry Run](cli-release-dry-run.md) | Rehearses revision-pinned source-checkout CLI evidence, records results and stop conditions, and separates a passing rehearsal from artifact-level release approval. |
| [0.5 Beta Readiness Checklist](0.5-beta-readiness-checklist.md) | Lists decision, behavior, safety, packaging, evidence, compatibility, and review gates for a possible reference tooling beta; no candidate is approved. |
| [0.5 Beta Preparation Checkpoint](0.5-beta-checkpoint.md) | Assesses all eight beta gates against one exact source revision, records source-only checks and open blockers, and keeps the readiness outcome not-ready without publication approval. |
| [Repository CLI Prototype](cli-prototype.md) | Documents unreleased local discovery, structural validation, declared inspection, safe diagnostics, bounded initialization, executable no-runtime guardrails, dedicated CI, and remaining architecture gates; not the reference CLI alpha. |
| [CLI Declared Inspection](cli-inspection.md) | Documents schema-first summaries, declarations, selected unresolved references, disclosure limits, and the experimental inspect output. |
| [CLI Static Graph](cli-graph.md) | Documents bounded declaration nodes, selected reference edges, static resolution labels, safety limits, and the experimental graph output. |
| [CLI Starter Initialization](cli-init.md) | Documents the built-in minimal template, explicit destination, conflict behavior, generated defaults, and bounded write safety. |
| [CLI Machine-Readable Diagnostics](cli-diagnostics.md) | Experimental JSON envelope, output schema, check states, streams, exit codes, redaction, and output versioning. |
| [Diagnostic Code Catalog](diagnostic-code-catalog.md) | Central draft registry for diagnostic families, severity, messages, remediation, status, redaction, and compatibility. |
| [Fixtures Guide](../fixtures/README.md) | Focused positive and negative validation evidence, cataloged CLI outcomes, owning checks, and maintenance rules. |
| [Manifest Discovery](manifest-discovery.md) | Defines explicit local source boundaries, Project source hints, logical inventory, document cardinality, and multiple-workflow rules. |
| [Semantic Reference Inventory](semantic-reference-inventory.md) | Prioritizes cross-manifest reference resolution and records current smoke-check coverage and gaps. |
| [Typed References](typed-references.md) | Defines shared typed, scoped, transitional, and kind-specific reference shapes, lexical boundaries, and migration rules. |
| [Work Reference Namespaces](work-reference-namespaces.md) | Defines workflow-wide step identity, assembly-wide task artifact identity, and deterministic dependency and handoff lookup. |
| [Schema Design Notes](schema-design-notes.md) | Explains schema goals, non-goals, strictness boundaries, extension flexibility, and semantic validation limits. |
| [Offline 1.0 schemas](1.0/offline-schemas.md) | Build and verify the local ZIP and use file associations offline. |
| [Manifest bundle review](manifest-bundle-review.md) | Draft referenced profile, synthetic cases and open decisions. |
| [Schema Bundle Publication](schema-bundle-publication.md) | Defines a future language-neutral schema artifact layout, index, independent versions, deterministic assembly, integrity, safe consumption, and publication gates. |
| [Compatibility](compatibility.md) | Compatibility expectations and breaking change guidance. |
| [Compatibility Matrix](compatibility-matrix.md) | Current support across spec versions, schemas, examples, validators, CLI, runtime, and extensions. |
| [0.8 Interoperability Dispositions](0.8/interoperability-resolution.md) | Classifies all five retained differences, clarifies eligible-Project/locator meaning and states unsupported cross-interface contracts. |
| [0.8 Version Decision](0.8/version-decision.md) | NF-121 selects manifest 0.1 / Draft with exact-snapshot compatibility, migration results and a future dialect gate. |
| [0.8 Release Review](../release/0.8/review.md) | Exact source-milestone evidence, security and support limits, readiness notes and separate publication procedure. |
| [0.8 Publication Result](../release/0.8/publication-result.md) | Published source revision, public ZIP/TAR.GZ digests, actual native checks and retained scope limits. |
| [Interoperability Comparison](0.8/interoperability-comparison.md) | NF-120 source-bound reference/Python observations, retained diagnostic/layer differences, unsupported profiles and raw repeatability evidence. |
| [Interoperability Corpus](0.8/interoperability-corpus.md) | Frozen case composition, representative teams, diagnostic normalization, migration and unsupported boundaries for 0.8 preparation. |
| [0.8 Specification Version Review](0.8/specification-version-review.md) | Preliminary alternatives, measured compatibility and retained acceptance narrowing; final release decision belongs to NF-121. |
| [Pre-1.0 Breaking Changes And Deprecations](0.9/breaking-change-inventory.md) | NF-122 source-bound inventory of remaining core decisions, existing deprecated fields, out-of-core experiments and per-change migration/rollback conditions. |
| [Stabilization, Migration And Safety Qualification](0.9/stabilization-qualification.md) | NF-123 retained authoring fixtures, actual rollback limits, candidate/target evidence and the open stable-core support gate. |
| [0.9 Version And Status Decision](0.9/version-decision.md) | NF-124 retains 0.1 Draft for unchanged language and records explicit stable support-policy adoption. |
| [0.9 Release Review](../release/0.9/review.md) | Historical exact source review, adopted support policy, retained notes and conditions for 1.0. |
| [Accepted 1.0 Core Contract](../rfcs/RFC-0027-stable-core-contracts.md) | Adopted S1-S6/C01-C18 and authored 1.0 policy; versioned schema/source reader and bounded migration scope are documented separately. |
| [1.0 Owning Contract Index](1.0/stable-core-contracts.md) | Versioned normative domain map, immutable 0.1 guide sources and the selected 1.0 boundary without new implementation claims. |
| [Historical 1.0 Proposal Review](../rfcs/reviews/2026-12-02-stable-core-review.md) | Original 2026-12-02 preparation, source/compatibility and safety lenses, actual checks and retained gaps; preserved as historical evidence. |
| [1.0 Core Adoption](../rfcs/reviews/2026-12-05-stable-core-adoption.md) | Exact 2026-12-05 decisions, owning synchronization, retained evidence and remaining NF-125/126/127 work. |
| [1.0 Schema Reader And Migration](1.0/schema-reader-migration.md) | Versioned local schemas, dual-version source tooling, qualified minimal identity migration/rollback, exact checks and unsupported boundaries. |
| [1.0 Source Release Review](../release/1.0/review.md) | NF-127 exact candidate, all seven criteria, support/security boundaries, retained gaps and separate source publication procedure. |
| [Stable Core Qualification](1.0/conformance-review.md) | NF-126 independent schema/static-semantic comparison, retained diagnostic/parser differences, exact evidence and separate package/runtime boundaries. |
| [0.9 Publication Result](../release/0.9/publication-result.md) | Released revision, public ZIP/TAR.GZ hashes, actual native source checks and retained scope limits. |
| [Release Plan](release-plan.md) | Public readiness criteria from `0.1` draft through `1.0`. |
| [0.4 Alpha Preparation Checkpoint](0.4-alpha-checkpoint.md) | Records the gate-by-gate CLI alpha readiness assessment, evidence inventory, blockers, claim ceiling, and current `not-ready` decision. |
| [0.1 Candidate Scope](0.1-scope.md) | Freezes the 17-kind baseline, RFC-backed feature treatment, deferred work, and remaining candidate blockers. |
| [0.1 Readiness Checklist](readiness-checklist.md) | Candidate review criteria and machine-readable release evidence workflow for docs, schemas, examples, RFCs, compatibility, safety, and limitations. |
| [Runtime Options](runtime-options.md) | Runtime language evaluation criteria without choosing an implementation. |
| [Runtime Language Evaluation Matrix](language-evaluation-matrix.md) | Defines hard gates, weighted criteria, common prototypes, evidence records, and a neutral decision process for TypeScript, Python, Rust, and Go. |
| [Runtime Evaluation Packet](../evaluation/README.md) | Pins the shared evaluation corpus and command cases, fixes confirmed experiment targets, and provides non-claiming candidate report templates and preparation checks. |
| [Runtime Architecture Decision Review](../rfcs/reviews/runtime-architecture-decision-review.md) | Defines mandatory evidence, review gates, blocker classes, acceptance rules, and the current not-ready decision baseline. |
| [Integrations](integrations.md) | Integration modeling rules and safety expectations. |
| [Roadmap](roadmap.md) | Specification, review, schema, CLI, runtime, and ecosystem milestones. |
| [FAQ](faq.md) | Short answers to common project questions. |

## Specification Layers

NexFlow is organized into four layers:

1. **Conceptual model**: stable vocabulary for teams, agents, context, memory, workflows, and approvals.
2. **Manifest model**: YAML documents that encode the conceptual model.
3. **Validation model**: JSON Schemas that make manifests machine-checkable.
4. **Runtime model**: future implementations that interpret and enforce manifests.

Only the first three layers exist in this repository today.
