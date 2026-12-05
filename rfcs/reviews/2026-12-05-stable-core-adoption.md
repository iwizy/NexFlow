# RFC-0027 Adoption — 2026-12-05

Alexander Agafonov instructed adoption of both shown recommended decisions on
2026-12-05: S1-S6/C01-C18 with their exclusions, and future authored 1.0 with
immutable schema IDs, exact 0.1 preservation, qualified migration and rollback.
The [decision record](2026-12-05-stable-core-adoption.json) binds proposal
`828813f06275e8c618bcadad11124637010e82b5`, [RFC-0027](../RFC-0027-stable-core-contracts.md), SHA-256
`8e04d279661151e474de73e6b5ae949b0eef9e8ace94b80b202a861cdf31120c`. Exact S1-S6 rule text SHA-256:
`888773900e782b1bc8fdba480a3fd6247c78fed5abc6237a289ec497d50061b9`. The rule clauses are byte-identical;
C01/C06/C18 editorial dispositions now record the fulfilled decision instead
of pending/recommended status, without declaring implementation passed.

This is actual single-maintainer authority for two named choices. It is not
inferred from CI/merge, another person's consent, an independent human audit,
a cryptographic signature or release approval. Private conversation is not
copied. Parent Draft RFCs retain their original stages.

## Normative Owning Synchronization

The rule source is accepted RFC-0027. The [versioned owning index](../../docs/1.0/stable-core-contracts.md) maps each
selected domain to its immutable 0.1 guide and exact adopted 1.0 boundary.
Legacy guides remain byte-exact; broader Draft scope and 0.1 support stay separate.
The decision lists every owning surface and its original source digest, and
binds the separate versioned index by SHA-256.
The [catalog](../../docs/1.0/core-shape-baseline.json) retains all 18 original
schema pins, 134 required/closed sites, 86 semantic reference rows, 54 owning
source pins and ten deprecations. It binds existing evidence, not new schemas.
PromptSet prompt appliesTo remains excluded/unsupported, never guessed or erased.

README, indexes, lifecycle registry, the versioned manifest/conformance/safety/
compatibility domain map and release plan distinguish the accepted future 1.0
contract from the only currently available **0.1 / Draft** readers.
No code/API, source/library lock, 0.1 schema/example, corpus or oracle is changed.
Normative domains remain provider/runtime neutral and validation-only tools
receive no operational authority.

## Existing Evidence And Actual Limits

The 2026-12-02 proposal review is retained unchanged at its historical scope.
PR #174 `054a6470fab267983c011329c86ab9ddcad59cf3` and the prior proposal head
`828813f06275e8c618bcadad11124637010e82b5` each passed 18 checks / 13 workflows, including verified package and
native Linux/macOS/Windows receipts. Those are 0.1/toolchain results, not tests
of the new 1.0 language. Existing 67 Checked / 6 Partial / 13 Gap reference rows,
five diagnostic/layer differences and 306 outside-common cases remain explicit.
The repair, risk policy and failed original evidence are not repeated or waived.

This change verifies revision-bound adoption and owning-source consistency.
It does not dynamically qualify cycle/policy enforcement, new schema artifacts,
version dispatch or a 1.0 migration. Exact new-head CI is recorded in the PR and
canonical task card after execution, not invented in this source commit.

## Remaining Work In The Existing Plan

| Task / next PR | Required deliverable | Actual status |
| --- | --- | --- |
| NF-125 follow-up PR | Real 1.0 schemas and complete local-ref closure, preserving original 0.1 bytes/IDs. | Not implemented. |
| Same NF-125 PR/scope | Explicit reader/dispatcher scope and before/after/unsupported migration plus exact rollback evidence; unknown prompt/credential/authority intent stops. | Not implemented/not-tested. |
| NF-126 after NF-125 prerequisites | Common normative corpus and real independent implementations; preserve failures, unsupported and safety/approval negatives. | Not started. |
| NF-127 after qualification | Exact-candidate stable readiness, support/security ownership, release review and separate publication authority. | Not started. |

**NF-125 remains in progress.** Adoption plus this normative synchronization
completes its contract-preparation portion, not the outstanding schema/tool/
migration criteria. No duplicate cards are created and no work is silently
counted passed or moved to a release note. The next implementation PR belongs
to NF-125; NF-126/NF-127 are not launched by this instruction. Merge and release
remain separate decisions.

## Local Source Verification

Existing schema validation passed: 18 schemas, 17 kinds and 109 maintained
manifest examples. Documentation navigation and the RFC/lifecycle registry
passed, including its 20 rejection cases. The historical 0.9 verifier still
validates immutable review/source pins and exact accepted RFC-0026 P1-P6.
The adoption guard rejected an unapproved MUST-to-MAY rule edit and a changed
authored-version choice, then passed again after byte-exact restoration.
These are normative/source consistency checks, not 1.0 implementation tests.

The schema directory README is itself part of the frozen 0.1 corpus and remains
byte-exact with that corpus. New 1.0 policy notices live in the owning guides
outside that directory; no corpus hash or protective check is relaxed.
