# Stable Core Qualification — NF-126

**Outcome: not-ready. NF-126 is not complete.** This review qualifies actual
declared interfaces against accepted RFC-0027 S1-S6/C01-C18. It neither reopens
the accepted authored 1.0 decision nor promotes schema validity to semantic or
runtime conformance. NF-127 and publication are not started.

## Subjects And Common Inputs

The immutable subject revision is
`019f2afc1b327a600acde1f758d8ff3f3801981b`. The
[common normative catalog](../../conformance/stable-core/corpus.json) adds 309
source-bound cases: 290 schema cases (109 maintained examples in both dialects,
required-field/date-format negatives, retained compatibility negatives and the qualified
migration pair), 11 semantic counterexamples, four parser boundaries, two CLI
dialect probes, one migration/rollback observation and one fixture-host probe.
Every case retains its expected layer, normative slices and original input pins.

The existing full 447-case corpus is separately retained, with 136 exact matches,
five raw diagnostic/layer differences and 306 cases outside common support.
Its implementation, adapter and input pins are unchanged. It is 0.1 evidence,
not an automatic 1.0 result. The combined ledger keeps all 756 case identities;
it does not pool them into a success percentage or treat unlike layers as peers.

| Actual subject | Participating scope | Limits |
| --- | --- | --- |
| 1.0 source reader, AJV/yaml | Fixed 0.1/1.0 schemas, bounded assembly checks and source commands | `semantic: not-evaluated`; no runtime or stable package ABI |
| Existing native Python `SchemaEngine`, jsonschema/referencing | Its configurable library entry evaluates the same fixed 0.1/1.0 schema resources | This is an internal independent backend experiment; its CLI still supports 0.1 only. No new Python candidate implementation, external adopter or human audit is claimed. |
| Reference preview CLI source build | Real validate/inspect dialect compatibility controls | Version 0.5.0-alpha.1; 0.1 only. Source builds are not downloaded published-archive installation evidence. |
| Native Python CLI | Real validate/inspect dialect compatibility controls | Independent Python backend, 0.1 only |
| Internal fixture host | Actual preflight compatibility, pending approval and unknown-facts probes | Shares the preview validator; not independent, production-grade or a 1.0 enforcing implementation. No effect is executed. |

## Evidence Protocol

[The collector](../../scripts/conformance/collect.mjs) supplies identities and
inputs, never the oracle, to the existing Python engine. Both schema subjects
run twice with identical inputs. It records actual raw diagnostics, order,
multiplicity and missing fields; absent category/severity/meaning stays null.
Only explicit `missingProperty` is joined to its native path. There is no
deduplication, cross-subject field filling or assertion that preview diagnostic
envelopes are a shared stable ABI. Schema validity and diagnostic-shape agreement
are separate results.

Normative semantic counterexamples include unresolved owners, approvers, gates,
subjects, artifacts and event types; task/step cycles, duplicate artifacts and
self replacement. Their schemas remain valid. A schema-valid response with an
unevaluated semantic layer is **not** rejection of the invalid semantic input.
Both participating interfaces leave these rules unqualified. A legacy CLI's
version rejection is likewise not a successful 1.0 semantic-negative test.
These are coupled witness assemblies, not isolated single-rule defect proofs.
They retain authored prompt targets and other dependencies; excluded/unsupported
meaning is not erased to manufacture a complete-core pass. No individual rule
is declared implemented or independently qualified from these observations.

The fixture host's 0.1 preflight controls and its rejection of 1.0 before reading
approval facts are recorded at their real scope. They do not prove stable
authority intersection, revocation, audit durability or external execution.
There is no confirmed external 1.0 runtime/owner among supplied participants.
Conditional runtime requirements are not applicable to a schema-only claim;
absence of a runtime is not invented as a requirement to ship one.

NF-125's exact 18-schema/reader/migration tuple and its 157 source checks on each
of three OS targets are reused because those code, schema, lock and fixture
bytes are unchanged. [The reuse receipt](../../conformance/stable-core/reused-evidence.json)
retains the original CI/archive identities. No blanket native lifecycle retest,
new dependency graph, new architecture decision or new support promise is added.

## Current Result And Remaining Gate

Canonical comparison is collected by the
[qualification evidence workflow](../../.github/workflows/stable-core-conformance.yml)
using Node 26.13.1 and Python 3.12.15 with unchanged locks. Local Node-only
preflight passed the declared reference expectations; local Python provisioning
could not finish because the registry connection reset. That is not Python
comparison evidence. Exact canonical observations and their CI source revision
are attached to the task PR after the actual run.

The mandatory remaining gate is independent qualification of the **included
1.0 semantic resolution/graph/authority scope**. The 11 counterexamples expose
the missing participating semantic interfaces; schema agreement cannot close
that gate. Applicable safety/approval effect tests remain not-tested for 1.0,
while source/schema prohibitions are evaluated separately. General migration,
installation/state rollback, signing, external support and certification are
not inferred from the bounded identity route or a green receipt verifier.

The claim format remains 0.1, the authored accepted dialect is 1.0, the retained
legacy dialect is 0.1 Draft, and preview package versions remain 0.5.0-alpha.1.
These are independent version axes. The old draft repository-validator claim
still names its old subject revision; it is not republished as a current 1.0
claim. Existing support/security ownership stays single-maintainer best effort,
with no invented external owner, SLA, certification or signing authority.

NF-126 remains open until the mandatory semantic scope is implemented and
qualified through actual independent interfaces, or its owning scope is changed
by an explicit separate decision. NF-127 cannot count a failed/unsupported/
not-tested mandatory gate as passed. Green CI here verifies faithful collection
and retained limitations, **not stable-core completion or release readiness**.
