# Contributing to NexFlow

Thank you for helping shape NexFlow. This project is specification-first, so documentation, examples, schemas, and governance changes are first-class contributions.

## Ways to Contribute

- improve terminology and concepts
- propose manifest changes
- add or improve examples
- improve JSON Schemas
- refine authoring profiles and dependency contracts
- review security and autonomy rules
- write RFCs
- report ambiguity or unsafe defaults
- help design future validation tooling

## Before You Start

Read:

- [README.md](README.md)
- [docs/index.md](docs/index.md)
- [rfcs/README.md](rfcs/README.md)

Maintainers should also use the [Maintainer Guide](docs/maintainer-guide.md) for
change routing, synchronized review, merge, release, and security boundaries.

## Change Types

Small clarifications may be proposed directly in a pull request.

Create task branches from the current `develop` and target their pull requests
at `develop`, including documentation and maintenance changes. `develop` is the
default integration branch. Pull requests into `main` must come from this
repository's `develop` and promote a reviewed release candidate. Merging a task
does not authorize a release. See the [branch and release flow](docs/maintainer-guide.md#branch-and-release-flow).

Use the repository's bug report or specification proposal issue template when
opening a public issue. Include a minimal public example and the affected
revision when known. Use the pull request template to record compatibility,
safety, validation results, and remaining review questions. Vulnerabilities
and private data exposure belong in the private reporting path in
[SECURITY.md](SECURITY.md), never in a public issue or pull request.

Use an RFC for:

- new core concepts
- manifest model changes
- schema-breaking changes
- runtime architecture decisions
- security model changes
- extension lifecycle changes
- compatibility policy changes

## Pull Request Checklist

- Review README status, [release sequence](release/README.md#published-versions), SECURITY, CONTRIBUTING, the roadmap,
  compatibility and affected guides for every change. Update affected claims;
  record reviewed-but-unchanged surfaces in the PR rather than editing them
  only to change a date. Run the documentation navigation/status check.
- Schemas are updated if manifest fields changed.
- Examples are updated if behavior changed, and example changes follow [examples/CHECKLIST.md](examples/CHECKLIST.md).
- Changelog is updated for user-visible changes.
- Security and autonomy impact is considered.
- Provider and runtime neutrality are preserved.
- Provider-related changes include scoped evidence from the
  [Provider Neutrality Checklist](docs/provider-neutrality-checklist.md).
- Any breaking change includes migration guidance based on the
  [Migration Guide](docs/migration-guide.md), with exact source and target
  revisions, validation evidence, ambiguity handling, and rollback boundaries.

## Specification Language

Use normative terms carefully:

- **MUST** means required for conformance.
- **SHOULD** means recommended unless there is a documented reason.
- **MAY** means optional.

Avoid implying that planned runtime behavior already exists.

## Local Validation

For versioned 1.0 schemas, source reader or migration changes, run
`node scripts/specification-smoke.mjs` as well as affected existing checks. Keep
the exact 0.1 inputs and original evidence; update the versioned schema index
only for an approved format change. Schema/source-authoring success is separate
from independent semantic conformance and release readiness. See the
[1.0 source authoring scope](docs/1.0/schema-reader-migration.md).

This repository provides JSON Schemas, maintenance checks, experimental tooling
and the published [reference validation library](packages/validation/README.md).
The CLI/library developer preview is available as [v0.5.0-alpha.1](https://github.com/iwizy/NexFlow/releases/tag/v0.5.0-alpha.1);
[release qualification](release/0.5-preview-review.md) records its bounded scope.
New source builds are separate candidates, identified by their own source and digests.

For the [offline schema candidate](docs/1.0/offline-schemas.md), run
`python3 -B scripts/schema-bundle/check.py ../schema-review` on a clean
commit with a new output directory. Review the [manifest bundle examples](docs/manifest-bundle-review.md)
separately with `node --import ./scripts/test/package-network-deny.mjs scripts/manifest-bundle-review.mjs`.

For [actor migration](docs/1.0/actor-migration.md), also run
`node scripts/authoring/check.mjs` to compare all eight examples, verify
the retained input hashes and exercise recovery and refusal controls.
Review any changed record digest against its tool and schema inputs.

For the [semantic preview](tooling/reference/semantics.md), run package
checks and the independent source qualification. Preserve the frozen
observations and compare the additional semantic-review.json report.

Install the pinned root
maintenance tooling and run the repository validator before opening a pull request:

```sh
npm ci --ignore-scripts
npm run documentation-navigation-smoke
node scripts/interoperability-corpus-smoke.mjs
npm run validate
npm run negative-schema-fixtures
npm run typed-reference-schema-smoke
npm run approval-gate-target-schema-smoke
npm run work-reference-namespace-smoke
npm run actor-schema-smoke
npm run agent-identity-schema-smoke
npm run agent-definition-authority-smoke
npm run core-profile-smoke
npm run manifest-discovery-smoke
npm run cli-prototype-smoke
npm run cli-validation-smoke
npm run cli-diagnostics-smoke
npm run cli-inspection-smoke
npm run cli-graph-smoke
npm run cli-init-smoke
npm run cli-no-runtime-guardrails-smoke
npm run cli-fixture-smoke
npm run runtime-evaluation-smoke
npm run issue-tracker-extension-smoke
npm run human-override-schema-smoke
npm run provider-feature-schema-smoke
npm run conformance-claim-smoke
npm run semantic-smoke
```

Changes to interoperability adapters or reports also require
`node scripts/interoperability-comparison-smoke.mjs` and a fresh two-run
reference/native Python comparison using the unchanged corpus and locks. See
the [comparison procedure](docs/0.8/interoperability-comparison.md). Retain all
unsupported cases and differences; a verified report is not a conformance pass.
For the 0.8 source review and its subsequent maintenance, also run
`node scripts/release-0-8-readiness-smoke.mjs` and follow the
[release review](release/0.8/review.md) and its publication boundary.
For the 0.9 source review and maintenance, also run
`node scripts/stabilization-migrations-smoke.mjs` and
`node scripts/release-0-9-readiness-smoke.mjs`. Preserve frozen evidence and
separate current documentation from the exact published
[0.9 source verification](release/0.9/publication-result.md).

For NF-127/current stable-core release preparation, run
`node scripts/release-1-0-readiness-smoke.mjs`. It verifies the source-bound
[1.0 record and retained evidence](release/1.0/review.md); CI additionally
rehearses the exact source archive on the three native targets. Review readiness,
source-main promotion and actual publication remain separate actions.

Root maintenance checks require Node.js 20 or newer. The validator checks schema
JSON and example YAML syntax, rejects aliases and duplicate mapping keys, verifies manifest-kind
discovery and example coverage, compiles every schema, and validates every
example against the schema selected by its `kind`. `package-lock.json` pins the
validation dependencies for reproducible contributor and CI use. This root
maintenance range is separate from the exact reference-library toolchain.
TypeScript/layout B is adopted in [RFC-0025](rfcs/RFC-0025-reference-implementation-architecture.md)
for the bounded developer/design scope; a workflow runtime is not implemented.

Changes to the reference library or its workspace adapter also require Node.js
26.15.0, npm 11.20.0 with the [isolated security overlay](docs/build-npm-toolchain.md)
and the pinned TypeScript compiler. Provision and select that private tool before
current package qualification; never modify a global npm installation. The
following source build commands also remain available from the repository root:

```sh
node "$npm_execpath" ci --prefix packages/validation --ignore-scripts
node packages/validation/scripts/build.mjs
node scripts/reference-validation-smoke.mjs
node packages/cli/scripts/build.mjs
node scripts/reference-cli-smoke.mjs
```

The focused verifier builds and packs the library, imports it outside the
checkout, checks declarations and public boundaries, and compares the unchanged
frozen catalog. Some catalog operations are internal migration regressions,
not public API or full semantic conformance. NF-106 adds the separate source CLI
entry described in the [preview guide](docs/reference-cli-preview.md). Its
verifier covers grammar, diagnostics, static graphing and denied effects from
the real relocated entry. These checks do not establish final CLI
installation, target lifecycle, current advisory acceptance or release readiness.

The direct builds above exercise the pinned 0.1 preview. The dual-format
candidate uses [separate entry points](tooling/reference/README.md) and shared
modules. The [candidate verifier](docs/reference-package-candidate.md) additionally
requires a clean committed tree and new output/report paths outside it:

```sh
node scripts/reference-packages-smoke.mjs --out /absolute/new-candidate-directory --report /absolute/qualification.json
```

It qualifies actual offline installation of the candidate. Current
[security](docs/reference-package-security.md) and [native lifecycle](docs/reference-native-lifecycle.md)
records qualify their own exact bytes; they do not approve a release. Keep
the genuine predecessor and selected successor intact for upgrade/rollback.
NF-110 synchronizes the [installation](docs/reference-cli-installation.md),
[compatibility](docs/reference-cli-compatibility.md) and release packet. Documentation
inside an archive changes its digest and requires applicable requalification.

### Check documentation before a PR

Run `npm run documentation-navigation-smoke` from a full checkout with local
release tags and root dependencies installed. The Schema Validation workflow
runs it on every PR and on pushes to `develop` and `main`. It uses local Git
objects with network transports disabled. Shallow clones and source archives
can lack the required history.

The check covers local Markdown links, documentation index entries and README
hubs. It checks plain heading links and ordered shell recipes in the README,
Adopter Guide and 1.0 entry and migration guides. It never runs pasted shell
commands. It validates manifest examples, the broken maintainer reference and
the minimal migration round trip. The package workflow repeats the team
exercise on the installed candidate. Dated reviews retain their original
versions. SECURITY, CONTRIBUTING and the matrix have targeted support checks.

### Refresh the checks after publication

1. Confirm the published tag and verify the downloads first. Add the dated
   changelog entry and update current source links and release sequence.
   Keep the source tag, authored dialect and package versions independent.
2. For a CLI publication, select its reviewed record in
   [documentation consistency](scripts/documentation/consistency.mjs)
   and update the installation guide, support rows and controls together.
   The package tag supplies the published engines and schema snapshot.
   The branch candidate uses `tooling/reference/build.mjs` and
   `scripts/build-npm/pins.json`.
3. When refreshing the first-run pin, replay the exercise on that revision
   and update both the README checkout and [timing record](tooling/quick-start/README.md).
   Review changed wording and recipes against their actual interfaces.
   Update the scoped expectations and [regression cases](scripts/test/documentation-consistency.mjs)
   with intentional changes. Preserve historical reports and the 0.1 example.
4. Repeat the command above. Review claims outside these patterns manually.
   The check cannot discover a new publication or verify remote URLs.

The [repository CLI prototype](docs/cli-prototype.md) is also maintenance and
evaluation tooling, not a reference CLI alpha. Its `discover` command reports
inventory only; its `validate` command adds JSON Schema checks for the selected
assembly. Neither replaces the repository-wide `npm run validate` and focused
checks or establishes full semantics, runtime readiness or product acceptance.
The separately reviewed architecture decision does not promote this historical
prototype to a reference CLI. Changes to either command
must keep its documented selection, diagnostic, non-mutation, and safety
boundaries synchronized with the smoke checks.

Changes to the prototype command set, module graph, filesystem effects, or
runtime-facing imports must also update and pass
`npm run cli-no-runtime-guardrails-smoke`. The guardrail keeps network,
subprocess, credential, provider, executable-extension, runtime-preflight,
workflow-execution, and background-work effects disabled for every prototype
command. It is regression evidence, not an operating-system sandbox.

Cataloged CLI behavior changes must also update
[`fixtures/cli/index.json`](fixtures/cli/index.json) and pass
`npm run cli-fixture-smoke`. Keep each case focused, use only public fictional
data, state the expected diagnostics and mutation boundary explicitly, and do
not treat fixture success as runtime or reference CLI conformance.

JSON output changes must also synchronize the
[output contract](docs/cli-diagnostics.md), its schema in `scripts/contracts/`,
the diagnostic catalog, versioning guidance, and focused diagnostic checks.

Schema validation does not perform cross-manifest or policy checks. Focused
commands exercise documented structural and namespace boundaries. The semantic
smoke command checks selected references in examples, but it is not full
semantic validation. See [Validation](docs/validation.md) for the boundary
between schema, semantic, and runtime validation.

The conformance claim command validates the maintained standalone claim schema
and templates. It does not certify external tools or verify their evidence.

The repository GitHub Actions workflows run the schema, focused model,
semantic-reference, and CLI prototype checks on pull requests and pushes to
`main` or `develop`. CLI checks have a dedicated workflow so their status is
visible independently without duplicating them in schema validation.

## License

By contributing, you agree that your contribution is provided under the
[MIT License](LICENSE). See the
[Licensing And Patent Rationale](docs/licensing-and-patent-rationale.md) for the
current decision, the Apache-2.0 tradeoff, and the events that require a future
review. A review does not change the terms of an existing contribution by
itself.
