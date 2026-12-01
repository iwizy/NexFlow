# 0.9 Specification Version And Status

NF-124 retains manifest **0.1 / Draft** for the proposed 0.9 repository source
milestone. It introduces no authored-language, schema, semantic, public
diagnostic, package/API, profile or claim delta. Source release preparation is
not publication or a new input dialect.

NF-122 inventoried future changes; NF-123 qualified existing routes and retained
their real failures/unsupported boundaries. Neither accepted the proposed
replacements. The 18 schema files, examples, implementation/locks and frozen
corpus/oracle remain unchanged. Input 0.2 remains unsupported. A 0.9 label would
not resolve five diagnostic differences, 306 outside-common cases or the opaque
credential-policy acceptance narrowing between historical 0.1 snapshots.

[RFC-0026](../../rfcs/RFC-0026-stable-version-support-and-compatibility.md)
was explicitly adopted on 2026-12-01 from proposal
`42fab29fb5ff14ab9d8f961481fa46a1e38f2a00`; the
[decision](../../rfcs/reviews/2026-12-01-stable-support-policy-adoption.md) binds
the unchanged P1-P6 text. Owning support/version documents are synchronized;
affected checks qualify that forward documentation change. This resolves the
0.9 policy criterion rather than treating it as optional. Its future stable
major/minor/patch rules do not instantiate 1.0 support or stabilize current core
semantics. Current Draft/alpha best-effort maintenance and all existing forms
remain unchanged; no new authored dialect is introduced.

A first stable dialect must separately select exact included kinds/fields,
semantics, schema/validator identity, claim scope and migration/support mapping.
Other C01-C18 decisions remain mandatory for the contracts included at 1.0.
Experimental tooling/runtime/hosted integration expansion is not required merely
to obtain a source milestone number.
