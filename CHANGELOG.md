# Changelog

All notable changes to NexFlow will be documented in this file.

This project follows a specification-first process. Breaking changes must include migration notes.

## [Unreleased]

- Add an experimental [PR approval checker](tooling/pr-approval/README.md)
  for a pinned human roster and exact head. Static validation stays offline.

- Add a [consumer CI example](tooling/consumer-ci/README.md) that requires
  the pinned local candidate to pass scoped semantic checks on a proposed team.

- Update the [isolated build npm](docs/build-npm-toolchain.md) to use
  postcss-selector-parser 7.1.8 and remove its unused cssesc dependency.

- Build and verify a local [1.0 schema ZIP](docs/1.0/offline-schemas.md)
  with 18 resources. Add [manifest bundle review fixtures](docs/manifest-bundle-review.md)
  without changing discovery or publishing a package.

- Update the [isolated build tool](docs/build-npm-toolchain.md) to use
  http-cache-semantics 4.3.0 and exclude the unused project initializer
  and its template dependency. Keep the original checkout for old receipts.

- Prepare 1.0 copies of [teams with explicit human and agent identities](docs/1.0/actor-migration.md)
  from 0.1 source files and restore the exact originals. Keep policy and
  workflow migrations under author review.

- Check [documentation consistency](CONTRIBUTING.md#check-documentation-before-a-pr)
  in pull requests using local release tags, candidate metadata and runnable
  examples. Exercise the first-run repair on the installed CLI.

- Add experimental [single-agent inspection](tooling/assembly/README.md) to
  the candidate CLI for 1.0 projects. Text and `assembly-preview.1` JSON
  show field provenance, blockers, approvals and unknowns. Existing
  `inspect` output stays compatible.

- Add a [1.0 team exercise](tooling/quick-start/README.md) that builds the
  local candidate, catches a broken maintainer reference and verifies the repair.
  Separate published source and preview installation instructions.

- Add optional 1.0 declaration checks via `validate --semantic` and
  `validateSemantics` to the unreleased tooling pair. Keep structural
  validation as the default. [Scope and diagnostics](tooling/reference/semantics.md).

- Prepare CLI and validation library 0.5.0-alpha.2 with local 0.1 and 1.0
  schema catalogs. JSON consumers must accept `0.5-preview.2` and the
  expanded supported-version list. Keep the published preview unchanged.
  Exercise both dialects across upgrade and rollback from published archives.

- Pin semver 7.8.6 in the [isolated build tool](docs/build-npm-toolchain.md)
  and verify the original dependency ranges. Published archives are unchanged.

## [1.0.0] - 2026-12-14

Published [Stable Core Specification](https://github.com/iwizy/NexFlow/releases/tag/v1.0.0) as a source release from
`de282a366d037c64badb802b2b1d23564cae5477`. Both public archives match all 1,309
Git blobs and passed [native offline checks](https://github.com/iwizy/NexFlow/actions/runs/49249575511) on Linux AMD64,
macOS ARM64 and Windows AMD64. The release qualifies the included static scope
and bounded Project + AgentSet migration and rollback. Readiness is
ready-with-notes. Authored 1.0, legacy 0.1 Draft and the published 0.5.0-alpha.1
preview retain their separate support scopes.

- Update the source qualification and package toolchain to Node 26.15.0 for
  the December security release. Retain the isolated npm overlay and published
  preview snapshots, and repeat the source, package and security checks.

- Prepared NF-127 source/static 1.0 release review, exact evidence, support/version
  boundaries, notes, publication instructions and three-target source archive
  rehearsal. Preserved historical failures, 0.1 inputs and published preview
  package versions. The preparation record keeps its original review scope.

- Cache completed actor authority results per validation in both static interpreters, avoiding exponential shared-DAG expansion while preserving every-branch human checks and cycle refusal.

- Add independent source-level 1.0 static semantic interpreters and qualification for exact references, graph and declared authority rules; preserve prior unsupported and runtime boundaries.

- Repair the isolated build installer: pinned glob 14.0.6, minimatch 11.0.10 and required path-scurry 3.0.3, retaining explicit parent-range provenance and package security gates.

### Added

- Added NF-126 source-bound normative qualification inputs and independent schema
  observations and static-semantic qualification, retaining initial failed evidence,
  legacy divergences and explicit source/CLI/runtime/version limits.

- Recorded explicit 2026-12-05 adoption of RFC-0027 S1-S6/C01-C18 and the
  authored 1.0/immutable-schema-ID/migration option from exact proposal 828813f.
  Synchronized owning normative guides and indexes while preserving 0.1
  schemas/readers, deprecated forms, frozen evidence and operational exclusions.
  Historical 0.1 evidence is retained separately from new implementation checks.
- Added 18 version-qualified 1.0 schemas, source-only 0.1/1.0 reader/inspection,
  a bounded minimal identity migration with exact tuple-bound rollback, and
  native source checks on three OS targets. Full semantic conformance, general
  migration, published package support and release 1.0 remain separate.


- Prepared NF-125 / Draft RFC-0027 with six proposed stable-core slices,
  C01-C18 dispositions, exact required/reference baseline and compatibility/
  safety review. Scope adoption and a separate language/schema/migration
  decision were pending at proposal time. The later explicit adoption and
  implementation entries above supersede that preparation state; its frozen
  evidence remains historical. This entry did not publish 1.0.

### Fixed

- Isolate current reference build/install npm with hash-pinned tar 8.0.2,
  minimatch 11.0.8 and required transitive inputs. Adapt the three used tar API
  calls, bind exact tool provenance and retain package/security/native gates.
  Published archives, schema/package versions, locks and the risk policy remain
  unchanged; the proposed 1.0 contracts require separate approval.

### Changed

- Updated current documentation after verified v0.9.0 publication; original
  release bytes and prepared review evidence stay immutable.

## [0.9.0] - 2026-12-01

Published Stabilization Candidate as a repository source milestone from
`c7e9e06c062450ac02faea63423bb35e5c64490c`, after all fourteen main CI workflows
passed. Both public archives match all 1,224 Git blobs and passed offline
source checks natively on Linux AMD64, macOS ARM64 and Windows AMD64.
The [publication result](release/0.9/publication-result.md) records exact hashes,
raw reports and scoped verification controls. RFC-0026 P1-P6 is Accepted;
manifest 0.1 / Draft, tooling 0.5.0-alpha.1, five interoperability differences,
306 outside-common cases and pending 1.0 decisions remain. Readiness is
ready-with-notes; no new package/runtime, trusted signing or full conformance.

### Added

- Recorded explicit 2026-12-01 acceptance of RFC-0026 P1-P6 from proposal
  42fab29, preserving the approved rule bytes and bounded single-maintainer
  support. Synchronized versioning, compatibility, governance and registries;
  resolved the 0.9 policy criterion while retaining 0.1 Draft, all 1.0 contract
  decisions, historical failures and separate publication authority.
- Prepared NF-124's source-bound 0.9 review, source archive rehearsal on three
  native targets, release notes and publication procedure. Manifest 0.1 / Draft,
  current support and retained failures stay unchanged. Corrected the credential
  migration's inventory citation to C09 without changing its test values or oracle.
- Added NF-123 qualification of retained 0.1 Draft authoring migrations:
  24 schema observations covering all ten deprecations, six byte-exact file
  restorations, the historical credential-policy rejection and explicit
  unsupported authority/runtime rollback. CI records actual diagnostics and
  schema/input hashes without changing the frozen interoperability oracle.
  Stable-core support decisions remain open; this is not release readiness,
  an automatic converter, a new package or a manifest-version change.
- Refreshed the build-only glob advisory applicability review after the first
  NF-123 CI correctly stopped on changed cancellation and new ignore-pattern
  records. Retained failed evidence and affected-tool limitations; no dependency
  repair is claimed. Historical 0.7/0.8 verification pins its own dated policy
  and review bytes, while current package CI scans against the new reviewed
  policy; published-package extension fixtures continue to run.
- Added NF-122's pre-1.0 change inventory: ten existing deprecated fields,
  eighteen pending core contract decisions and eight experimental/out-of-core
  groups, each with owning evidence, consumers, migration and rollback gates.
  Mapped all seventeen manifest kinds and the semantic inventory's nineteen
  Partial/Gap rows plus its deferred prompt-target field. Existing 0.8 findings,
  manifest 0.1 / Draft, compatibility forms and independent version domains
  remain unchanged; the inventory adopts no removal deadline or replacement.

## [0.8.0] - 2026-11-29

Published Interoperability Review as a source milestone from
`0998ee5739beb714a4d1409140d321d0791d7852`, after all 12 main CI workflows passed.
Both public archives match all 1,202 Git blobs and were checked natively on
Linux AMD64, macOS ARM64 and Windows AMD64. The
[publication result](release/0.8/publication-result.md) records checksums,
actual runs and any harness adaptations. The complete 447-case corpus retains
141 shared cases, 136 exact matches, five differences and 306 outside common
support. Manifest 0.1 / Draft and published tooling 0.5.0-alpha.1 are unchanged.
Readiness stays ready-with-notes; no new runtime, installer or Python package
is released, and full conformance is not claimed.

### Added

- Prepared NF-121 source-milestone review for 0.8, with exact artifact/security
  evidence and all five interoperability dispositions. Clarified diagnostic
  locator/eligible-Project remediation and unsupported envelope equivalence.
  Explicitly retained manifest 0.1 / Draft, exact-snapshot compatibility and
  migration limits; no implementation, oracle, package version or authority
  change. The reviewed readiness remains ready-with-notes; the separate
  publication is recorded above.
- Recorded NF-120 reference/native Python interoperability on the unchanged
  447-case corpus. The 141 shared cases retain 136 exact matches and five
  diagnostic/layer differences; 306 stay outside common support. Added two-run
  raw/normalized evidence, source and payload bindings, receipt verification
  and fresh CI comparison. Runtime experiments remain not-run, and NF-121 owns
  the final specification version/Draft and release decisions.
- Prepared NF-119's 447-case interoperability corpus on an immutable source
  snapshot, covering all eight example teams, the complete frozen library
  catalog, prototype/public CLI, claim format, extension metadata, migration
  cases and unsupported runtime boundaries. Added hash/recipe/observation
  verification and focused CI. The preliminary version review retains a real
  foundation-accepted/current-rejected credential-policy input; comparison
  uses the implemented 0.1 Draft snapshot, while NF-121 retains the release
  version/status decision. NF-119 itself supplied no implementation comparison;
  the subsequent NF-120 record is separate. Publication followed separately
  on 2026-11-29.

### Changed

- Synchronized current release, package, runtime and support statements across
  root and implementation guides after publication of v0.7.0. Added dated
  0.5–0.7 publication entries and current-status checks to the existing offline
  documentation verifier. Every change now explicitly reviews affected docs.

## [0.7.0] - 2026-11-26

Published Integration and Extension Hardening as a source milestone from
`eb1a6cbe0c1a753c88b7d07119df74ced53ced56`, after 11 main CI workflows passed.
Both public source archives matched all 1,165 Git files and passed source,
compatibility and 76-case host fixture checks on Linux AMD64, macOS ARM64 and
Windows AMD64. [Release](https://github.com/iwizy/NexFlow/releases/tag/v0.7.0) and [publication receipt](https://github.com/iwizy/NexFlow/releases/download/v0.7.0/PUBLICATION.json)
preserve hashes, exact verification revisions and the disclosed Windows harness
adaptations. Technical readiness remains ready-with-notes. Manifest 0.1 and
published tooling 0.5.0-alpha.1 are unchanged; live integrations, executable
loading, publisher signing and broad conformance remain outside the scope.

### Added

- Prepared the 0.7 source milestone review covering namespace ownership,
  registry lifecycle/history, integration metadata and unsupported-profile
  handling. The review binds NF-115–117 to exact source and CI evidence,
  preserves the published validator/CLI and fixture-host limits, and records
  the separate publication decision.

## [0.6.0] - 2026-11-15

Published Runtime Prototype Boundary from
`22364e3235e2ac273466318255d67331b49f47db`. The source-only host supports one
synthetic offline operation with explicit admission, approval and event/receipt
boundaries. Both public source archives matched 1,149 Git files; 76 fixture cases
passed from each archive on all three native targets. [Release and verification](https://github.com/iwizy/NexFlow/releases/tag/v0.6.0).
No production runtime, native installer or NF-RUNTIME conformance is claimed.

## [0.5.0-alpha.1] - 2026-11-12

Published the bounded reference CLI and validation library developer preview
from `3aabaf610a5bd72f4f58f4ddb1b4a91dc5ee164b`; selected package source
`89292102783454140671d706c234f8e6d17a337c`. Downloaded archives and native
installation were verified on all three targets with Node 26.13.1/npm 11.20.0.
[Release and archive checksums](https://github.com/iwizy/NexFlow/releases/tag/v0.5.0-alpha.1) retain the selected bytes and limits.
Commands are validate, inspect, static graph, help and version; init, full
semantics, runtime and extension execution remain unsupported/not-run.

The development entries below describe their original stage and candidate
scope. References to an unreleased candidate or Node 26.13.0 in this dated
history do not describe the final published pairing above.

### Added

- Updated the exact first-alpha runtime to Node.js 26.13.1 after the November
  security bulletin and requalified the selected packages on all three targets.

- Prepared NF-110's first-alpha installation/quick start, native/runtime and
  compatibility/rollback matrix, support/correction guidance, explicit absence
  of an NF-CLI claim, and prerelease review/notes. Corrected the shipped Windows
  install instructions while preserving code, locks and version domains;
  selected archives were requalified on all three native targets. The existing
  readiness record, B1–B8 review and verified asset packet are ready with notes
  for a separate first-alpha publication decision; no release is published.

- Added NF-109's native archive lifecycle workflow for Ubuntu 24.04 AMD64,
  macOS 15 ARM64 and Windows Server 2025 AMD64 with exact external Node 26.13.0.
  Records bind genuine predecessor/current package bytes, offline installation,
  upgrade/refusal/rollback/uninstall, command/API checks and OS network controls.
  Consumer verification now recognizes only the exact Windows npm YAML wrappers;
  malformed wrappers still reject. Publisher trust and release remain separate.

- Added NF-108's installed-package security regressions, separate delivered,
  maintenance, compiler and npm-tool inventories/SBOM, dated advisory inputs
  and narrowly scoped tooling dispositions. Fixed quadratic validation of
  whitespace-only Project source hints without changing the frozen schemas,
  and updated the delivered `fast-uri` closure to 3.1.9. The corrected candidate
  remains unreleased; native lifecycle, OS containment and publisher trust are
  separate gates.

- Added NF-107's reproducible npm-compatible CLI/library candidate assembly,
  complete bundled production closure, original legal notices, embedded schema
  indexes, provenance/checksums and installed consumer verification. Actual
  offline installs use separate empty caches and the real installed bin.
  These unreleased bytes do not grant artifact security, native lifecycle,
  signing or publication acceptance; existing locks and versions are preserved.

- Implemented NF-106's separate reference CLI source entry for validate, declared
  inspect, static graph and help/version using the NF-105 public library. Added
  the concrete `0.5-preview.1` schema, safe text/JSON output, exit/compatibility
  checks and actual-entry fixture/no-runtime verification. Init is explicitly
  deferred. Existing prototypes, frozen reports, dependency locks and package
  versions are preserved; final installable artifacts and release qualification
  remain separate work.

- Documented task pull requests into `develop` and release promotion from
  `develop` into `main`, with CI branch-routing checks and matching integration
  coverage. Existing release history is preserved.

- Extracted NF-105's separate pure TypeScript validation package, fixed-schema
  payload and read-only workspace adapter. Added actual package relocation,
  reproducible build/pack, typed API and full frozen-catalog verification.
  Experimental sources/locks and their historical outcomes are preserved;
  executable CLI, broader conformance, target lifecycle and publication remain
  separate work. New private package metadata uses the already selected preview
  version; existing manifest/tool version domains and locks are unchanged.

- Adopted NF-104's bounded 0.5 CLI implementation profile and revision-bound
  architecture/security scope review: separate TypeScript validation/CLI
  packages, explicit-root validate/inspect/static graph, a versioned preview
  output target and external-Node tarball distribution. Init is deferred;
  the broader RFC-0011 remains Draft. Actual packages, qualification and release
  remain future work; no version, lock, manifest or conformance claim changes.

### Changed

- Refreshed root security, contribution, conduct-reporting and roadmap guidance
  for the unreleased reference validation library, separate workspace adapter
  and completed 0.4 milestone. Distinguished release tags from manifest versions,
  retained best-effort support limits and separated conduct requests from private
  vulnerability reporting. Updated the current-tooling threat model without
  changing severity calibration, historical evidence or executable behavior.

- Corrected the current release-plan sequence to reflect published v0.4.0 and
  identify 0.5 tooling as the next line, preserving historical blocked reviews.
- Bound historical 0.4 readiness CI to its exact published source while retaining
  an unchanged-record/verifier check on current branches and a separate current
  preview-contract digest check. Forward documentation can evolve without
  altering the old evidence or treating it as new tooling qualification.

## [0.4.0] - 2026-10-28

Published the Runtime Decision Readiness source/decision/evidence milestone
after explicit maintainer authorization. Release commit
`5cb33caad080f61808949c1de17df2879da9996f` passed 68 source checks and five main
CI workflows. Five downloaded assets and all 1,059 source-archive files were
verified; see the [publication receipt](release/0.4-publication.md).
No executable package, runtime, native signing or independent version-domain
change is introduced. The development entries below retain their original
scopes and failures rather than implying every intermediate proposal passed.

### Added

- Completed NF-103 readiness with a separate exact-candidate `ready-with-notes`
  decision for a source/decision/evidence milestone. Explicitly amended only
  the eligible-candidate comparison criterion and dispositioned all 40 new
  graph/advisory inputs from the October 28 refresh. Rejected Rust/Go, null
  metrics, affected upstream versions and historical not-ready records remain
  unchanged. No package, executable asset, tag, release, version change or
  runtime implementation is authorized by this readiness result.

- Assessed all eight `0.4` release-plan criteria at an immutable source revision,
  with exact architecture/CI receipts, 66 passed maintenance checks, fresh
  nine-graph advisory responses, source-only distribution boundaries, checksums
  and unpublished release notes. Outcome remains not-ready: the four-candidate
  comparison criterion and new advisory dispositions are owned follow-ups.
  Scoped RFC-0025 acceptance and historical failures remain unchanged; no
  candidate repair, release, package, tag or version change is introduced.

- Collected NF-102-02 current-source supply-chain/provenance evidence: four
  SBOMs, full selected Go graph, external tooling/native inventories, dated
  advisory and license review, and two clean offline builds per candidate.
  Retained incomplete closure, unresolved tooling risks and differing Rust
  debug artifact hashes; acceptance remains blocked. No dependency, candidate,
  version, release or architecture change.

- Completed NF-102-01's declared validation/diagnostic qualification with four
  native versioned public data entries, explicit separation of raw native
  details, 362 complete public-library cases, preserved legacy CLI behavior and
  unsupported-profile rejection evidence. Historical failures and the frozen
  oracle remain unchanged; the other five remediation cards and architecture
  gates remain open. No product ABI, full-project semantics or release claim.

- Requalified the four repaired validation candidates against the unchanged
  352-case catalog and 59 repeated CLI scope cases, with complete source-bound
  observations and an explicit library/public diagnostic mapping. Retained
  failed public branch-diagnostic parity, native detail differences and untested
  project semantics; NF-102-01 remains an open acceptance blocker. No candidate
  repair, architecture acceptance, release or version change.

- Closed NF-102 as a completed review by explicit maintainer scope amendment.
  Outcome remains not-ready, RFC-0023 remains Draft and all six technical
  acceptance blockers stay open. No technical gate or architecture acceptance
  is inferred; the original review and evidence remain unchanged.

- Recorded NF-102's revision-bound single-maintainer architecture/security review
  of the Draft, subsequent library repair and adopted ownership. Recognized scoped
  352-case passes while retaining current target, diagnostic-contract, supply-chain,
  lifecycle, measurement and mechanism gaps. Added six owned blocker cards and
  rejection checks; outcome not-ready, no language selection or acceptance.

- Recorded explicit RFC-0024 policy adoption and completed NF-101's organization
  with one human reviewer assignment and seven bounded maintenance roles.
  Best-effort/no-SLA support, no backup, design-only runtime and coordination-only
  signing are explicit. Actual review, technical gates, architecture acceptance
  and release readiness remain separate; historical snapshots are unchanged.

- Proposed RFC-0024 and an explicit single-maintainer review mode, with disclosed
  self-review, separate architecture/security lenses and unchanged technical
  gates. Added an opt-in review context and rejection checks; historical reports,
  ownership consent, architecture acceptance and release authority are not inferred.

- Added Draft RFC-0023 and a source-bound Runtime Architecture Decision review
  bundle with exact target observations, three unselected alternatives, eleven
  blocked mandatory gates and pending reviewer/owner/signing/target decisions.
  Four candidate assessments remain ineligible; no architecture acceptance,
  candidate repair, product support claim, runtime or version change.

- Assembled four immutable-source candidate report bundles, preserving failed
  hard gates, target failures, partial evidence and all 84 measurement gaps.
  Added two blank independent scorecards, reconciliation and offline rejection
  checks; schema-valid reports remain ineligible and the decision not-ready.
  No candidate repair, human sign-off, architecture acceptance or version change.

- Prepared three unselected architecture alternatives with inward dependency
  graphs, pure validation/startup interfaces, proposed credential/extension/
  provider/audit mechanisms, version domains and pending ownership. Exact
  prerequisite CI and retained failures are checked offline; no language,
  support promise, runtime implementation or architecture decision is accepted.

- Added four source-bound cross-target measurement gap records covering all
  seven metrics, retained artifact observations and exact prerequisite CI.
  Missing comparable cohorts, workloads and samples remain not-tested;
  no performance ranking, candidate repair or architecture approval.

- Added native Windows AMD64 evaluation-capsule collection, relocated clean
  install/CLI/uninstall evidence and immutable consistency checks. Offline OS
  denial, previous-artifact upgrade/rollback and signing remain not-tested;
  candidate sources, locks, versions and architecture gates are unchanged.

- Added native macOS ARM64 evaluation-capsule packaging, isolated installed
  validate/inspect/offline observations and scoped uninstall evidence. Cohort
  drift, failed relocation, missing predecessor artifacts and untested
  Developer ID/notarization remain explicit; no product publication or version change.

- Recorded a dated `0.2` validation/conformance checkpoint with all eight
  criteria, exact-source maintenance results, compatibility and diagnostic/
  conformance limits, plus offline consistency and rejection checks in CI.
  Existing `v0.2.0` / `v0.3.0` evidence is preserved; no release, refreshed
  conformance claim, runtime behavior or version change is introduced.

- Added native Linux AMD64 evaluation-capsule collection and isolated clean
  install/offline invocation/uninstall evidence tooling. Relocation failures,
  unavailable prior artifacts and untested upgrade/rollback/signing remain
  explicit; no product package, architecture acceptance or version change.

- Prepared four revision-bound candidate supply-chain inventories, SBOMs,
  advisory matching and artifact/provenance records with offline consistency
  and rejection checks. Unknown license/native/runtime closure and untested
  signing or lifecycle remain open; no dependency repair, architecture approval,
  release or version change is introduced.

- Added a source-bound offline/denied-effects experiment for four validation-only
  candidates, with independent synthetic OS controls, immutable harness bindings
  and consistency/rejection checks. Local macOS evidence is bounded; security
  remains partial, other targets not-tested and architecture not-ready.

- Added a single feature lifecycle registry covering every manifest kind and
  numbered RFC, experimental source/profile slices, existing deprecated fields
  and planned implementations, with offline inventory and status-consistency
  rejection checks. Lifecycle, support evidence and RFC stage remain separate;
  no RFC acceptance, new deprecation, runtime, release or version change.

- Prepared a revision-pinned `0.5` beta checkpoint covering all eight readiness
  gates, source-check evidence, open blockers and the next closure actions,
  with an offline CI consistency and non-approval check. The result remains
  `not-ready`; no beta candidate, installable CLI, conformance claim, release,
  architecture acceptance or version change is introduced.

### Changed

- Synchronized public status and release evidence indexes after publishing and
  independently verifying `v0.2.0` and `v0.3.0`. Their exact commits, tags, and
  evidence remain unchanged; no manifest or implementation behavior changes.

## [0.3.0] - 2026-10-01

### Changed

- Completed the separate semantic-consistency milestone review after publishing
  and verifying `v0.2.0`: exact reference namespaces, workflow step and task
  artifact identity, approval and human override relationships, memory policy
  expectations, event declarations, provider constraints and fallback,
  active-definition authority, and Agent Assembly provenance and blockers.
- Recorded maintainer approval of the bounded manual semantic expectations,
  compatibility, coverage gaps, and limitations. This is a cumulative contract
  review, not a claim that existing semantic foundations were newly implemented
  between the two releases.
- Synchronized the semantic milestone, release sequence, and compatibility
  status while preserving manifest `specVersion: "0.1"`, partial validation,
  independently versioned experimental tooling, Draft RFCs, and the blocked
  `0.4` architecture and `0.5` tooling publication gates.

No manifest shape, schema constraint, runtime behavior, reference CLI package,
provider adapter, live integration, or enforcement implementation changes.

## [0.2.0] - 2026-10-01

Validation and conformance milestone. Manifest `specVersion` remains `"0.1"`.
The entries below record the cumulative delta from `v0.1.0`; later-milestone
preparation is included without claiming those milestones are complete.

### Added

- Added separate `0.2` validation/conformance and `0.3` semantic-consistency
  release review packets with revision-pinned preparation checks, criterion
  mapping, compatibility notes, proposed release notes, and remaining
  publication gates. The release plan now makes sequential milestone review
  explicit; no release, tag, manifest dialect, or implementation is introduced.

- Added declarative common library evaluation cases for maintained schemas,
  negative fixtures, local references, YAML, discovery and selected semantic
  boundaries. Historical-library rehearsals do not expand CLI semantic support,
  choose a language, implement a runtime or accept the architecture decision.

- Added a shared three-target runtime evaluation environment and measurement
  contract, sanitized native infrastructure probes, and fingerprint drift checks.
  No candidate, signing result, release support or architecture is accepted.

- Added a runtime language evaluation preparation packet with a pinned
  specification corpus and digests, 11 shared validation and inspection cases,
  candidate-neutral diagnostics, non-claiming evidence report templates,
  rejection checks, and CI rehearsal. Experiment targets are confirmed as
  Linux AMD64, macOS ARM64 and Windows AMD64 without a support promise;
  no candidate, runtime language, architecture, release, or support claim
  is selected.

- Refreshed README status and navigation for possible `0.5` reference tooling
  beta review while keeping `v0.1.0` as the latest release and the `0.2` track
  unreleased. No beta candidate, package, `NF-CLI` claim, manifest version,
  or repository release is introduced.
- Added a non-approving `0.5` reference tooling beta readiness checklist with
  separate version and decision gates, exact-candidate evidence, bounded CLI
  behavior, no-runtime safety, artifact verification, compatibility, support,
  and independent release review. No beta candidate, tag, package, conformance
  claim, or version change is introduced.
- Added a paired, revision-pinned draft conformance statement for the
  repository schema validator, with an explicit `NF-SCHEMA` partial scope,
  CI evidence, limitations, and matching-form checks. No validator package,
  published support claim, semantic or CLI conformance, runtime, or version
  change is introduced.
- Added reference CLI release dry-run notes with revision-pinned source-checkout
  checks, isolated starter rehearsal, evidence capture, stop conditions, and
  explicit artifact and decision gates. No CLI alpha, package, tag, conformance
  claim, runtime behavior, or version change is introduced.
- Added an adopter guide covering pilot selection, a pinned tooling checkout,
  starter creation and customization, incremental module adoption, explicit
  project validation, troubleshooting, and evidence review. The guide preserves
  current tooling and support boundaries; no schema, runtime, or version changes.
- Improved public bug report, specification proposal, and pull request
  templates with revision-scoped evidence, reproduction or validation steps,
  compatibility and migration impact, safety review, and clear private
  security reporting guidance. No specification, schema, or version changes.
- Added a central migration guide skeleton with change classification,
  version-domain selection, a reusable migration record, fail-closed procedure,
  validation and rollback evidence, safe automation requirements, and links to
  maintained migration routes. It adds no migration command, deprecation
  deadline, support promise, release, schema, runtime behavior, or version.
- Added goal-based documentation reading paths, a compact repository guide map,
  and an offline navigation check that verifies local Markdown targets,
  first-level documentation index coverage, and top-level README guide links in
  CI. This changes no specification, schema, runtime behavior, or version.
- Expanded the security model with trust boundaries, Draft RFC-0022 policy
  composition, scoped decisions, revalidation, untrusted content and delegation,
  uncertain outcomes, operation limits, audit failure handling, and manual
  review scenarios. No runtime enforcement, manifest fields, schema changes,
  conformance certification, or release is introduced.
- Added a provider-neutrality review checklist with traceable evidence,
  failure and unsupported scenarios, existing validation coverage and limits,
  and links from contribution, pull-request, maintainer, and readiness reviews.
  This review aid changes no manifest, schema, runtime behavior, or version.
- Added an MCP integration review companion for the existing experimental
  `io.nexflow.mcp` profile, with adoption evidence, scoped tool effects,
  independent policy decisions, transport and credential boundaries, uncertain
  outcomes, unsupported surfaces, and publication limits. Two fictional
  declaration fragments and expanded offline checks demonstrate existing
  shapes without adding a runtime, binding schema, authority, or version bump.
- Added the experimental `io.nexflow.issue_tracker` policy profile, closed
  schema, RFC-0021, fictional declaration fragments, and offline boundary
  checks in schema CI. The profile separates external issue identity, status,
  comments, and events from local task, approval, and acceptance authority;
  specifies scoped mutations, concurrency, retry, network, credential, and
  audit boundaries; and implements no adapter or synchronization. Manifest
  `specVersion`, CLI output, and release versions remain unchanged.
- Added a machine-readable `io.nexflow.github` draft profile, closed schema,
  RFC, documentation, maintained Software Team binding checks, and focused
  regression coverage for provider authority, mutable refs, immutable commit
  evidence, separated repository operations, pull request and review
  authority, untrusted content, network and credential mediation, webhooks,
  audit, and fail-closed behavior. No GitHub client, API binding, token flow,
  webhook receiver, repository mutation, pull request merge, Actions
  execution, or runtime support is implemented.
- Added a standalone `0.1-draft` extension registry metadata model with a
  closed JSON Schema, fictional example snapshot, ownership verification
  states, immutable profile source pins, compatibility and risk signals,
  publication lifecycle, deterministic namespace rules, and focused checks.
  The model is optional discovery metadata: no registry service, published
  snapshot, ownership verification, remote lookup, installation, loading,
  execution, permission grant, or conformance certification is implemented.
- Specified future core schema bundle publication: a language-neutral,
  single-`specVersion` archive with a machine-readable inventory, independent
  version domains, per-schema digests, deterministic assembly, safe extraction,
  offline reference resolution, provider-neutral distribution, consumer
  verification, and explicit release gates. No bundle, package, hosted schema
  endpoint, artifact version, or conformance claim is published.
- Added a cataloged conformance claim fixture suite with five fictional base
  claims and 37 accepted and rejected cases across subject types, lifecycle,
  scope, schema snapshots, support levels, evidence, limitations, behavior,
  closed fields, and attestation. The runner validates catalog integrity and
  exact JSON Schema rejection boundaries without evaluating implementations,
  following evidence, or making a conformance claim.
- Added blocked, pre-publication reference CLI alpha release notes with
  candidate metadata, source-checkout evidence, safety non-goals, known
  limitations, independent version domains, artifact verification needs, and
  explicit publication gates. No CLI package, alpha release, version change,
  or `NF-CLI` conformance claim is introduced.
- Added an examples validation walkthrough covering repository-wide schema
  checks, Minimal Team validation and declared inspection, static graphing, a
  complete Software Team assembly, an intentional schema failure, JSON output
  interpretation, and the limits of successful validation.
- Added a reference CLI documentation entry point that maps the proposed
  public commands to runnable repository prototype evidence, input and output
  boundaries, effect limits, version separation, verification commands, and
  promotion gates without claiming a distributed CLI or `NF-CLI` conformance.
- Added a dedicated GitHub Actions workflow for all eight repository CLI
  prototype checks on pull requests and pushes to `main` or `develop`. CLI
  regressions now have an independent status and timeout while schema,
  semantic, and model-boundary checks remain in their existing workflow.
- Added 15 cataloged repository CLI fixture cases for successful discovery,
  validation, inspection, and static graphing; bounded starter creation;
  discovery, schema, and init failures; and runtime-like command rejection. A
  dedicated CI check validates every result against the JSON output contract
  and verifies declared input mutation boundaries without making a reference
  CLI or runtime claim.
- Added executable no-runtime guardrails to the repository CLI prototype: a
  closed immutable effect budget for every command, reviewed first-party module
  graph, runtime-like command rejection, denied network, process, and filesystem
  mutation APIs, read-only project snapshots, inert manifest content checks,
  and a fixed init write-set check now run in CI. This is regression evidence,
  not an operating-system sandbox, reference CLI conformance claim, or runtime.
- Added a source-grounded threat model for the current specification repository
  and conditional future runtime, including assets, actors, trust boundaries,
  effective resources, security invariants, assumptions, prioritized attacker
  stories, mitigations, severity calibration, and review triggers. It does not
  report a vulnerability or claim that future runtime controls are implemented.
- Added bounded `init` to the repository CLI prototype. It writes a built-in,
  versioned three-manifest Core Profile starter into an explicit existing
  directory, uses provider-neutral `suggest_only` and human-review defaults,
  skips exact template matches, and refuses conflicting files or symbolic
  links without an overwrite mode. Focused init checks run in CI. This does not
  initialize a runtime, install dependencies, configure providers, or create a
  reference CLI release.
- Added a structured, fail-closed credential handling policy with opaque
  requirement references, exact actor, purpose, capability, and target scope,
  operation-only leases, fixed no-ambient and no-exposure controls, approval,
  redacted audit, a Software Team example, and focused schema and semantic
  checks. Credential storage, broker integration, authentication, injection,
  rotation, revocation, and runtime enforcement remain unimplemented.
- Added a compact Solo Developer example with one human maintainer, one AI
  coding assistant, approval-gated repository changes, local context, a
  three-task workflow, review handoff, and audit event declarations. Its ten
  manifests intentionally omit provider and runtime configuration.
- Added schema-first `graph` to the repository CLI prototype, deriving static
  declaration nodes and selected reference edges from bounded inspection.
  Edges distinguish resolved, unresolved, ambiguous, and redacted targets while
  preserving Workflow scope. Focused graph checks run in CI. This is not an
  execution plan, full semantic graph, renderer, or reference CLI alpha.
- Added schema-first `inspect` to the repository CLI prototype, with Project
  summaries, declaration occurrences, and selected unresolved references for
  all 17 manifest kinds. Text and JSON preserve source pointers and workflow
  scope, omit free text and credential fields, and fail without partial output
  on resource or reference budget overflow. Focused inspection checks run in CI.
  This is not effective configuration, Agent Assembly, or a reference CLI alpha.
- Added opt-in `--format json` to the repository CLI prototype, with an
  independent `0.1-draft` output schema, structured diagnostics and check states,
  safe related locations, deterministic ordering, and explicit truncation.
  All command outcomes use one JSON result on stdout; default text output and
  exit meanings remain compatible. Focused diagnostic checks run in CI.
  This does not stabilize the catalog, release a CLI, or change manifest versions.
- Added a maintainer guide for change routing, synchronized specification
  surfaces, local validation, pull request review, RFC stages, release evidence,
  security corrections, and factual handoffs.
- Added structural `validate` to the unreleased repository CLI prototype,
  using bounded discovery and the repository-owned schemas for all 17 kinds.
  It checks formats without coercing, filling, or rewriting input, reports
  bounded and redacted `NF-SCHEMA` diagnostics, and returns failure for unsafe,
  unsupported, or invalid input. Focused CLI validation checks run in CI.
  This is not a reference CLI alpha, full semantic validation, or a runtime.
- Added a non-distributed repository CLI prototype with help, unreleased
  version identification, strict argument handling, explicit unsupported
  commands, and a discovery-only inventory. It does not select a runtime or
  replace the pending reference CLI architecture decision.
- Added bounded directory Project selection for exactly one `project.yaml` or
  `project.yml`, reusing explicit-file and Project-hint discovery without
  scanning unrelated files, expanding bundles, or executing manifests.
- Added discovery and CLI prototype regression checks to repository CI.

### Changed

- Prepared the `0.4` alpha checkpoint as a blocker-bearing readiness
  assessment across version mapping, architecture, CLI scope, validation,
  no-runtime safety, conformance, packaging, ownership, and documentation. Its
  decision is `not-ready`; it does not release a CLI, change any version,
  accept RFC-0011, or move reference tooling out of the `0.5` preview line.
- Advanced the experimental CLI output contract from `0.3-draft` to
  `0.4-draft` for successful initialization reports and init-specific failure
  diagnostics. Existing read-only command results are unchanged; no manifest
  `specVersion`, schema snapshot, or specification release changes.
- Advanced the experimental CLI output contract from `0.2-draft` to `0.3-draft`
  for successful static graph results. All commands emit the new version; no
  manifest `specVersion`, schema snapshot, or specification release changes.
- Advanced the experimental CLI output contract from `0.1-draft` to `0.2-draft`
  to represent successful inspection and its result shape. All commands emit
  the new version; migration requires updating the accepted output schema and
  version together. No manifest `specVersion` or specification release changes.
- Reduced Minimal Team from 17 manifests to a three-manifest Core Profile
  onboarding path with Project, ActorSet, and compact AgentSet. Its guide now
  gives a staged path to policy, work, data boundaries, and advanced agent
  versioning without implying execution or access.
- Consolidated repository syntax, manifest discovery, example coverage, schema
  compilation, and structural validation in the Node-based `npm run validate`
  command; removed the redundant legacy smoke command and synchronized CI and
  contributor documentation.
- Refreshed the README status to distinguish the frozen `v0.1.0` release
  baseline from unreleased `0.2` validation and conformance work.
- Hardened discovery against unsupported Project versions, inherited hint
  names, unsafe YAML, invalid resource limits, oversized reads, and symlinked
  source paths; diagnostics no longer echo raw parser or filesystem errors.

## [0.1.0] - 2026-08-23

### Changed

- Promoted the reviewed `v0.1.0-rc.1` specification snapshot after repeating
  the full repository check set against the exact stable commit.
- Synchronized release status, roadmap priorities, and historical version
  rationale discovered during post-publication candidate review.
- Preserved manifest `specVersion: "0.1"` and every documented limitation; this
  release does not add runtime, provider, integration, or orchestration support.

## [0.1.0-rc.1] - 2026-08-23

This release candidate records the first evaluated `0.1` repository snapshot.
Manifest `specVersion` remains `"0.1"`; the release does not imply runtime,
provider, integration, or orchestration support.

### Added

- Added a Runtime Architecture Decision review framework with pinned evidence
  requirements, eleven mandatory gates, blocker and follow-up classification,
  a reproducible review record, explicit acceptance rules, and a factual
  `not-ready` baseline without selecting a language or implementing a runtime.
- Defined a language-neutral CLI and runtime responsibility boundary with
  command-specific effect budgets, offline and filesystem rules, static versus
  runtime fact ownership, explicit runtime-preflight separation, inert
  extension handling, safe shared-library dependencies, deterministic output,
  and independent `NF-CLI` and `NF-RUNTIME` conformance claims without
  implementing a CLI or runtime.
- Defined a runtime-neutral event and audit storage boundary that separates
  event declarations, event instances, audit records, evidence, projections,
  receipts, stores, indexes, and telemetry; requires redaction before
  persistence or export; and documents ordering, duplicates, durability,
  retention, deletion, access, integrity, gaps, recovery, compatibility, and
  conformance without selecting or implementing storage technology.
- Defined a runtime-neutral provider adapter boundary with host-owned selection
  and fallback, explicit support records and invocation plans, deterministic
  request translation, mediated credentials and network access, tool and
  streaming boundaries, normalized failures and responses, retry rules, audit
  explanations, and conformance requirements without implementing provider
  clients or runtime calls.
- Added a central draft diagnostic code catalog with status and family
  registries, severity semantics, suggested messages, safe remediation,
  deterministic output and redaction guidance, implemented discovery and Core
  Profile codes, candidate schema, reference, bundle, and effective
  configuration codes, and explicit reserved areas without claiming a stable
  CLI contract.
- Defined a runtime-neutral extension loading boundary with separate project
  and implementation discovery, exact immutable resolution, fail-closed
  unsupported handling, host isolation, per-operation authorization, update
  controls, audit evidence, and conformance requirements without implementing a
  loader or registry.
- Added a neutral Runtime Language Evaluation Matrix for TypeScript, Python,
  Rust, and Go with hard gates, weighted criteria, identical validation-only
  prototypes, evidence records, target measurements, and no language choice.
- Froze the future `0.1` candidate scope with a 17-kind manifest baseline,
  explicit treatment for RFC-0001 through RFC-0019, migration-only and deferred
  surfaces, five remaining blockers, and scope-change rules.
- Added a licensing and patent rationale that retains MIT for the `0.1`
  specification phase, records the Apache-2.0 patent tradeoff, and defines
  mandatory review triggers without changing the repository license.
- Added draft CloudEvents 1.0.2 and OpenTelemetry EventRecord mapping profiles
  with canonical event names, field projections, severity normalization,
  trace-context separation, import authority, and transport and storage
  boundaries.
- Added a fixture inventory and cross-linked schema, validation, conformance,
  fixture, and example guides so validation evidence is easier to discover and
  interpret without overstating its scope.
- Added the optional `ActorSet` manifest, shared typed-reference primitives,
  kind-specific actor relationships, and an identity-preserving Minimal Team
  migration guide.
- Extended semantic reference smoke checks with authoritative ActorSet
  resolution, explicit agent bridge validation, relationship references, and
  cycle detection.
- Added focused ActorSet schema boundary checks to the repository CI workflow.
- Added a structured, fail-closed outbound network access policy model with
  actor, purpose, destination, approval, transport, audit, and legacy migration
  semantics.
- Added the standard `access_network` capability to the software team example
  and semantic smoke checks for network policy references.
- Added a structured human override project policy with typed human-controlled
  authorities, closed narrowing operations, fail-closed response,
  approval-gated resume, required audit events, a Minimal Team example, and
  focused boundary checks.
- Added RFC-0017 for human override authority, response, resume, audit,
  compatibility, and future runtime boundaries.
- Added focused AgentSet identity boundary checks and an identity migration
  guide.
- Added authoritative unique-active agent definition selection semantics,
  selection audit events, an effective configuration guide, and focused
  structural and selection checks.
- Added cataloged negative schema fixtures for required fields, enum values, ID
  formats, and unknown manifest kinds, with a dedicated CI command that verifies
  each expected rejection.
- Defined Agent Assembly as the read-only inspection projection of Effective
  Agent Configuration, including deterministic derivation, authority,
  provenance, blocker, serialization, security, compatibility, and conformance
  boundaries.
- Added a P0-P3 semantic reference inventory covering target namespaces,
  deterministic resolution, current smoke coverage, known gaps, deferred
  ambiguous fields, non-reference lookalikes, and maintenance rules.
- Added a standalone typed-reference guide and focused schema checks covering 53
  accepted and rejected cases across shared generic, scoped, transitional,
  actor, agent, and extension reference definitions.
- Added deterministic workflow-wide step and assembly-wide task artifact
  namespace contracts with 13 focused positive and negative cases.
- Added typed approval gate targets with closed resource kinds, explicit workflow
  scope, 16 focused schema cases, semantic target resolution, and migration
  guidance for deprecated ambiguous `appliesTo`.
- Added a closed provider feature vocabulary with 11 focused schema cases and
  an explicit boundary from project action capabilities and permissions.
- Added a standalone `0.1` conformance claim schema, synchronized YAML and
  Markdown templates, evidence and limitation rules, publication guidance, and
  15 focused positive and negative format checks including profile qualifiers.
- Added a machine-readable Core Profile definition with required Project and
  participant slots, optional module qualifiers, dependency rules, fail-closed
  omission semantics, and 16 focused conformance cases.
- Added RFC-0018 and a machine-readable experimental `io.nexflow.mcp` extension
  profile with explicit context/action, capability, permission, approval,
  network, credential, audit, and fail-closed boundaries.
- Added 10 focused MCP profile and ContextSet checks plus a complete Software
  Team MCP extension, capability, permission, and source binding.
- Added a structured provider constraint vocabulary covering training use,
  residency, tool use, sensitivity, cost, latency, deployment, network posture,
  approval, and retention, with 17 focused schema cases.
- Added a standalone `0.1` candidate readiness record with eight explicit gates,
  evidence requirements, release decision guards, a non-claiming template, and
  14 focused positive and negative checks wired into CI.
- Added explicit local manifest discovery for file lists and Project source
  hints, conservative document cardinality, multiple unique Workflow inventory,
  a five-document focused fixture, and 24 boundary checks wired into CI.
- Added RFC-0019, a normative MCP/A2A ownership map, and the experimental
  `io.nexflow.a2a` policy profile for external agent, skill, message, task, and
  artifact boundaries without copying either protocol.
- Added 13 focused A2A profile checks for external authority, opaque identity,
  work and artifact separation, permissions, network callbacks, credentials,
  audit expectations, and fail-closed behavior, wired into CI.

### Changed

- Prepared the `0.3` architecture checkpoint as a blocker-bearing status
  snapshot: neutral evaluation, CLI/runtime, extension, provider, audit, and
  review boundaries are documented, while the decision RFC, comparable
  prototypes, package model, security evidence, conformance strategy, target
  artifacts, and ownership evidence remain unresolved. The checkpoint does not
  publish a release, change `specVersion`, select a language, or unblock
  implementation.
- Refreshed the public architecture status and roadmap after the decision review:
  the outcome remains `not-ready`, evidence-closure work is ordered, each review
  outcome has an explicit next path, and CLI or runtime implementation remains
  blocked until a revision-pinned RFC is accepted.
- Refreshed the README support snapshot, navigation, near-term priorities, and
  known limitations using evidence from the compatibility matrix and repository
  validation workflow.
- Added machine-readable examples to common typed-reference definitions and
  wired the focused primitive check into CI.
- Extended semantic reference smoke checks to reject duplicate workflow stages,
  workflow steps, and task artifacts while resolving step dependencies and
  handoff artifacts through the accepted namespaces.
- Migrated maintained approval gate target examples from scalar `appliesTo`
  values to exact typed task and context-source references.
- Migrated maintained provider declarations from ambiguous `capabilities` to
  `features`; the legacy field remains structurally valid but deprecated.
- Migrated maintained provider training policy from deprecated
  `allowTrainingUse` booleans to explicit `trainingUse` values and documented
  provider-versus-model-profile constraint composition.
- Tightened MCP ContextSet sources to require server and surface inventory;
  tool and action surfaces now require a non-empty allow-list and explicit
  approval posture in the draft schema.
- Removed the unresolvable AgentDefinition `memoryPolicyRef` draft field,
  established `memoryScopes` to `MemorySet` as the only core memory selection
  contract, and added migration guidance plus focused rejection checks.
- Made `Project.manifests` an optional source-hint map so reduced Core Profile
  projects do not require empty files for unadopted modules; existing complete
  maps remain valid.
- Added migration-compatible plural `Project.manifests.workflows` source hints
  while preserving the singular `workflow` form and rejecting coexistence.
- Added required explicit `scope.profiles` qualifiers to the unreleased
  `claimVersion: "0.1"` conformance claim format and synchronized both
  templates and focused checks.
- Added a roadmap checkpoint separating candidate evidence, release decisions,
  known draft boundaries, and post-`0.1` work.
- Simplified the required AgentSet shape to stable AI identity, role,
  description, responsibilities, and skills while keeping duplicated behavior
  and access fields schema-valid but deprecated for compatibility.
- Migrated the Minimal Team AgentSet to compact identity and extended semantic
  checks for human override authorities, resume gates, and audit events.
- Tightened active agent definitions to require complete component, approved
  review, compatibility, activation, and audit metadata while keeping draft
  definitions authoring-compatible.
- Activated the Minimal Team definition, prompt set, and retrieval profile as
  the maintained authority example and extended semantic checks for active
  lifecycle compatibility.

### Candidate Notes

- The exact release commit, evaluated readiness record, complete check output,
  and cross-surface review are attached to the `v0.1.0-rc.1` GitHub release.
- The `0.3` architecture preparation checkpoint is prepared but not passed. It
  is a public evidence and blocker summary, not a release tag or Runtime
  Architecture Decision.
- The public version line remains unchanged: `0.3` covers semantic consistency,
  while Runtime Architecture Decision readiness remains a `0.4` outcome.
- Reference CLI work remains blocked until the decision review reaches
  `accepted`; the checkpoint alone grants no implementation or conformance
  status.
- The release candidate remains a draft specification release rather than
  a runtime, CLI, provider integration, or orchestration release.
- Current repository evidence covers 17 schema-backed manifest kinds, 7
  maintained project examples, 113 structurally validated manifests, and
  limited semantic reference smoke checks.
- Draft RFCs remain proposals unless their decisions are accepted and reflected
  consistently in documentation, schemas, examples, compatibility guidance,
  migrations, and release notes.
- Release evidence records the readiness outcome, exact commit, validation
  results, compatibility notes, known limitations, and blocker closure without
  changing manifest `specVersion`.

## [0.1.0-draft] - 2026-05-29

### Changed

- Normalized actor and agent vocabulary, agent identity/definition/assembly distinctions, permission effect language, event type terminology, schema enum descriptions, example wording, and draft RFC references.
- Upgraded the schema validation workflow to run repository smoke checks and full example manifest schema validation.
- Tightened common ID syntax, documented exact reference resolution, and separated dotted event types from entity IDs across schemas and examples guidance.
- Aligned extension and context schema vocabularies with retrieval profiles and sanitized product research content used by the reference examples.
- Declared referenced `agent.started` audit events across the minimal, software, and startup examples and clarified project-level event reference resolution.

### Added

- Compatibility matrix covering current spec, schema, example, validator, CLI, runtime, and extension support without implying unimplemented conformance.
- `0.1` readiness checklist covering docs, schemas, examples, validation, RFCs, compatibility, safety, limitations, blockers, and release evidence.
- Semantic reference smoke command for checking core cross-manifest references in examples without claiming full semantic validation.
- Public release plan describing readiness criteria from `0.1` draft through `1.0` without publishing date commitments.
- Reproducible, lockfile-pinned validation command for checking every reference manifest against its draft JSON Schema.
- Repository smoke script for schema JSON syntax, example YAML syntax, and manifest kind discovery checks.
- Initial specification-first repository structure.
- Core documentation set under `docs/`.
- Draft conformance vocabulary for manifests, validators, CLIs, runtimes, and extensions.
- Validation workflow guidance for schema and future semantic checks.
- Schema guide for schema scope, update rules, and validation boundaries.
- Schema design notes explaining schemas as practical validation aids rather than complete formal semantics or runtime enforcement.
- Examples guide for reference team selection and manifest file sets.
- Detailed example matrix for comparing complexity, context sources, autonomy posture, approval gates, integrations, validation focus, and learning path.
- Example consistency checklist for IDs, references, capabilities, permissions, context, memory, events, safety, and local checks.
- Clarified capability and permission separation with allow, deny, and approval-required examples.
- Approval gate semantics for approvers, decisions, evidence, scope, expiry, revocation, and runtime expectations.
- Expanded context source taxonomy with source fields, freshness guidance, web boundaries, MCP metadata, and classification rules.
- Expanded memory sensitivity rules with ownership, allowed writers, update modes, prohibited content, audit events, and cross-scope leakage guidance.
- Glossary for stable specification vocabulary.
- Cross-linked README, docs index, roadmap, and manifest reference across core models, validation, conformance, schemas, examples, and runtime planning docs.
- Draft RFC-0003 for conformance levels and compatibility impact vocabulary.
- Draft RFC-0004 for agent definition versioning across models, prompts, retrieval profiles, permissions, memory, autonomy, and extensions.
- Draft RFC-0005 for validation strategy across syntax checks, JSON Schema validation, manifest inventory, semantic validation, diagnostics, and safety boundaries.
- Draft RFC-0006 for extension namespace ownership, lifecycle transitions, registry expectations, compatibility, and safety boundaries.
- Draft RFC-0007 for approval gate declarations, requests, decisions, evidence, scope, expiry, revocation, evaluation order, and future enforcement boundaries.
- Draft RFC-0008 for memory retention, ownership, visibility, consumers, writers, sensitivity, promotion, correction, deletion, expiry, audit, and future runtime boundaries.
- Draft RFC-0009 for event envelope identity, actor, subject, correlation, causation, payload, audit, redaction, ordering, and future runtime boundaries.
- Draft RFC-0010 for provider preferences, constraints, model profile selection, fallback, explainability, and future runtime audit boundaries.
- Draft RFC-0011 for validation-only reference CLI scope across `validate`, `inspect`, `graph`, and `init`.
- Draft RFC-0012 for optional manifest bundling, expansion, validation, compatibility, and safety boundaries.
- Draft RFC-0013 for first-class human, agent, automation, service, and authority actors, including identity, delegation, validation, compatibility, and migration boundaries.
- Draft RFC-0014 for effective agent configuration source-of-truth, definition selection, domain-specific precedence, conservative policy composition, validation, audit, and migration boundaries.
- Draft RFC-0015 for typed resource references, target-kind and scope namespaces, deterministic resolution, ambiguity diagnostics, and migration from unqualified IDs.
- Draft RFC-0016 for a minimum core profile, optional modules, dependency-driven incremental adoption, multiple workflows, and logical manifest discovery independent of file layout.
- Foundational cross-RFC review aligning the Actor Model, Effective Agent Configuration, Typed References, and Core Profile proposals with safety invariants, blockers, migration gates, and implementation order.
- Draft agent definition vocabulary for versioned behavioral releases assembled from model, prompt, retrieval, permission, capability, context, memory, autonomy, and extension references.
- Draft model profile vocabulary for provider-neutral model selection, pinned and floating references, constraints, fallback, review triggers, and audit expectations.
- Draft prompt set vocabulary for prompt identifiers, revisions, source references, ownership, safety review, compatibility impact, and audit expectations.
- Draft retrieval profile vocabulary for context source references, index versions, chunking, freshness, citations, sensitivity, review triggers, and audit expectations.
- Initial Agent Assembly documentation connecting agent definitions, model profiles, prompt sets, retrieval profiles, permissions, context, memory, autonomy, extensions, versioning, review, compatibility, and future audit expectations.
- Expanded minimal team example notes with learning goals, reading path, reference chain, safety notes, and local checks.
- Strengthened software team example lifecycle, pull request review evidence, QA handoffs, and documentation handoff notes.
- Refined startup team example product approval gates, research context, handoffs, and release readiness evidence.
- Expanded enterprise team example with audit-ready evidence, compliance signoff, restricted context, restricted memory, and release controls.
- Expanded product delivery team example with many-to-many handoffs, explicit product acceptance, quality evidence, and launch readiness details.
- Added open-source maintainer example for issue triage, maintainer scope decisions, documentation updates, PR review, and release notes.
- Added research lab example for literature review, experiment planning, reproducibility artifacts, citations, publication claims, and research memory limits.
- Draft JSON Schemas for core manifests.
- Reference examples for minimal, software, startup, enterprise, product delivery, open-source maintainer, and research lab teams.
- Governance and RFC process.
- MIT License.
- Contributor, security, and agent guidance.
