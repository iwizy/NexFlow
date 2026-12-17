# NexFlow CLI and validation library · 0.5.0-alpha.2 candidate

This unsigned candidate reads **0.1** and **1.0** declarations on external
Node **26.15.0**. Use the reviewed isolated npm **11.20.0** toolchain.
The published [alpha.1](https://github.com/iwizy/NexFlow/releases/tag/v0.5.0-alpha.1)
still requires Node 26.13.1 and accepts only 0.1. No registry install or
publication is implied.

## Local installation

Use one exact candidate set. Compare the source revision and archive SHA-256
with the trusted CI record before unpacking. From the directory containing
the candidate files and a local copy of the example project:

```sh
npm install --prefix ./consumer --offline --ignore-scripts --no-audit --no-fund --update-notifier=false --cache ./empty-cache ./nexflow-cli-0.5.0-alpha.2.tgz
node ./consumer/node_modules/@nexflow/cli/verify-package.mjs
node ./consumer/node_modules/@nexflow/cli/dist/main.js validate --root ./minimal --format json
node ./consumer/node_modules/@nexflow/cli/dist/main.js inspect --root ./minimal
node ./consumer/node_modules/@nexflow/cli/dist/main.js graph --root ./minimal
```

Use the files in `specification/1.0/examples/minimal` or `examples/minimal-team`
at the recorded revision. Supply a real directory with project.yaml or project.yml,
an explicit relative `--project`, or repeated `--file` arguments.

| Operation | Scope |
| --- | --- |
| validate | Local discovery, assembly structure and fixed schemas |
| validate --semantic | 1.0 only, [static rules and diagnostics](semantics.md) |
| inspect | Same checks plus declared resources and selected references |
| assembly --agent ID | 1.0 only, static requests, constraints, approvals, unknowns and blockers for one agent |
| graph | Same checks plus a static projection with unresolved or ambiguous edges |
| --help, --version | Metadata only |

Use `nexflow assembly --root ./team --agent docs-agent [--format json]`
with a project containing an active definition. This experimental CLI
operation has its own `assembly-preview.1` contract in
`contracts/assembly.schema.json`. Exit 1 covers blocked and incomplete
views. Exit 0 means declared with no detected static blocker. All states
leave execution unauthorized. The other commands retain their output format.

Exit codes are 0 for success, 1 for invalid input (including mixed versions),
2 for usage, 3 for unsupported dialect, kind or hint, and 4 for setup/internal
failure. JSON format `0.5-preview.2` lists both supported versions and per-layer
checks. No operation evaluates complete semantics or authorizes execution.
An unresolved reference can appear in a successful projection. Commands
`init`, `discover` and `run` are deferred.
Use `validate --semantic` to check references on 1.0 assemblies.

## Library

Install the validation tarball separately with the same offline flags.
The public ESM entry keeps `validation-api-v1-preview`. Use `parseSource`
for YAML, then pass the complete set of parsed documents to the validator.
Reject every parse diagnostic before assembling documents.

```js
import { createValidator, parseSource } from "@nexflow/validation";
const documents = inputs.map(({ file, text }) => {
  const parsed = parseSource(file, text);
  if (!parsed.document) throw new Error(parsed.diagnostics[0].code);
  return parsed.document;
});
const result = createValidator().validateDocuments(documents);
```

`validateManifest` checks one value. `validateDocuments` and `inspectDocuments`
also check association. Use `createValidator().validateSemantics(documents)`
for the optional declaration pass. Each assembly has one dialect. For 1.0, include a
participant set and all hinted sources with their expected kinds. YAML aliases
are rejected for 1.0. The legacy `schemaSnapshot` points to 0.1 and
`schemaSnapshots` indexes both dialects. Bundle format 0.2 carries two
separate, closed local schema catalogs. No remote schema lookup is performed.

Keep the prior tarballs and their exact runtime together for rollback. Reinstall
both prior packages into their respective prefixes and recheck their digests.
Rollback restores 0.1-only tooling. It does not convert your manifests.
Signing, notarization, a production runtime and live integrations are outside
this candidate. Report issues through the repository security policy.
