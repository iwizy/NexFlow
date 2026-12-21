# 1.0 Schemas, Reader And Authoring Migration

NF-125 implements the schema/authoring prerequisites of
[accepted RFC-0027](../../rfcs/RFC-0027-stable-core-contracts.md). Its S1-S6
contract is normative. [NF-126](conformance-review.md) has qualified the separate
static interfaces; [NF-127](../../release/1.0/review.md) records readiness for the
[published 1.0 source release](https://github.com/iwizy/NexFlow/releases/tag/v1.0.0).
The [dual-format tooling candidate](../../tooling/reference/README.md) is separate.

## Versioned Schemas

[The local index](../../specification/1.0/index.json) contains 18 SHA-256-bound
JSON Schema draft 2020-12 files for all 17 declaration kinds. Immutable IDs use
`https://nexflow.dev/schemas/spec/1.0/<filename>`. All references close locally
inside this namespace; these identifiers are not a claim that an HTTP endpoint
or public bundle has been published.

The only schema-value changes from the exact 0.1 input at
`828813f06275e8c618bcadad11124637010e82b5` are each root `$id` and the common
authored-version enum. Required fields, conditions, cardinality, closed objects,
all ten deprecated forms and singular/plural workflow hints are retained.
Descriptions inherited from the old schemas are historical annotations, not
an exception to the accepted 1.0 semantics. The original `schemas/` directory,
legacy guides, preview packages, examples, locks and frozen corpus are unchanged.

## Source Reader And Commands

Install the existing pinned root development dependencies with scripts disabled.
Use the [library entry](../../scripts/specification/reader.mjs) `createReader()`
and `readSources([{source, text}], {assembly: true})`, or run from the source tree:

```sh
node scripts/specification/cli.mjs validate --root specification/1.0/examples/minimal --project project.yaml
node scripts/specification/cli.mjs inspect --root specification/1.0/examples/minimal --project project.yaml
node scripts/specification-smoke.mjs
```

Dispatch uses the authored `(specVersion, kind)` pair, never a filename or
manifest `$schema` URL. The two fixed local registries accept 0.1 and 1.0;
unsupported versions/kinds and mixed assemblies fail explicitly. Assembly reads
check project association, participant presence, singleton/workflow identities
and declared source hints. Unknown open-object data is retained as inert data;
closed schema objects remain closed. Parsing rejects duplicate keys, aliases,
multiple documents, unsafe inputs and exceeded budgets.

This is **NF-SCHEMA plus bounded assembly structure**, not full NF-SEMANTIC.
Results say `schema-valid`, `semantic: not-evaluated`, `runtime: not-run` and
`executionAuthorized: false`. Inspection emits only source/version/kind, not raw
manifest content. Library `documents` contain authored values and must not be
printed as redacted diagnostics. An included but unsupported semantic dependency
still blocks a complete-core claim even when its shape validates.

The library reads only its fixed schema assets. The workspace adapter reads an
explicit root, one Project and its bounded hints: at most 128 documents, 1 MiB
per file, 4 MiB total, depth 80 and 10,000 parsed nodes per document. It rejects
root escapes, symlinks and non-regular files. It is not an OS sandbox or a
guarantee against adversarial parent-directory races. There is no credential,
provider, network, executable-extension or process-launch path.

These are source-maintenance interfaces. Published 0.5.0-alpha.1 library/CLI
archives remain exactly as released and reject 1.0; this work neither replaces
them nor claims stable package/diagnostic/CLI ABI or installable native artifacts.

## Qualified Migration And Exact Rollback

The separate [actor migration command](actor-migration.md) in this checkout
also handles Minimal Team. The commands below retain their published scope.

The original route is **minimal-inert-identity**: one Project
and one AgentSet, only project/agent descriptive identity fields, exact unique
agent IDs and matching project/source associations. There are no policy,
credential, permission, review, activation, task or extension declarations to
translate. All other profiles return `unsupported`, including legacy
operational fields and opaque/ambiguous intent. No input is deleted or rewritten
on rejection. This is a working narrow route, not a generic schema-validity
shortcut for the full selected semantics.

[The migration library](../../scripts/specification/migration.mjs) checks the
source profile, parses the target, revalidates the target/profile, and retains
exact original and target UTF-8 bytes plus digests. Both tuples bind the schema
index, original 0.1 schema revision, schema hashes, root lock and reader,
migration, workspace, CLI and underlying compiler/discovery code digests.
Rollback rebuilds the exact pair with the exact tool before returning originals;
changed sources, targets, scope, tool/schema tuples or locks are rejected.

```sh
node scripts/specification/cli.mjs migrate --root old-project --project project.yaml --output migration.json
node scripts/specification/cli.mjs rollback --record migration.json --output restored-project
```

Forward preparation writes one new record, never the source project. Rollback
writes only a fresh destination and never overwrites an existing project.
Library calls return data without filesystem writes. Keep migration records
private: they contain original and target authored data. Command stdout contains
only a safe status/digest; records are created with owner-only permissions where
the OS supports them. Do not apply a prepared record as execution authority.

Restoration covers original source bytes and their exact validation tuple for
bounded inspection. It does not restore revoked grants, resume work, undo remote
effects, roll back an installer/runtime state or reverse disclosure/deletion.
Those claims remain unsupported/not-tested. General migration needs explicit
profile qualification; unknown prompt targets, credential intent or authority
must be re-authored and reviewed rather than guessed.

## Evidence And Completion Boundary

[The source check](../../scripts/specification-smoke.mjs) verifies local-ref
closure and exact projection of all 18 schemas, all 109 maintained examples
against both dialects, 15 retained negative/compatibility cases, positive forward
and byte-exact rollback, unsupported routes, tuple tampering, malformed YAML,
mixed versions, root escapes, symlinks, no-overwrite and old-reader rejection.
Validate/inspect run with existing runtime/network/process/write denials.
[The native source workflow](../../.github/workflows/stable-core.yml) repeats the
same checks on Linux AMD64, macOS ARM64 and Windows AMD64, asserts OS/architecture
and uploads exact-head JSON reports. These are source-authoring checks, not
installed-package lifecycle or independent implementation results.

NF-125's normative/schema/reader/bounded-migration deliverables are implemented,
qualified and integrated. NF-126 qualifies actual supported static semantics,
independent implementations and safety negatives; NF-127 reviews the exact
source release candidate and remaining publication actions. Existing 67 Checked /
6 Partial / 13 Gap rows, five raw diagnostic/layer differences and 306
outside-common cases remain as recorded. Neither later task nor release is
started by completion of NF-125.
