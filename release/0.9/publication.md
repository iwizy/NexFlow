# Proposed 0.9 Source Publication Procedure

Preparation only. No tag, release, upload or paid infrastructure is authorized.

1. Verify the already adopted RFC-0026 proposal revision, exact P1-P6 bytes and
   dated maintainer decision. Check synchronized version/support documents and
   affected evidence; changed policy scope requires its own new decision. Do not
   re-request the recorded adoption or replace it with a CI/merge inference.
2. Reconcile the exact approved candidate with the source/input pins and current
   advisory policy. Changed artifacts, dependency/caller/target or authority
   inputs require affected qualification. Preserve all prior failures and dates.
3. Merge reviewed preparation to develop, wait CI, then open the release PR
   develop to main. Main promotion and tag/publication need the applicable
   separate instructions. Keep manifest 0.1 / Draft and source-only scope unless
   a separately adopted language decision changes that scope and its evidence.
4. At the authorized main cut, wait all CI and attach commit-bound readiness,
   source/evidence inventories and reviewed notes. Create `v0.9.0` only after
   publication authority. Offer source ZIP/TAR.GZ and their SHA-256 receipts;
   do not republish auxiliary CI evaluation tarballs as a new CLI package.
5. Download both real public source archives. Validate entry paths and file
   types, compute archive SHA-256/length and compare every extracted source file
   to the exact tag's Git blobs. Never substitute a checkout or another archive.
6. On existing native Linux AMD64, macOS ARM64 and Windows AMD64 runners,
   inspect actual target fingerprints and provision the locked prerequisites
   and full Git object metadata separately. Use the downloaded files for offline
   schema/corpus/migration, reference/Python comparison and source-host/CLI
   fixture checks. Preserve exact run IDs and failed/not-tested results.
   Metadata and dependencies are prerequisites, not replacement source bytes.
7. Record publication and verification separately. A failure/missing target
   prevents claiming full verification. Synchronize current docs and main/
   develop through the project flow; retain immutable release bytes and remove
   only already merged task branches under the cleanup instruction.

No signing key, notarization service or new package installation/lifecycle claim
is needed for this source-only proposal. Runtime, native/CPE vulnerability and
trusted-signature coverage stay bounded as in the actual evidence; an unsigned
source release does not provide those assurances.
