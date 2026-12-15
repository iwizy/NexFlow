# Static declaration validation · NF-129

## Try a broken maintainer reference

Use the [installed candidate](README.md) with a local copy of the
[maintainer fixture](../../fixtures/semantics/maintainer). From the repository
root, with the candidate bin directory on PATH, run the following commands.

```sh
nexflow validate --root fixtures/semantics/maintainer
nexflow validate --semantic --root fixtures/semantics/maintainer --format json
```

Both return 0. In a working copy change **only** the maintainer ID in
`project.yaml` from `reviewer` to `missing-reviewer`. Keep the ActorSet.
Plain validation still returns 0. Semantic validation returns 1 with
`NF-REFERENCE-MISSING` at `project.yaml`, `/project/maintainers/0/id`.
Restore `reviewer` and both return 0 again. Without ActorSet, legacy
maintainers declare participants. Deleting the actor file changes the case.

Pass the same parsed documents to the installed library.

```js
const validator = createValidator();
const structural = validator.validateDocuments(documents);
const semantic = validator.validateSemantics(documents);
```

## Decision for the preview

Keep the existing `validation-api-v1-preview` entry and default
`0.5-preview.2` CLI response unchanged. Opt in with `validate --semantic`
or `validateSemantics`. Both check assembly and schemas first. On structural
failure the CLI retains its structural response with semantic state
`not-run`. The library also returns its method discriminator and an empty
unsupported list. The flag is invalid on inspect and graph. Usage failures
return 2 and internal/setup failures return 4.

An evaluated result carries `semanticContract: "semantic-preview.1"`.
Diagnostics use existing fields and fixed messages. Read `code`, severity,
relative file and the JSON Pointer, never parse the message. A location can
be null for an assembly-wide issue. Semantic diagnostics are deduplicated and
ordered by source, pointer and code within the JavaScript declaration pass.
The first 200 are returned, with `truncated` indicating omissions.
`unsupported` lists the returned NF-UNSUPPORTED diagnostics separately,
including when other errors take precedence. No raw target value is echoed.

| checks.semantic | API status | CLI exit | Interpretation |
| --- | --- | --- | --- |
| passed-scoped | valid | 0 | All evaluated static rules passed |
| failed | invalid | 1 | At least one included rule failed |
| unsupported | unsupported | 3 | Unsupported scope only, including 0.1 semantics |

This is an opt-in preview decision under [RFC-0027 C14](../../rfcs/RFC-0027-stable-core-contracts.md).
A stable public code, ordering or envelope ABI still requires an explicit
decision. The candidate grants no execution, approval or provider eligibility.

## Rule matrix

The [independent source subjects](../../docs/1.0/conformance-review.md)
are JavaScript and native Python. Both consume the same field table and
schemas. They implement lookup, graph traversal and representation checks
separately. The installed library compiles the pinned JS declaration pass
from that source and the CLI calls the installed library. They count as
one implementation. Python here takes JSON documents, without a new CLI.

| Rule | Passing witness | Negative or unsupported witness | Both source subjects |
| --- | --- | --- | --- |
| Exact namespaces and field-specific resolution | reference/0…95/resolved | reference/0…95/missing | 96 field paths, including 86 inventory rows |
| ActorSet maintainer | valid, repaired | missing | NF-REFERENCE-MISSING |
| Cycles, replacement ownership and authority | full-static-positive, shared-authority-dag-human | task-self-cycle, shared-authority-dag-service, shared-authority-dag-cycle | Reject invalid graph or non-human representation |
| Prompt target intent | full-static-positive without targets | retained-prompt-targets | NF-UNSUPPORTED-PROMPT-TARGET. C05 supplies no resolution rule for nonempty appliesTo |
| Gate binding | scoped-gate-target-positive | legacy-gate-binding-inert | Typed targets resolve. Scalar appliesTo cannot bind, NF-UNSUPPORTED-LEGACY-GATE-BINDING |
| Required review | one-complete-active-definition | unapproved-prompt, unknown-component-review | Require approved prompt safetyReviewStatus. Missing status grammar for other required component reviews yields NF-UNSUPPORTED-COMPONENT-REVIEW |
| Active selection | one-complete-active-definition | ambiguous-active-definition, scoped-active-is-not-unscoped-selection | Reject ambiguity. C04 supplies no scoped precedence, NF-UNSUPPORTED-SCOPED-ACTIVATION |
| Mixed failure | repaired | both | Report both issues, exit 1 |

The [collector](../../scripts/conformance/semantic-review.mjs) writes
`semantic-review.json` alongside the replayed reports. It lists each case,
both outcomes and the common diagnostics. Of the original 257 operations,
115 pass within scope, 138 exercise rejection and four return unsupported.
Two effective-selection probes remain source-only. The installed API is
checked against both subjects on all other 255. Five additional paired
cases cover valid, missing, repaired, unsupported and mixed outcomes.
The probes repeat, reverse document order and check input preservation
and masking. The CLI exercises the five new cases. Native lifecycle checks
also run the broken and restored fixtures on the upgraded and reinstalled
candidate. These are internal static results, without external adoption,
authentication, dynamic review enforcement or runtime execution.

## Diagnostic reconciliation

The original 290 schema observations agree on validity. Each of the 50
differences has one issue in each subject. For these cases only, the source
reader masks the leading empty pointer segment as `<redacted>`. Python
retains the instance pointer and keyword. The report verifies the exact
relationship before comparing locations. It never removes an arbitrary
redacted segment.

| Cases | Disposition in the installed preview |
| --- | --- |
| 34 required fields, 17 kinds × 2 dialects | Keep the safe missing field appended to the instance pointer and keyword required. Regression-test the mapping against Python metadata |
| 8 exclusion conflicts, 2 type, 2 const, 4 format | Keep the safe instance pointer and keyword. Preserve raw interpreter results separately |
| Alias and empty YAML document | Retain parser differences. Native parsing can succeed before manifest validation. The source reader rejects both. The installed manifest parser rejects both corpus inputs |

No change to the historical reader, schemas, oracle or published alpha.1
is needed for these comparisons. Normative parser parity, richer missing
field metadata in the source reader and a stable public diagnostic API
remain separate decisions.
