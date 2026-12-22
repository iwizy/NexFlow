# Local 1.0 schema kit

NF-132 evaluates a ZIP-only candidate for Linux and macOS. Nothing is
published or signed. Use the exact checkout that produced the candidate
and a trusted copy of the verifier. The published v1.0.0 source snapshot
and preview packages are unchanged.

## Build and check

From a clean checkout with Python 3.9+, Node 26.15.0 and the locked root
dependencies installed as in [CONTRIBUTING](../../CONTRIBUTING.md), run

```sh
git rev-parse HEAD
python3 -B scripts/schema-bundle/check.py ../schema-review
```

Choose a new private output directory outside the checkout. The
[check](../../scripts/schema-bundle/check.py) builds twice in separate
scratch directories, compares every output byte, tests archive refusals
and runs a clean offline consumer. Only successful checks produce
`candidate/` and `evidence.json`. CI logs the evidence and keeps the
archive local to the job.

The candidate contains a stored ZIP, a byte-identical detached copy of
the embedded index, and `SHA256SUMS`. Keep the full Git SHA and the
`checksumsSha256` value from a trusted run independently of the files.
Evidence records tool versions, the lock digest, source, artifact digests
and validation results. No signature or trusted builder attestation is
provided.

| Identity | Candidate value |
| --- | --- |
| Authored version and dialect | `1.0`, JSON Schema draft 2020-12 |
| [Closed standalone index](../../scripts/schema-bundle/index-0.1.schema.json) | `bundleFormatVersion` = `0.1` |
| Evaluation version | `0.1.0-candidate.g<full Git SHA>`. Public version policy remains open. |
| Inputs | [18 original resources](../../specification/1.0/index.json) and the license from the candidate commit. The projection's historical source revision is separate. |

The [version policy](../versioning.md) remains pinned to the original
review. Its warning about unversioned IDs applies to legacy 0.1 schemas.
This candidate preserves the version-qualified 1.0 IDs under
`https://nexflow.dev/schemas/spec/1.0/` and keeps the single-version rule.

The builder enumerates tracked schemas and compares their hashes to the
projection inventory. The ZIP uses sorted POSIX paths, fixed regular-file
permissions, a fixed timestamp and no compression. Schema IDs and references
retain their original bytes. Artifact identity changes with the commit even
if schema content stays identical.

## Consume without a checkout

Provision a clean project with the reviewed [verifier](../../scripts/schema-bundle/archive.py),
[consumer](../../scripts/schema-bundle/consumer.mjs), index schema above,
[associations](../../scripts/schema-bundle/associations.json), the
[network guard](../../scripts/test/package-network-deny.mjs) as `deny.mjs`
and the two [sample files](../../specification/1.0/examples/minimal/).
The check stages only these inputs and the preinstalled dependencies from
the [lock](../../package-lock.json). Supply the candidate directory locally.
Replace the two placeholders below with the trusted values from the build.

```sh
python3 -IB archive.py verify candidate FULL_GIT_SHA TRUSTED_SUMS_SHA256 verified
node --import ./deny.mjs consumer.mjs verified/nexflow-schemas-0.1.0-candidate.gFULL_GIT_SHA
```

Verification requires a new destination under a trusted local parent. It
bounds inputs, checks the detached digests, exact member set, canonical ZIP
bytes, embedded index and resource identities before writing. Run both
steps. The consumer validates the index, registers every ID locally, walks
even unused references and compiles every resource synchronously. The
sample Project and AgentSet must pass. Wrong kinds and legacy versions
must fail. The guard blocks application network calls during the example.
No operating-system sandbox or arbitrary hostile filesystem is assumed.

## Mapping for NF-141

Use `associations.json` as explicit project-relative file-to-kind choices.
For `project.yaml` find the unique `Project` row and load its `path`
relative to the verified root. Do the same for `agents.yaml` and `AgentSet`.
Register all 18 local resources by `id` first, including `common.schema.json`.
This lets relative references resolve under `https://nexflow.dev/schemas/spec/1.0/`
without HTTP. Reject unresolved IDs. Never select a schema by basename
alone or fallback to a remote catalog. The example exercises structural
validation only. Editor integration and semantic diagnostics remain separate.
