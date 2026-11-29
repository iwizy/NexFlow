# Proposed 0.8 Source Publication Procedure

This file prepares the process. It grants no merge, tag or publication authority.

1. After review approval, merge the task PR into develop through the ordinary
   protected-branch process and wait for exact merge-commit CI. Prepare a release
   PR from develop to main, preserving the source-milestone scope and review notes.
2. Compare the intended cut with `release/0.8/evidence.json`: implementation,
   schema, corpus/oracle, lock and policy bytes must still match. Review-file
   corrections need their own exact digests and affected checks. Material scope
   changes require requalification. Run `node scripts/release-0-8-readiness-smoke.mjs`
   against the current comparison and wait for all applicable CI. Refresh dated
   dependency findings using the existing collector/policy at the cut.
3. Obtain the separate instruction to merge the release PR and publish. After
   main CI passes, tag the exact authorized main commit as `v0.8.0` and use the
   reviewed release notes. Offer source ZIP/TAR.GZ and their source/evidence
   receipts. Do not republish auxiliary CI tarballs as new 0.8 CLI packages.
4. Download the actual public ZIP and TAR.GZ using their release URLs. Record
   SHA-256 and archive byte lengths. Validate archive paths and compare every
   extracted source file and content digest to the exact tag's Git tree.
5. On existing native Linux AMD64, macOS ARM64 and Windows AMD64 runners, provision
   the documented locked tools before offline checks. Use the downloaded source,
   not a source checkout, for schema/corpus/observation checks, the two-run
   reference/Python comparison and the documented source-host fixture checks
   where applicable. Preserve exact source/toolchain/environment and run IDs.
   These checks do not become installer lifecycle, signing or full runtime proof.
   The corpus/controller uses Git blobs for pinned historical inputs. Provision
   full-history Git object metadata separately before offline operation, point
   `GIT_DIR` at that metadata and `GIT_WORK_TREE` at the extracted source, and
   select the exact release commit. Never replace extracted executable/input
   files with checkout files. A Git-free archive can run ordinary CLI operations,
   but cannot by itself supply historical corpus blobs. The review CI rehearses
   this separation with a locally generated source archive; real public bytes
   still require verification after publication.
6. Record successful and failed/not-tested results in a publication receipt.
   A failed download, digest, source comparison or functional check prevents
   claiming the release fully verified. Reconcile the actual result before
   reporting publication complete. Synchronize develop with main and remove
   merged task branches only under the applicable branch-cleanup authority.

No new paid runner, service, keychain/certificate operation or signing account
is needed for this source-only format. Public archive verification is pending
until the separately authorized publication exists.
