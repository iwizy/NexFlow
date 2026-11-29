# Proposed v0.8.0 Interoperability Review Notes

This source milestone provides a shared 447-case corpus across 11 profiles and
actual observations from the reference implementation and an independent native
Python backend. Eight example teams cover 109 manifest documents.

The common supported operation scope contains 141 cases. Acceptance/rejection
agrees throughout that scope; 136 complete normalized observations match and
five diagnostic/envelope differences remain explicitly documented. Another 306
cases stay outside common support. Reports retain raw repeat runs, source and
payload digests, diagnostics and unchanged input checks. Independent backend
does not mean an independent human audit.

The review resolves locator/Project-eligibility wording and identifies versioned
interfaces that do not promise the same diagnostic or CLI envelope ABI. Original
failures and the frozen corpus/oracle remain unchanged. Migration notes cover
five draft-era groups, including the retained opaque credential policy narrowing
and human decisions needed for ambiguous approval or policy intent.

Manifest **0.1 / Draft** remains selected after explicit review. This milestone
adds no authored dialect or authority semantics. Pin the exact tag/commit and
schema/validator pair: all historical 0.1 snapshots are not interchangeable.
Current tooling rejects 0.2. Published CLI/library 0.5.0-alpha.1 and all other
version domains keep their own identities.

The distribution is repository source and evidence. No new native installer,
package, Python runtime, live service or general workflow runtime is released.
Runtime/live integrations and executable extensions were not exercised. Full
semantic and diagnostic conformance, native publisher trust and broad OS
containment are not claimed. Security readiness retains dated bounded tooling
risks and explicit scan gaps. Support remains best effort under the existing
single-maintainer process. Technical readiness is ready-with-notes; publication
and public-source archive verification require separate authorization.
