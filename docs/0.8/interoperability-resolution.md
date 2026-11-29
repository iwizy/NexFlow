# 0.8 Interoperability Review Dispositions

NF-121 reviews the five exact-output differences retained by
[NF-120](interoperability-comparison.md). Their raw observations, original
oracle findings, 136 matches, five differences and 306 cases outside common
support remain unchanged. This review introduces no implementation patch or
diagnostic alias mapping. Each owning contract is identified below.

## Classification And Owning Corrections

| Case | Classification | Contract evidence and correction |
| --- | --- | --- |
| `library/schema-negative-unknown-kind` | Explicit unsupported cross-interface diagnostic equivalence | The public validation entry rejects unknown kinds before schema selection; the Python schema experiment uses the draft coarse `NF-SCHEMA` manifest-kind failure. Both are documented draft boundaries. An unknown-kind input is rejected by both; identical schema-engine diagnostics are not supported across these two interfaces. The reference's historical diagnostic-oracle mismatch stays recorded. |
| `library/discovery-reject-source-outside-root` | Specification ambiguity in diagnostic locator role | Both reject with `NF-DISCOVERY-OUTSIDE-ROOT`. Reference identifies the declaration in `project.yaml`; Python identifies the rejected target as `<redacted-source>`. The catalog clarification now distinguishes a trusted declaration origin from a rejected target. Neither locator authorizes reading the target. No path, code or missing field is rewritten to manufacture equivalence. |
| `public-cli/validate-minimal` | Explicit unsupported envelope equivalence | Reference output `0.5-preview.1` has projection/runtime fields; the Python experiment emits its own `0.4-draft` envelope. Validate accepts the same three documents, but Python has no claim to the reference output ABI. Missing fields remain missing, rather than becoming inferred `not-run`. |
| `public-cli/inspect-minimal` | Explicit unsupported envelope equivalence | Both return the same declared resource/reference projection. The independently versioned envelope fields differ. Python inspection success is not a claim that it implements the reference projection-check field or public CLI contract. |
| `public-cli/unsupported-dialect` | Specification ambiguity in eligible-Project versus file-presence diagnostics, plus unsupported envelope equivalence | Both reject 0.2 with exit 3 and `NF-DISCOVERY-UNSUPPORTED-VERSION`. No eligible Project remains after Python filters that input, so its additional `NF-DISCOVERY-NO-PROJECT` is truthful. The catalog now explains this cascade and directs remediation to the unsupported version before adding a file. Extra diagnostics and missing envelope fields remain visible. |

No implementation defect is established by these five observations under the
declared interfaces. Their owning fixes are clearer discovery remediation and
explicit interface/version support boundaries. Changing Python to impersonate
the reference ABI, forcing a schema helper to emit a discovery boundary code,
or removing the extra diagnostic would require a separately versioned
implementation correction; none is necessary for this source review.

The machine-readable [reconciliation](../../release/0.8/reconciliation.json)
records all five classifications and their limits. It does not change any
raw observation to `match` or claim full diagnostic parity.

## Common Conformance Language

The common supported operation scope has 141 cases: 113 manifest-boundary
cases, three parser cases, seven discovery cases, 15 migration-schema cases
and three validate/inspect/unsupported-dialect CLI cases. Acceptance/rejection
agrees in all 141; complete normalized observations agree in 136.

- Schema success is structural acceptance at the selected exact snapshot.
  Unsupported input rejection is distinct from an unsupported operation.
- Discovery evaluates the selected local assembly. A locator is a diagnostic
  origin or a safely redacted rejected target, never filesystem authority.
- Inspection is declared-only. Returned references are not proof of resolution,
  policy composition or runtime authorization.
- CLI envelopes retain their own versions. A missing check state is unknown
  in that envelope; it cannot be filled from another implementation's output.
- Claim format, registry disposition, full semantics and runtime support must
  be claimed and evaluated separately. Matching exit status is insufficient.

All 447 records remain in each subject ledger. Python-only semantic fragments
and arbitrary-schema experiments are not public reference-library support.
There is no shared claim-format or extension-metadata implementation in the
selected entries. Four runtime capability records remain unsupported, with
no workflow/provider/network/credential/executable-extension experiment.

The implementations are independent backends: the reference uses AJV/yaml,
and Python uses native PyYAML/jsonschema/referencing modules. They share the
corpus, controller and author-controlled project process. No independent human
audit, stable `NF-CLI`, `NF-SEMANTIC`, `NF-EXTENSION` or `NF-RUNTIME` claim follows.

## Repeatability And Evidence

The selected source is `6d8e96074e056efce3c96499c928076ac1050ec5` after NF-120
merged. Its candidate source bytes match the implementation pins in the frozen
reports. The source-bound Linux CI comparison was downloaded and verified,
and NF-121 repeats both subjects twice. The release evidence retains exact
report identities and a current replay; unchanged findings remain unchanged.
See the [release review](../../release/0.8/review.md) for checks, dependency
evidence, offered distribution and publication conditions.
