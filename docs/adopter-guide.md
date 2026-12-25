# Adopter Guide

Use NexFlow to describe a team, review the declarations together and record
exactly which checks passed. Choose your input and tool separately. A release
number alone cannot tell you which manifest dialect a command reads.

## First project with a human and an agent

Follow the [five-minute exercise](../README.md#five-minute-quick-start)
in a fresh directory. It builds and installs the **unreleased** 0.5.0-alpha.2
candidate locally. In `nexflow-demo/team`, read the three files together.

- [project.yaml](../tooling/quick-start/team/project.yaml) lists a maintainer
  and selects two local manifests.
- [actors.yaml](../tooling/quick-start/team/actors.yaml) declares the human
  `reviewer` and connects the agent to its identity through `agentRef`.
- [agents.yaml](../tooling/quick-start/team/agents.yaml) describes `docs-agent`.
  This declaration grants no permission to act.

From `nexflow-demo`, try both checks while the maintainer ID is misspelled.

```sh
./node_modules/.bin/nexflow validate --root team
./node_modules/.bin/nexflow validate --semantic --root team
```

The first accepts three documents (exit 0). The second reports
`NF-REFERENCE-MISSING` at `/project/maintainers/0/id` (exit 1).
Restore the declared human ID and repeat the second check (exit 0).
For your own pilot, copy the repaired directory, keep the three project IDs
aligned and pass the copy to `--root`. Record the checkout SHA, dialect and
[semantic scope](../tooling/reference/semantics.md). Review actual human
responsibilities separately. See [setup and troubleshooting](../tooling/quick-start/README.md).

For pull requests, copy the [read-only consumer check](../tooling/consumer-ci/README.md).
It requires an explicit scoped semantic pass and reports a broken reference
separately from a schema error.

## Released source

For a reproducible **v1.0.0 source** check, use a separate empty directory,
Git, Node 26.15.0, system tar and access to the locked dependencies.
This route checks the minimal Project + AgentSet example.

```sh
git clone --branch v1.0.0 --single-branch https://github.com/iwizy/NexFlow.git
cd NexFlow
git rev-parse HEAD
node scripts/build-npm/provision.mjs --out ../tools
node ../tools/npm/bin/npm-cli.js ci --ignore-scripts --no-audit --no-fund --update-notifier=false
node scripts/specification/cli.mjs validate --root specification/1.0/examples/minimal --project project.yaml
```

Expect `de282a366d037c64badb802b2b1d23564cae5477`, then JSON with
`status: schema-valid`, `semantic: not-evaluated` and `runtime: not-run`.
The [source reader and migration guide](1.0/schema-reader-migration.md)
defines the supported migration and rollback profile. Adding ActorSet to
the quick start does not expand that profile. For a source checkout of
the current branch, see [migrating Minimal Team](1.0/actor-migration.md).

## Published packages and legacy examples

The [published CLI and library](reference-cli-installation.md) require Node
26.13.1 and accept **0.1 only**. They lack the candidate's semantic flag.
The rest of this guide describes an optional **0.1 repository prototype**
pilot, including its own experimental initializer. Stay on one dialect and
check the [compatibility matrix](compatibility-matrix.md) before extending it.

## Choose A Starting Point

Start with the smallest example that answers your immediate question.

| Goal | Starting point | First deliverable |
| --- | --- | --- |
| Describe who participates and who reviews changes | [Minimal Team](../examples/minimal-team/) | Project, authoritative ActorSet, and compact AgentSet. |
| Describe one human working with a coding assistant | [Solo Developer](../examples/solo-developer/) | Reviewed identity, policy, tasks, context, handoff, and event declarations. |
| Compare a broader team composition | [Examples Guide](../examples/README.md) and [Example Matrix](../examples/MATRIX.md) | A selected subset of a complete reference example, with dependencies reviewed. |
| Implement an independent validator or integration | [Schema Guide](../schemas/README.md), [Conformance](conformance.md), and [Extension Profiles](../extensions/README.md) | An explicit scope, pinned contracts, positive and negative evidence, and known gaps. |

The complete examples are learning material. Their six legacy project sets
contain draft agent definitions; copying them does not create a selected active
configuration. The [Core Profile](core-profile.md) defines the minimum slots,
optional modules, and dependency closure rules.

## 1. Define A Small Pilot

Choose one project and name the human who owns its review. Record:

- the adoption goal and the first deliverable
- the participants and their responsibilities
- the modules you intend to describe
- the specification, schema, and tool revisions you will use
- the validation and manual review needed before accepting the pilot

Keep this first scope small enough to review as one change. An identity-only
pilot can be useful before adding tasks, policy, models, or integrations.

## 2. Prepare A Reproducible Tool Checkout

Use the [released source checkout](#released-source) and its installed
dependencies above. Record the full commit. The following prototype commands
use the legacy schemas from that same checkout.

## 3. Learn The Three-Manifest Baseline

Run from the tooling checkout root:

```sh
node scripts/cli-prototype.mjs validate --root examples/minimal-team
node scripts/cli-prototype.mjs inspect --root examples/minimal-team
node scripts/cli-prototype.mjs graph --root examples/minimal-team
```

The validator should report three selected manifests. Read them in this order:

1. `project.yaml` names the Project, human maintainer, and manifest source hints.
2. `actors.yaml` defines the authoritative participant inventory.
3. `agents.yaml` defines stable AI identity; the actor's explicit `agentRef`
   connects to that identity.

Inspection reports declarations and selected references. The static graph
reports selected relationships and their resolution labels. Neither computes
a complete effective configuration. The
[Examples Validation Walkthrough](examples-validation-walkthrough.md) explains
their output and an intentional validation failure in more detail.

To diagnose a restriction in a 1.0 project with an active definition,
follow the [two candidate CLI examples](../tooling/assembly/README.md).
The minimal project has no active definition.

## 4. Create Your Own Starter

Keep your project separate from the tooling checkout. The example below uses a
new sibling directory named `my-team`; choose another destination if it already
exists. Continue running commands from the tooling checkout root:

```sh
mkdir ../my-team
node scripts/cli-prototype.mjs init --root ../my-team --id my-team --name "My Team"
node scripts/cli-prototype.mjs validate --root ../my-team
node scripts/cli-prototype.mjs inspect --root ../my-team
node scripts/cli-prototype.mjs graph --root ../my-team
```

The [initializer](cli-init.md) writes exactly `project.yaml`, `actors.yaml`,
and `agents.yaml`. Its `minimal-team@0.1-draft` template uses manifest
`specVersion: "0.1"`, `suggest_only` default autonomy, and mandatory review.
Initialization reports file creation; run validation separately afterwards.

If a target file already differs from the template, `init` refuses every
preflight-conflicting write. It has no overwrite or merge mode. Once you edit
the starter, validate that project directly instead of rerunning `init` as an
updater.

Review and edit the generated files:

- set the project description and participant responsibilities to your actual
  pilot
- preserve one consistent `project.id` and `metadata.project` across all files
- choose stable participant IDs and update every reference when an ID changes
- keep the actor-to-agent `agentRef` explicit, even when both IDs match
- keep human review and autonomy choices visible
- use project-local role labels where personal information is unnecessary

The starter leaves model, provider, permission, context, memory, task, event,
and extension declarations absent. Add each deliberately when the pilot needs
it; omission contributes no authority.

## 5. Add One Module At A Time

Use the [Manifest Reference](manifest-reference.md) for field meaning and the
matching schema for structural shape. Review dependency closure before adding
each module.

| Need | Add and review | Key relationship |
| --- | --- | --- |
| Describe possible actions and their policy | CapabilitySet, PermissionSet, and relevant approval gates | Capability identity, permission effect, and human approval are separate decisions. |
| Describe planned work | TaskSet, then Workflow or HandoffSet as needed | Owners, tasks, dependencies, artifacts, gates, and workflow scope must refer to the intended declarations. |
| Describe information and retention | ContextSet and MemorySet as needed | Access, classification, retention, visibility, and reuse remain explicit. |
| Describe versioned AI behavior | AgentDefinitionSet and every referenced component | Identity stays in AgentSet; requested behavior belongs to the selected definition and its resources. |
| Describe providers or integrations | ProviderSet or ExtensionSet with the owning profile | Provider support signals and extension declarations do not grant permission or prove live availability. |
| Describe review evidence | EventSet and audit expectations | Event declarations describe evidence requirements; the repository emits no runtime events. |

Update `Project.manifests` to list each adopted document so the prototype can
discover it. The current directory mode selects exactly one root
`project.yaml` or `project.yml` and follows supported source hints; it does not
scan all YAML files. Every selected source must remain within the explicit
root and belong to the same project and supported specification version. See
[Manifest Discovery](manifest-discovery.md) for the complete boundary.

Optionality ends when a resource is referenced. For example, a task's capability
reference needs the matching CapabilitySet declaration. Dependencies are
transitive: a definition that references a model profile may also require the
ProviderSet referenced by that profile. Empty placeholder files do not close
missing references.

When adding agent behavior, begin with a reviewed draft definition. Complete
the active-definition requirements before selecting exactly one unscoped
active definition for an agent. Do not choose by file order or version number.
See [Effective Agent Configuration](effective-agent-configuration.md) and the
[Agent Identity Migration](agent-identity-migration.md).

## 6. Validate The Project You Actually Changed

After every change, run from the tooling checkout root:

```sh
node scripts/cli-prototype.mjs validate --root ../my-team
node scripts/cli-prototype.mjs inspect --root ../my-team
node scripts/cli-prototype.mjs graph --root ../my-team
```

Stop and review any nonzero exit status. A successful `validate` checks bounded
discovery and JSON Schema structure for selected input. Core Profile checks,
complete semantic validation, authorization, and runtime readiness are not
performed by that command.

`npm run validate` checks the schemas and maintained examples in the tooling
repository. `npm run semantic-smoke` checks selected invariants in maintained
examples. Neither command discovers or evaluates your sibling project. Use the
prototype's explicit `--root` for its supported checks on your project, then
review dependency closure, policy, and uncovered references manually against
the [Semantic Reference Inventory](semantic-reference-inventory.md).

For machine consumers, JSON output is available:

```sh
node scripts/cli-prototype.mjs validate --root ../my-team --format json
```

Pin the checkout and experimental `formatVersion` together. Check `success`,
`exitCode`, `checks`, and `diagnostics`; `executionAuthorized` remains `false`.
See [CLI Machine-Readable Diagnostics](cli-diagnostics.md) for the current
contract, stream rules, truncation, and redaction boundaries.

## Common Stops

| Symptom | Next action |
| --- | --- |
| No Project entry or both `project.yaml` and `project.yml` exist | Select one intended entry or use the documented explicit Project mode; do not rely on filename preference. |
| A newly added YAML file is absent from inspection | Check its Project source hint. The prototype does not scan for unlisted documents. |
| A source escapes the root, is symlinked, or has another project ID | Correct the local source boundary and project association before continuing. |
| `NF-SCHEMA` reports a required field or invalid value | Use the diagnostic's kind and pointer to review the matching schema and manifest reference. |
| An ID resolves to zero or multiple possible targets | Review the intended kind and scope; never pick the first matching name. |
| `init` reports a conflict after starter customization | Keep your edited project and validate it; the initializer is not a migration tool. |
| The version or module is unsupported | Consult the compatibility matrix and migration guide; changing a version string alone is not migration. |

## Accept And Maintain The Pilot

Before adopting the manifest set as a team reference, have its human owner
review identity, responsibilities, dependencies, policy, and evidence gaps.
Keep a short adoption record alongside your project documentation:

- project revision and owner
- adoption goal and included modules
- NexFlow tool/schema commit and manifest `specVersion`
- commands run, results, and manual reviews completed
- known unsupported or unvalidated behavior
- next review date or change that triggers review

Preserve the prior project revision for authoring rollback. On future changes,
use the [Migration Guide](migration-guide.md) and
[Versioning](versioning.md) to assess affected domains and compatibility.

An evidence-backed statement can say that the selected manifests passed the
prototype's structural checks at a named commit. Broader claims require their
own scoped evidence. Use [Conformance Claims](conformance-claims.md) only when
you can substantiate the stated levels, profiles, and limitations; NexFlow does
not provide certification or endorse an external implementation.

For a documentation inconsistency, reproducible tooling problem, or proposed
specification change, follow [Contributing](../CONTRIBUTING.md). Send
vulnerabilities through the private reporting path in
[Security Policy](../SECURITY.md).
