# v0.9.0 Source Publication Result

Published on 2026-12-01 as a repository source milestone from
`c7e9e06c062450ac02faea63423bb35e5c64490c`. The prepared [review](review.md), [record](record.json),
[notes](release-notes.md) and [procedure](publication.md) keep their original
pre-publication state; direct maintainer authority supplied the separate release.

## Public archive verification

Both public source formats contain **1,224 Git blobs** identical by path and
bytes to the released commit. Each was downloaded independently and passed
native offline checks on [linux-x64](https://github.com/iwizy/NexFlow/actions/runs/46622970946/job/142557247974), [darwin-arm64](https://github.com/iwizy/NexFlow/actions/runs/46622970946/job/142557248241), [win32-x64](https://github.com/iwizy/NexFlow/actions/runs/46622970946/job/142557248375). All released input bytes remained unchanged.

Each format/target passed eight schema/profile checks, a fresh two-run comparison
of all 447 cases on the reference and native Python backends, three source CLI
commands, 17 published-tooling compatibility scenarios (51 invocations),
76 synthetic host admission cases, 24 migration observations and six byte-exact
file restorations. The adopted-policy/readiness check passed separately.
The comparison retains 136 exact matches, five differences and 306 cases
outside common support. This is not a new semantic or runtime conformance claim.

Tools were provisioned separately before offline checks: Node 26.13.1,
npm 11.20.0, TypeScript 6.0.3, CPython 3.12.15 and nine hash-locked dependencies.
Native OS/architecture fingerprints match Ubuntu 24.04 AMD64, macOS 15 ARM64
and Windows Server 2025 AMD64. Existing hash-pinned native Python distributions
and the disclosed Windows path/bin/preload compatibility harness are recorded
in the reports. Full historical Git metadata is separate; no released source
file is replaced by checkout/control files. Scoped process-effect guards do
not provide an operating-system sandbox or installer lifecycle qualification.

The exact main cut also passed all fourteen workflows, including 54 reproducible
package/offline-install checks, 30 installed-boundary checks and five current
inventory/SBOM/license/advisory graphs. Zero unresolved advisory inputs remain
within that dated policy scope; affected build-only glob is not called repaired.

- ZIP SHA-256: `8c1da0f52ad11ade6df9fdfcb0f9af6e14f5b2091a6720b7846bbb2bf2143d5f`
- TAR.GZ SHA-256: `3328595d519a304ffdac3a3c6e9373680759d0393cde103a8b7a56582d2516df`
- [PUBLICATION.json](https://github.com/iwizy/NexFlow/releases/download/v0.9.0/PUBLICATION.json)
- [SHA256SUMS](https://github.com/iwizy/NexFlow/releases/download/v0.9.0/SHA256SUMS)
- [Native reports and exact controls](https://github.com/iwizy/NexFlow/releases/download/v0.9.0/SOURCE-VERIFICATION.zip)

Outcome: **published-verified** within the source-milestone scope. Technical
readiness remains **ready-with-notes**; manifest **0.1 / Draft**, published
CLI/library **0.5.0-alpha.1** and C01-C18 for included stable contracts remain.
RFC-0026 P1-P6 is Accepted; it does not instantiate a stable core, new SLA,
package/runtime/installer, trusted publisher signing or live-integration support.
Current documentation can advance; the original cut and all dated evidence stay
immutable. No 1.0 task is started by this publication.
