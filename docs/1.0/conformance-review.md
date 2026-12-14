# Stable Core Qualification — NF-126

**Current integration, 8 December:** repeat review closed P2 with no new findings.
[#178](https://github.com/iwizy/NexFlow/pull/178) was merged first, then
[#177](https://github.com/iwizy/NexFlow/pull/177). Develop
`0f19ae74041f1afaa6afc08f4196169cc1c1205e` has the exact reviewed a4feeb6 tree;
all 15 post-merge checks passed. [NF-127](../../release/1.0/review.md) is the
separately instructed release review. The dated text below records the earlier
state and exact evidence, not current merge/review blockers.

## Historical Repair And Qualification — 7 December

**7 December follow-up: the shared-authority DAG repair passed canonical
semantic qualification; repeat review remains pending.** The previous scoped
qualification did not cover this valid shared-branch input. Its evidence is retained.

Both interpreters now cache completed actor results for one validation. The
JavaScript DFS keeps a separate active set for cycle refusal; native Python
uses iterative postorder completion. Shared subgraphs are evaluated once rather
than once per path. Every branch still has to resolve to a human, and a service
or a cycle cannot acquire authority through a cached positive branch. No cache
or authority result survives a validation call. No normative meaning or public
result format changed.

Three new controls use a 24-level shared DAG (55 actors): all-human leaves,
a late service branch and a cycle. Real JS/Python child processes completed
within the external **5-second regression budget** on Node **26.13.1** / Python
**3.12.15**. The all-human input is schema-valid and semantic-valid (151 resources,
508 references). The service input is invalid with `NF-AUTHORITY-NOT-HUMAN`;
the cyclic input additionally reports `NF-GRAPH-CYCLE` (151 resources, 510
references in each negative). No fast schema rejection substitutes for this
check. The budget is a regression guard, not an SLA or a comparative benchmark.

[Canonical run 47838101450](https://github.com/iwizy/NexFlow/actions/runs/47838101450)
on `d6b2a0a56c55a1847e0d9c39f2b68c5a2d879fb0` passed **257 semantic operations**:
11 original witnesses and 246 controls. All previous **254 observations remain
exactly equal**, including historical differences and unsupported results.
The original corpus, schemas, locks, runtime limitations and PR #178 remain
unchanged. [Raw qualification](../../conformance/stable-core/evidence/authority-dag/requalified-report.json),
[raw semantics](../../conformance/stable-core/evidence/authority-dag/semantic-report.json)
and [download receipts](../../conformance/stable-core/evidence/authority-dag/receipts.json)
are separate from the 6 December evidence. Downloaded ZIP SHA-256:
`c1ae703854782e0ddaa43b8ad7612735421d54d4a01eacc49f4c54332b486f7c`.
Subsequent report/documentation heads must replay these raw observations; current
exact-head checks are linked from [PR #177](https://github.com/iwizy/NexFlow/pull/177/checks).

The next action is repeat review of the repaired head. Neither merge, NF-127 nor
tag/release is authorized by this repair. The 6 December qualification and the
P2 review baseline remain historical evidence, not silently replaced acceptance.

## Retained Qualification Of 6 December

**Outcome: qualified-with-notes for the included source/static declaration scope.**
NF-126's two technical blockers are closed on producer
`036b74d8643413876f30637c79d5d561efec8e54`: all **19 checks passed**.
[PR #177](https://github.com/iwizy/NexFlow/pull/177) remains open in develop;
merging it, starting NF-127 and publishing 1.0 require separate instructions.
This qualification does not adopt a production runtime or extend support claims.

## Actual Subjects And Inputs

| Participating interface | Qualified operation | Remaining boundary |
| --- | --- | --- |
| Source reader, AJV/yaml | Fixed 0.1/1.0 schemas, bounded assembly and source commands | The existing reader/CLI remains schema-only; it does not silently acquire a semantic or runtime claim |
| Existing native Python SchemaEngine, jsonschema/referencing | The same fixed schema resources through its library entry | Existing Python CLI still supports 0.1 only |
| [JavaScript static interpreter](../../specification/semantics/javascript.mjs), `validateSources` | Bounded source reader followed by exact field resolution, graph and declared authority checks | Source/library experiment; no authenticated approval, dynamic provider eligibility or effects |
| [Native Python static interpreter](../../specification/semantics/python_validator.py), `validate_documents` | Native schema validation and independently implemented reference/authority algorithms and Kahn graph checks on JSON document values | JSON-value library/probe, not a YAML discovery interface or a published 1.0 CLI |
| Preview CLI, native Python CLI and internal fixture host | Actual dialect and preflight compatibility probes | Preview packages remain 0.5.0-alpha.1 / 0.1; fixture host shares the preview validator and is not an independent 1.0 runtime |

The executable semantic backends are separate: JavaScript lookup/DFS and Python
lookup/Kahn/representation traversal. They share the inert
[field-contract table](../../specification/semantics/fields.json), schema resources
and case inputs. This is implementation independence inside one project, not an
external adopter, independent human audit, certification or architectural winner.

The original [309-case corpus](../../conformance/stable-core/corpus.json) stays
unchanged: 290 schema cases, 11 semantic witnesses, four parser boundaries, two
CLI dialect probes, one minimal migration observation and one fixture-host probe.
The prior full 447-case corpus also stays exact, with 136 matches, five raw
comparison differences and 306 cases outside common support. Unlike scopes are
not pooled into a conformance percentage.

## Semantic Qualification

All **86 accepted reference inventory rows** map explicitly to **96 field paths**.
This includes the former context deny, audit-event, replacement, artifact and
workflow gaps. Eighty-eight expanded paths represent the 86 rows (two rows each
cover two endpoints); the remaining paths cover retained scalar compatibility,
memory source scopes and retrieval source/index references. Legacy namespaced
extension attachments remain inert metadata, not resource IDs or effective grants.

The **11 original witnesses** now produce the intended specific semantic
failure in **both actual interpreters**: missing owners, approvers, gates,
subjects, artifacts and event types; task/step cycles; duplicate artifacts; and
self replacement. Schema validity, version rejection and unrelated unsupported
prompt targets cannot satisfy these assertions. Original coupled inputs and
prompt intent are preserved rather than rewritten into isolated passing cases.

An additional **243 synthetic controls** qualify positive and negative field
resolution, all eleven gate target kinds, namespace collisions, ActorSet
precedence, explicit bridges, human representation, local workflow scope,
all handoff endpoints, dependency direction, replacement ownership and active
selection/component eligibility. These are newly authored controls, not migrations
of the original examples or evidence of external adoption.

Both interpreters repeat their observations, preserve the input, and return the
same results with reversed source order. Redaction controls do not expose
manifest values. All 254 semantic operations reach schema-valid inputs; **zero
schema refusals substitute for semantic checks**. Exact raw diagnostics, graphs
and selection results are retained in the
[semantic report](../../conformance/stable-core/evidence/semantic-report.json).

Nonempty prompt `appliesTo` remains unsupported for the affected complete
semantic claim. Legacy scalar gate bindings remain non-binding/unsupported;
scoped active selection is not inferred. Required component-review evidence
without an adopted approval-status grammar remains unsupported: an arbitrary
additional `review.state: approved` cannot authenticate or satisfy it. Draft-only
definitions remain reviewable; requesting effective selection with none or
multiple active definitions fails closed. Declaration eligibility never grants
runtime authority or proves current provider eligibility.

## Canonical Evidence And Compatibility

[Qualification CI 47639371109](https://github.com/iwizy/NexFlow/actions/runs/47639371109)
ran Node **26.13.1**, Python **3.12.15** and the complete unchanged hashed Python
lock. The actual downloaded ZIP SHA-256 is
`cc852a522e2d2c139460a950c39caa32b96dcb98a2312a776de2d07b3ffc1935`.
[Raw report](../../conformance/stable-core/evidence/requalified-report.json) and
[receipts](../../conformance/stable-core/evidence/requalification-receipts.json)
bind the producer, exact source/harness/input bytes and downloaded files.
Subsequent report/documentation heads must replay every raw semantic observation,
not just totals. Mandatory schema failures/missing observations cannot pass.

- Both schema subjects satisfy the oracle on **290/290 cases** with no validity
  differences. The existing **50 diagnostic-shape differences** and **two parser
  differences** (aliases, empty document) remain real. Preview diagnostic fields,
  native error multiplicity and missing metadata are not a shared stable ABI.
- All three validate/inspect interfaces pass 0.1; only the source CLI accepts
  1.0. Preview and native Python CLIs retain exit 3 for 1.0. The semantic libraries
  are separate interfaces, not an unannounced change to those CLI claims.
- Minimal Project + AgentSet migration and exact byte rollback pass. General
  policy/authority migration stays unsupported. The repaired build pins change
  the explicit migration tuple; the original tuple/record remains historical.
- [Native authoring CI 47639371017](https://github.com/iwizy/NexFlow/actions/runs/47639371017)
  reran **157 checks on each of Linux AMD64, macOS ARM64 and Windows AMD64** with
  the new tool tuple. Downloaded reports bind the same producer and migration
  record `4439fbf33f8dadfe79a24df33ccb4e099d5c9a3c94402faeeb67d04d18d8e750`.
- The actual 0.1 fixture-host preflight blocks pending approval/unknown facts;
  1.0 remains unsupported before facts, with zero adapter calls/effects. It is
  neither an independent 1.0 runtime nor a test of authenticated approvals,
  authority intersection, revocation or durable audit in such a runtime.

Local Node 22.23.3 / Python 3.12.14 exploratory orchestration had intermittent
child-process timeouts and earlier direct registry TLS resets. They are retained
as unsuccessful/noncanonical observations. Canonical results above come from
actual declared CI versions, not from relabeling those local failures.

## Separate Build-Tool Repair

[PR #178](https://github.com/iwizy/NexFlow/pull/178), exact repair commit
`7398ca31bb7589470db0833627407f71aff5c321`, passed **18/18 checks** and is included
unchanged in #177 without merging develop. Official fixed versions are
[glob 14.0.6](https://github.com/advisories/GHSA-c6wh-w8c3-cv3g) and
[minimatch 11.0.10](https://github.com/advisories/GHSA-3924-r96c-gp9w), with required
path-scurry 3.0.3 in isolated npm overlay revision 2. Original glob ^13 parent
ranges remain visible; this is a qualified major override for the selected
ci/pack/local install/uninstall routes, not general npm compatibility.

Both old defects were reproduced locally. Repaired sync/async exclusions,
matcher-cache/default behavior and integrity controls pass. Exact-head
[package/security CI 47639371021](https://github.com/iwizy/NexFlow/actions/runs/47639371021)
and native package jobs pass. The fresh scan has **0 requires-review / unresolved**;
delivered library/CLI graphs have zero matches, while 4 maintenance and 14 npm-tool
instances retain their prior bounded dispositions. No policy waiver, risk
acceptance or disabled gate was added. This is a dated scan, not absence-of-risk
proof, OS/CPE coverage, publisher-signature verification or a sandbox claim.

[The transition record](../../conformance/stable-core/tool-repair.json) preserves
old/new pins and migration hashes. Exact 0.1 schemas/readers, adopted clauses,
existing locks, original corpus/oracle and prior failed evidence remain unchanged.

## Retained History And Next Step

The initial [report](../../conformance/stable-core/evidence/report.json),
[security trace](../../conformance/stable-core/security-review.json) and
[original receipts](../../conformance/stable-core/evidence/receipts.json) retain
schema-only semantics not-tested and the two former security blockers.
[Initial follow-up CI 47638865645](https://github.com/iwizy/NexFlow/actions/runs/47638865645)
failed on a collector import cycle; case materialization was separated from
execution, then the corrected exact heads were qualified. These failures are
historical, not overwritten with new outcomes.

Claim format 0.1, authored 1.0 Accepted, retained 0.1 Draft, preview package
0.5.0-alpha.1 and repository release versions remain independent axes. Existing
single-maintainer best-effort ownership remains; there is no new SLA, signer,
external owner or production runtime. Runtime duties remain conditional on a
separately claimed enforcing host. No mandatory missing check in the included
static scope is waived.

The next action is maintainer review and separately authorized merge of #178 and
#177, followed by NF-127 when instructed. This result publishes no tag, package
or 1.0 release and makes no full runtime/general migration claim.
