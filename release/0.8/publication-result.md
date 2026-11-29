# v0.8.0 Source Publication Result

Published on 2026-11-29 as a stable repository source milestone.
The [review](review.md), [readiness record](record.json) and
[prepared procedure](publication.md) retain their historical pre-publication
state; direct maintainer authorization supplied the separate publication step.

## Public source archive verification

Published source: `0998ee5739beb714a4d1409140d321d0791d7852`. Both public archive formats contain **1,202**
files identical by path and bytes to this commit. Actual downloaded archives
passed native offline source checks on [linux-x64](https://github.com/iwizy/NexFlow/actions/runs/46307538495/job/141486219625), [darwin-arm64](https://github.com/iwizy/NexFlow/actions/runs/46307538495/job/141486219678), [win32-x64](https://github.com/iwizy/NexFlow/actions/runs/46307538495/job/141486219356).

Each format/target passed eight schema/profile checks, a fresh two-run comparison
of the full 447-case corpus for both reference and native Python, three source
CLI commands, 17 compatibility scenarios (51 published CLI invocations) and
76 synthetic host admission cases. All released input files remained unchanged.
The comparison retains 136 exact matches, five differences and 306 cases outside
common support. Manifest **0.1 / Draft** and readiness **ready-with-notes** remain.

Provisioned tools: Node 26.13.1, npm 11.20.0, TypeScript 6.0.3, CPython 3.12.15
and its nine hash-locked dependencies. The first macOS/Windows attempt failed
before source checks because setup-python lacked that exact version. Existing
hash-pinned native interpreter distributions were used for the successful full
rerun. Windows compatibility checks use a separate native path/bin/preload
harness. Published source files and tag were not changed. Separately provisioned
Git metadata supplies frozen historical corpus blobs; executed source remains
the public archive bytes. Network/effect guards are scoped process controls,
not a new OS isolation or installer lifecycle qualification.

- ZIP SHA-256: `c41eaced018815281bae83065fbb27bc20d850b5c18fe4a63c59161643752eeb`
- TAR.GZ SHA-256: `1be22b8e3395658a066d42c4d64c1ecce69bfd6b5e2e6c6bb79e02c5df9e6461`
- [PUBLICATION.json](https://github.com/iwizy/NexFlow/releases/download/v0.8.0/PUBLICATION.json)
- [SHA256SUMS](https://github.com/iwizy/NexFlow/releases/download/v0.8.0/SHA256SUMS)
- [Native reports and verification controls](https://github.com/iwizy/NexFlow/releases/download/v0.8.0/SOURCE-VERIFICATION.zip)

Outcome: **published-verified** within source-milestone scope. This releases no
new package/runtime/installer and makes no full diagnostic/semantic conformance,
trusted publisher signing or live integration claim. Dated bounded dependency
risks, license/scan gaps and best-effort support remain as reviewed.
