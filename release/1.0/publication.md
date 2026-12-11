# Proposed 1.0 Source Publication Procedure

Preparation only. No source-main promotion, tag/release/package publication,
signing credentials or paid infrastructure is authorized by NF-127.

1. Review the exact successful NF-127 head, commit-bound readiness output and
   source archive rehearsal on native ubuntu-24.04 AMD64, macos-15 ARM64 and
   windows-2025 AMD64. Verify actual fingerprints and all mandatory outcomes.
   Reuse unchanged accepted NF-125/NF-126 inputs by their exact hashes; do not
   re-request adopted RFC-0026/RFC-0027 decisions or infer new support from CI.
2. After separate merge/promotion instructions, merge to develop and promote
   develop to main via the normal release PR. Wait applicable CI. Require the
   full main Git tree to equal the reviewed candidate; changed inputs need
   affected qualification. Bind final readiness/source inventory to that exact
   approved main SHA, not the historical baseline in the prepared record.
3. Only after explicit publication GO, create `v1.0.0` and a stable **source**
   release using the reviewed notes. Publish source ZIP/TAR.GZ plus SHA256SUMS,
   exact source inventory, commit-bound readiness/evidence and publication text.
   Do not relabel evaluation CLI/library tarballs as a new 1.0 package or update
   their 0.5.0-alpha.1 version. No npm/package or hosted-schema publication follows.
4. Download the actual public ZIP/TAR.GZ. Verify safe entry paths/types, length,
   SHA-256 and every extracted Git blob against the tag; do not replace archive
   source with checkout files or normalize Windows CRLF bytes.
5. On the existing native three-target runners, provision locked dependencies
   and full Git metadata separately. Use the downloaded files for offline
   schema, 1.0 source-authoring/migration/readiness and validation-only CLI checks.
   Preserve before/after source digests, exact run IDs, actual target/tool
   fingerprints and failed/not-tested observations. No runtime, signing,
   general migration or installer lifecycle claim is introduced.
6. Record publication and public-source verification separately. Missing or
   failed target/archive observations prevent a fully verified claim. Update
   current README/SECURITY/index/roadmap/matrix/changelog only after the actual
   release exists. Synchronize main/develop through the existing process;
   branch cleanup requires the applicable instruction.

The following source commands assume an exact tagged clone with full history.
For downloaded archives, readiness/source-smoke verification needs separately
supplied Git metadata; validate/inspect need only locked root dependencies.


```sh
npm ci --ignore-scripts
node scripts/specification/cli.mjs validate --root specification/1.0/examples/minimal --project project.yaml
node scripts/specification/cli.mjs inspect --root specification/1.0/examples/minimal --project project.yaml
node scripts/specification-smoke.mjs
node scripts/release-1-0-readiness-smoke.mjs
```

Root maintenance supports Node >=20; canonical source qualification uses Node
26.13.1 and the locked prerequisites. Use the separate semantic library entries
for declared semantic checks; validate/inspect do not enforce approvals. Before
claiming a migration route, read the [bounded migration contract](../../docs/1.0/schema-reader-migration.md).
Keep migration records private. There is no `npm install` command for a new 1.0
package, public endpoint, trusted signature or production runtime here.
