# Reference Package Candidate

**NF-128** builds the [0.5.0-alpha.2 candidate](../tooling/reference/README.md)
for 0.1 and 1.0. NF-129 adds an [optional semantic pass](../tooling/reference/semantics.md)
for 1.0. NF-130 adds [assembly --agent](../tooling/assembly/README.md)
with a separate CLI output schema. Use the matching installer, API and
JSON contracts together. The
published alpha.1 package remains 0.1-only. The original implementation
under `packages/cli` and `packages/validation` remains the reproducible
preview subject for historical comparisons. The candidate compiles its own
entry points with the shared discovery, diagnostics, schema engine,
inspection, argument, filesystem and graph modules. It uses the same
locked dependencies. No application patching or runtime schema fetch is needed.

NF-107 supplies a reproducible **installable candidate build** for the bounded
[0.5 CLI contract](0.5-cli-contract.md). It packages the NF-105 library and NF-106
commands without changing manifest meaning, diagnostics, versions or runtime
authority. Registry publication, a public release and full native lifecycle are
separate decisions. The broader RFC-0011 remains Draft. The selected
[0.5.0-alpha.1 archives](https://github.com/iwizy/NexFlow/releases/tag/v0.5.0-alpha.1)
are now published; use the [installation guide](reference-cli-installation.md)
for those exact bytes. A new candidate build is not that published artifact.

## Build From An Exact Revision

Use external Node **26.15.0**, the [isolated npm 11.20.0 security overlay](build-npm-toolchain.md)
with tar **8.0.2**, and TypeScript **6.0.3**. The SDK's unmodified bundled
npm is not the selected current build tool. Provision a private tool directory
and the unchanged locks with scripts disabled:

```sh
node scripts/build-npm/provision.mjs --out /absolute/private-tools
export npm_execpath=/absolute/private-tools/npm/bin/npm-cli.js
node "$npm_execpath" ci --ignore-scripts --no-audit --no-fund
node "$npm_execpath" ci --prefix packages/validation --ignore-scripts --no-audit --no-fund
node scripts/reference-packages.mjs --out /absolute/new-output-directory
```

The builder requires a clean exact Git commit, the original schema snapshot and
the complete existing production graph. Output must be a new directory outside
the checkout; an existing candidate is never overwritten. Source dependency
provisioning may need network or a separately provisioned cache. Package
assembly uses only those installed locked inputs and offline npm packing;
install/build scripts are disabled. NF-107's original candidate is retained;
[NF-108](reference-package-security.md) repairs the current library implementation
and its production lock, then requalifies the newly built bytes.

Each candidate set contains:

```text
nexflow-cli-0.5.0-alpha.2.tgz
nexflow-validation-0.5.0-alpha.2.tgz
nexflow-cli-0.5.0-alpha.2.schemas.json
nexflow-validation-0.5.0-alpha.2.schemas.json
PROVENANCE.json
SHA256SUMS
```

CLI and validation packages are private `0.5.0-alpha.2`. The CLI declares and
bundles its exact matching library; the library bundles all seven locked
production dependencies. A separate CLI lock is not resolved from a registry:
its only dependency is the actual bundled library, and that closure comes from
the selected validation lock. Provenance records the actual graph and lock
hashes. Compiler/types are build inputs, not installed runtime dependencies.

The distribution stage keeps compiled code/declarations, package metadata,
required dependency code, embedded schemas, consumer verification and legal
materials. Tests, benchmarks, dependency source trees, evaluation outputs,
credentials, checkout paths and native binaries are excluded. Dependency
metadata and license texts remain original. Node-specific dependency exports
are included; unneeded browser entry points are not a supported package surface.
No dependency or package install script is enabled.

## Verify And Install The Actual Bytes

Select one exact source revision and trusted candidate set. Verify its
`SHA256SUMS` before npm extracts anything, then use a new consumer/cache:

```sh
shasum -a 256 -c SHA256SUMS
npm install --prefix ./consumer --offline --ignore-scripts --no-audit --no-fund --update-notifier=false --cache ./empty-cache ./nexflow-cli-0.5.0-alpha.2.tgz
node ./consumer/node_modules/@nexflow/cli/verify-package.mjs
./consumer/node_modules/.bin/nexflow --help
./consumer/node_modules/.bin/nexflow --version
./consumer/node_modules/.bin/nexflow validate --root ./your-project --format json
./consumer/node_modules/.bin/nexflow inspect --root ./your-project --format json
./consumer/node_modules/.bin/nexflow graph --root ./your-project --format json
```

Install the separate validation tarball in another empty consumer for its pure
public API, then run that package's `verify-package.mjs`. Local installation is
qualified separately from later native target lifecycle. Do not install both
archives into the same consumer to infer the CLI's dependency closure.

Each archive includes `LICENSE`, `NOTICE`, original dependency licenses,
`build-info.json`, an exact `package-inventory.json`, and a standalone consumer
verifier. The inventory lists paths, bytes, SHA-256 and executable status for all
regular files except itself; the trusted outer archive digest covers that file.
Consumer verification rejects missing, modified or unexpected files and links,
checks installed package/schema composition, compiles local schema refs and
initializes the public validation API without network or writes. It does not
authenticate an untrusted inventory or publisher. Checksum/Git identity is not
an independent publisher signature.

Archives contain no links. On the checked Unix installations, npm creates one
declared YAML bin symlink inside the bundled closure. Verification permits only
that exact link and its inventoried target; arbitrary links still reject.
`--update-notifier=false` is required separately: npm's own update lookup may
otherwise attempt a request despite `--offline`. The install verifier rejects
any observed application-level network attempt, including that lookup.

## Embedded Schema Contract

The closed [index schema](../tooling/reference/schema-bundle.schema.json)
requires two ordered catalogs under `bundles`. Each dialect ships 17 manifest
kinds plus common definitions under `schemas/<version>/`. The library also
embeds both immutable schema sets for pure validation. The verifier checks
the catalog digests, IDs, kind uniqueness, local reference closure and
agreement with the library snapshots. Detached indexes match the embedded
indexes byte for byte. `PROVENANCE.json` records the build revision, legacy
snapshot revision, 1.0 index digest, dependency graph and artifact digests.

For this preview, index `artifactVersion` follows the containing package version
explicitly; `specVersion` and `bundleFormatVersion` retain independent meanings.
This is **not** an independent schema artifact publication, hosted schema URL,
new manifest-bundle support or conformance claim. The separately published
schema product remains Planned.

## Evidence And Real Predecessors

```sh
node scripts/reference-packages-smoke.mjs --out /absolute/new-candidate-directory --report /absolute/qualification.json
```

The verifier makes two clean builds and compares actual archive/provenance
bytes. It validates checksums and detached indexes, preflights bounded regular
archive entries, performs separate clean installs from empty caches with
offline npm and application-level network denial, then exercises the installed
bin/public library outside the checkout. Maintained projects, historical CLI
failures, JSON contracts, safe reads/effects and corruption rejection remain
checked. This is not an OS sandbox. Local macOS and Linux CI do not establish
Ubuntu/macOS/Windows native install/upgrade/rollback acceptance.

[Candidate CI](../.github/workflows/reference-packages.yml) checks out the exact
PR head and uploads both actual tarballs, detached indexes, provenance,
checksums and qualification record in one revision-named artifact for 90 days.
Archive digests are reproducible across builds of the same revision; a different
source revision changes provenance and therefore candidate identity.

[Native lifecycle CI](reference-native-lifecycle.md) installs the original
published preview on its own Node version, upgrades both packages, tests
rollback and reinstalls the exact candidate. Compare both tarball digests
across the package, security and native reports before accepting a candidate.
No publisher signatures, notarization or public delivery are included.
