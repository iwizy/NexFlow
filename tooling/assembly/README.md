# Why is this agent restricted?

Use the unreleased alpha.2 CLI built from this revision with Node 26.15.0.
The published alpha.1 CLI and v1.0.0 source reader lack this command.
From the root of a fresh clone, run `node tooling/quick-start/install.mjs`
once. See [installation prerequisites](../quick-start/README.md).
Reuse that sibling installation for both examples. On Windows run
`node ../nexflow-demo/node_modules/@nexflow/cli/dist/main.js` in place of
the executable below. Both examples intentionally return **1**.

## A denied capability

```sh
../nexflow-demo/node_modules/.bin/nexflow assembly --root tooling/assembly/team --agent docs-agent
```

Find `permission-denied write_docs` under BLOCKERS. The active
[docs_v1 definition](team/definitions.yaml) requests the capability and
`docs_write`. [PermissionSet[docs_write].effect](team/permissions.yaml)
is `deny` for this subject and capability. Review the permission with its
owner. Editing a prompt or adding a second allow cannot cancel the deny.

## A denied context source

```sh
../nexflow-demo/node_modules/.bin/nexflow assembly --root tooling/assembly/team --agent review-agent --format json
```

Find `context-denied` and `outside-allowlist` in `blockers`.
[ContextSet[manual].access](team/context.yaml) lists the participant in
`deniedActors` and excludes it from `allowedActors`. Both fields matter
even with a default of `read`. The `human_review` gate on `review_write`
concerns the capability. It cannot change context policy. No live decision
was queried. Redirect stdout to a file outside the input root for export.

## How to read assembly-preview.1

The [JSON schema](../reference/assembly.schema.json) ships with the CLI as
`contracts/assembly.schema.json`. This experimental output is separate from
the `inspect` inventory and its unchanged `0.5-preview.2` envelope.

1. Select the local project with the same explicit root and optional
   project or file arguments as `inspect`. Require one 1.0 dialect and
   the [scoped semantic checks](../reference/semantics.md) across the
   assembly, including references, replacement graphs, actor bridges,
   component eligibility and declared authority. An error elsewhere
   in that project can prevent selection. Use `validate --semantic` for
   input diagnostics.
2. Select by exact AgentSet ID. Require one active unscoped definition.
   Use the explicit ActorSet bridge when present. Legacy participant
   lookup rejects a colliding maintainer. AgentSet behavior hints never
   supply component values. No fallback by version or file order.
3. Read `identity` and `requested` from the project, identity, definition
   and retrieval sources. The definition owns the component references
   and requested autonomy. The project default supplies context only.
   `constraints` records component status and version, permission effects,
   context defaults and memory restrictions. References alone grant nothing.
4. Match subject and capability together. Require requested coverage per
   capability. Preserve other matching denies and approval requirements.
   Scoped rules and conditions block pending interpretation. Check context
   lists, missing access, retrieval exclusions, sources outside the request,
   differing access modes and memory consumers. Report writer restrictions
   separately from reads. No implicit hierarchy of access modes.
5. Collect definition review, project review, prompt safety review,
   capability defaults, direct gates and exact typed targets in scope.
   `approvals` describes requirements. A named agent or service cannot
   supply human approval. `unknowns` includes live gate decisions, unverified
   authority, runtime ceilings and provider choices. No task, workflow,
   credential, network, model invocation or runtime policy evaluation occurs.

Facts carry a rule, a string value and sorted source fields. Brackets select
a resource by ID or scope, or a retrieval entry by source ID. `[]` denotes
an empty request list. The runtime marker identifies unobserved inputs.
The serializer sorts by rule, value and serialized source list, uses fixed
section order and emits one trailing LF. JSON uses ASCII escapes. Input
failures retain diagnostic codes and safe locations where available.
Declared identifiers are public references. Keep secrets out of IDs.
Descriptive text, prompts, addresses, condition bodies, approval evidence
and filesystem paths are omitted. Only short dotted numeric component
and definition versions are displayed verbatim. Others show `[redacted]`.

| Status | Exit | Interpretation |
| --- | --- | --- |
| declared | 0 | No blocker in the supported static slice. Unknowns remain. |
| blocked | 1 | At least one restriction or unresolved condition prevents a clear result. |
| incomplete | 1 | Invalid inputs, missing identity, ambiguity or missing active definition. |
| usage | 2 | Supply one agent ID and valid input options. |
| unsupported | 3 | Unsupported dialect, semantic feature, unknown component or extension policy. |
| error | 4 | Setup or internal failure. |

All states keep `executionAuthorized: false` and `runtime: "not-run"`.
The view cannot replace its inputs, authenticate approval or establish
full [effective configuration](../../docs/effective-agent-configuration.md).
