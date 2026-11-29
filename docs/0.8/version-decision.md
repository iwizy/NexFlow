# 0.8 Specification Version And Draft Decision

NF-121 selects manifest **`specVersion: "0.1"`** and specification status
**Draft** for the proposed `v0.8.0` repository source milestone. This is the
release review's decision, reconsidered after NF-120; the frozen
[NF-119 assessment](specification-version-review.md) remains a historical
pre-comparison input. Publication and the exact final cut are separate actions.

## Why This Choice

The review compared retaining 0.1, introducing 0.2, aligning to repository 0.8,
and removing Draft. The decision is based on contracts and observed coverage:

1. The 0.8 work adds a corpus, actual independent-backend observations and
   clarification of diagnostic boundaries. It adds no authored field or kind,
   changes no schema acceptance rule, removes no transitional form and grants
   no authority. Schemas and implementation source inputs match the assessed
   0.7-era snapshot. Existing supported projects need no format conversion.
2. Five differences concern draft diagnostic interfaces and different CLI
   envelopes. Their [dispositions](interoperability-resolution.md) retain the
   actual failures and unsupported contracts. They are not evidence of a new
   authored dialect, and relabeling manifests as 0.2 would not resolve them.
3. Introducing 0.2 would need an explicit language delta and coordinated schema
   IDs/version dispatch, examples, validator/CLI support, extension/profile
   compatibility and migration qualification. No such delta is adopted here.
   Current tools correctly reject 0.2. The reason to retain 0.1 is the unchanged
   contract; the amount of implementation work is not the versioning criterion.
4. Repository 0.8 identifies this reviewed snapshot. Its age or release number
   does not assign a manifest dialect. Diagnostic/API, package, claim, registry,
   corpus and source-host versions retain separate ownership.
5. Draft stays explicit: only 141 cases lie in the selected implementations'
   common scope, 306 lie outside it, exact diagnostic parity is incomplete,
   and full semantics, runtime and live integrations are unqualified. Removing
   Draft would promise a stability boundary unsupported by this evidence.

## Retained Compatibility Counterexample

This decision does **not** assert universal compatibility across all 0.1 tags.
The published foundation accepted an opaque string at
`Project.project.policies.credentialHandling`; the current typed policy rejects
it. All 113 foundation examples still structurally pass, but the retained
counterexample disproves an unrestricted backward-compatibility statement.
The foundation did not define credential authority for that open-object value.

The reviewed artifact is therefore the exact 0.1 Draft schema/source snapshot,
selected by tag or commit. `specVersion: "0.1"` alone is insufficient to recover
historical acceptance. Pin validators, schemas and workload revisions together.
The narrowing remains in the corpus and the readiness limitations; it is not
erased or silently represented as a compatible migration.

## Migration Results And Procedure

The 15 frozen migration-schema cases retain five before/preferred/conflict
groups, run on both implementations. Their structural decisions agree. This
does not prove semantic equivalence of every old policy or approval intent.

| Route | Supported interpretation and remaining human decision |
| --- | --- |
| Provider `capabilities` → `features` | Both supported draft forms remain; prefer explicit features. Do not infer a permission or execution grant from a feature declaration. |
| `allowTrainingUse` → `trainingUse` | The reviewed false → prohibited example is explicit. True/unknown policy intent requires review; do not automatically broaden permission. |
| Singular `workflow` → plural `workflows` hint | Preserve explicit source identity and use a non-empty unique list. The two fields cannot coexist. This changes inventory only. |
| Scalar approval `appliesTo` → typed `targets` | Resolve the intended target kind/scope with the author. Ambiguous scalar values cannot safely acquire guessed authority. |
| Opaque credential policy → typed policy | The old opaque string is currently rejected. The explicit external-only deny example is structurally valid; it is not an automatic translation of unknown old intent. Resolve credentials/purposes and denial policy explicitly. |

Before migration, preserve original files, exact source/schema revision and
input hashes. Review ambiguous policy and target intent, apply only agreed
changes, validate the destination snapshot and inspect the declared projection.
No migration command or file rewrite is introduced by this review.

Rollback restores the saved files **and their paired schema/validator snapshot**.
Keep old evidence immutable, and do not reactivate credentials, network access
or other authority merely to reproduce an older schema acceptance. Runtime
effects remain unsupported in these fixtures.

## Future Version Gate

Changing required fields/kinds, removing legacy forms, redefining authority or
defaults, adopting new normative semantics, or selecting a distinct compatibility
boundary can justify 0.2. That work must state the language delta and coordinated
support/migration plan before changing input versions. The next stabilization
inventory may propose it; this decision does not start that task or promise
that a later release will remain 0.1. Stable 1.0 requires separate evidence.
