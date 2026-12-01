# RFC-0026 Adoption — 2026-12-01

Alexander Agafonov directly accepted the proposed RFC-0026 P1-P6 on
2026-12-01 after reviewing the recommendation to adopt the linked proposal
unchanged. Accepted proposal revision: `42fab29fb5ff14ab9d8f961481fa46a1e38f2a00`;
[path](../RFC-0026-stable-version-support-and-compatibility.md),
SHA-256 `f88f352ef4f08b4adf627d240b74004987533a4b70d9994636f6ec7768a9564a`. Exact P1-P6 section SHA-256:
`fc2132377cb2afd9ab2aa516adce40b5032f9679273c668822a4ff118e74de1d`. The [machine-readable decision](2026-12-01-stable-support-policy-adoption.json)
binds both the full original proposal and its adopted rule text.

This records actual maintainer authority for policy adoption, not an inferred
approval from CI or a merge. No private conversation, second person's consent
or cryptographic signature is supplied. Review mode remains the adopted
single-maintainer policy at `2cd3b442d4549f0e5c1cd4c4363f9449796010df`:
sole maintainer accepting policy for the same project, with no independent
assurance claimed.

## Effective Boundary

P1-P6 now govern explicit future stable scope/version claims, one maintained
stable line/latest corrective patch, announced deprecation/removal conditions,
fail-closed migration/rollback and explicit security corrections. Existing
best-effort Draft/alpha support remains; no SLA, fixed hours or responder is
added. Current manifest **0.1 / Draft**, all ten compatibility forms and all
recorded failures/unsupported limits remain. C01-C18 for included stable
contracts are not accepted by this decision; no stable core, new runtime,
installer, signing or native lifecycle claim follows.

Synchronize the owning policy/support documents and 0.9 evidence, then repeat
affected checks/CI. This resolves the policy-adoption decision; technical
readiness still depends on those results. Merge, main promotion and release/
tag/package publication are separate actions and are not authorized here.
