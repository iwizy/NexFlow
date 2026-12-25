# Isolated Reference Build npm

Current reference package builds use Node **26.15.0** and an isolated,
checksum-pinned npm **11.20.0 security overlay revision 5**. This is a qualified
project build tool, not a new upstream npm release or a global installation.
Published source/preview archives and their provenance remain unchanged.
See the [December Node security requalification](../release/1.0/review.md#december-node-security-requalification) for the updated source toolchain and the boundary of the published preview.

## Selector parser repair

[The NF-140 package check](https://github.com/iwizy/NexFlow/actions/runs/51783432247)
flagged [GHSA-67xj-gfww-g738](https://github.com/advisories/GHSA-67xj-gfww-g738)
in postcss-selector-parser 7.1.4 in the build tool. Revision 5 pins 7.1.8
within the only installed parent range, `@npmcli/query` 5.0.0 → `^7.0.0`.
It removes the unused cssesc 3.0.0 module. The provisioner checks the
remaining dependency edges, registry archive integrity and complete tree.
The smoke test checks actual query parsing and malformed input rejection.
This does not extend the qualified npm command set.

Rebuild candidates with this revision and use their new archive checksums.
Keep the original checkout for historical receipts. Only the tool hashes
in the Minimal Team migration record change. No manifest, runtime dependency
or advisory disposition changes.

## HTTP cache and initializer repair

The [December package check](https://github.com/iwizy/NexFlow/actions/runs/51011864851)
reported two new findings in the isolated installer. Revision 4 makes two changes.

- Pins [http-cache-semantics 4.3.0](https://github.com/advisories/GHSA-f27v-pv5m-c5g6)
  within the original `make-fetch-happen` range `^4.1.1`. A wildcard in a
  Vary list prevents reuse. Ordinary matching headers still allow reuse.
- Removes `init`, its `create` and `innit` aliases and the whole
  `init-package-json` → [promzard](https://github.com/advisories/GHSA-fc4x-77cm-c82f)
  path before using the installer. No patched promzard was listed at review.
  The original pinned download still contains the original files. Use only
  the verified provisioned tree, never the unmodified bootstrap archive.

The provisioner checks exact preimages, resulting metadata and the entire
installed tree. The regression checks the remaining 14 semver consumers,
the actual cache policy used by the fetch library and refusal of all three
initializer command names. The security scanner still inventories the full
installed tool. No advisory exemption or global npm change is required.

Migration records bind the provisioner and pins. Keep the matching checkout
for old records. The new Minimal Team digest changes only with these tool
identities. Source and target bytes and identity relations are unchanged.

## Range parser update

The [initial package run](https://github.com/iwizy/NexFlow/actions/runs/49796109816)
stopped on [GHSA-rfgr-cjwv-66j6](https://github.com/advisories/GHSA-rfgr-cjwv-66j6)
for semver 7.8.5 in the isolated build tool. Revision 3 pins **7.8.6**.
All 15 consumers at that revision accepted the patch within their original ranges. The smoke
test checks each range against the installed selection. The provisioner
still checks the archive and complete tree before use. The conformance
comparison verifies the previous Node transition and the repaired pins
by their separate digests. The changed tool identity requires a fresh
migration receipt even though manifest and package dependencies are unchanged.

## Earlier repairs

The original [NF-125 package check](https://github.com/iwizy/NexFlow/actions/runs/46968171555)
found 21 new advisory records in the npm-tool graph: 20 for tar 7.5.22 and one
for minimatch 10.2.5. It remains a failed historical run.
The [source pins](../scripts/build-npm/pins.json) replace every installed copy
of tar with **8.0.2**, minimatch with **11.0.10**, and brace-expansion with
**5.0.12**, adding minimatch's **@isaacs/nonrecursive-glob-match 1.1.0**.
The existing balanced-match 4.0.4 satisfies the new dependency; it is not
downgraded. NF-126 additionally selects **glob 14.0.6** and its required **path-scurry
3.0.3**; existing lru-cache 11.5.1 satisfies the latter's range. Later revisions also update semver and the HTTP cache and remove the initializer.

The 6 December follow-up addresses
[glob absolute-ignore bypass](https://github.com/advisories/GHSA-c6wh-w8c3-cv3g)
and [minimatch shared-cache poisoning](https://github.com/advisories/GHSA-3924-r96c-gp9w).
The first fixed versions are 14.0.6 and 11.0.10 respectively. npm 11.20.0,
cacache, package-json and map-workspaces request glob 13; selecting 14 is an
explicit major override, with original parent ranges retained in provenance.
It is qualified only through the commands below, not declared upstream semver
compatibility. No new risk acceptance or security-policy change is part of it.

tar 8 changes the stream and sync APIs. Three exact-source
[compatibility patches](../scripts/build-npm/tar8-compatibility.json) adapt
pacote's extraction and directory packing, and npm's tarball-content listing:

- Registry/local archive input goes to tar 8's asynchronous `input` API;
  extraction and complete input integrity/cache EOF are both awaited; late
  input failures cannot become successful installations.
- Packing adapts the web readable stream to a Node readable stream.
- Content listing awaits completion before reporting package metadata.

The candidate verifier uses tar 8's explicit synchronous APIs. Existing path,
type, duplicate, size, ownership and inventory refusals remain. No vulnerability
is dispositioned away, no security check is disabled and the existing risk
policy is unchanged. tar/minimatch major overrides deliberately exceed their
parents' original ranges: provenance lists each consumer, declared range and
selected version. This is not a claim that arbitrary npm commands are compatible.

## Provision And Use

Use a new private directory outside the checkout:

```sh
node scripts/build-npm/provision.mjs --out /absolute/private-tools
export npm_execpath=/absolute/private-tools/npm/bin/npm-cli.js
node "$npm_execpath" ci --ignore-scripts --no-audit --no-fund
node "$npm_execpath" ci --prefix packages/validation --ignore-scripts --no-audit --no-fund
node scripts/build-npm/smoke.mjs
node scripts/reference-packages-smoke.mjs --out /absolute/new-candidate --report /absolute/package-checks.json
```

On PowerShell, set `$env:npm_execpath` to the same private `npm/bin/npm-cli.js`
and invoke `node $env:npm_execpath` for the two `ci` commands. The provisioner
can configure subsequent CI steps using `--github-env`; it never changes the
user's SDK, npm configuration, keychain or global installation.

Bootstrap fetches only fixed official HTTPS archive URLs, refuses redirects,
and checks exact length, SHA-256 and SHA-512 before the host's system tar reads
them. It refuses unexpected paths, links and special files. No old npm/tar
library bootstraps the replacement. The operating system's tar is an external
prerequisite; independent publisher signatures and a general host-tool audit
remain unverified. Network is needed for provisioning and advisory metadata,
then the existing empty-cache package installs run offline with scripts disabled.

## Verification And Limits

Before packing, the builder verifies the complete private tool file tree,
source pins, provisioner, exact compatibility preimages/results, all installed
copies and dependency closure. Provenance and the five-graph security inventory
bind the same receipt. An unrelated or modified npm tree fails qualification.
Actual upstream versions remain visible in the SBOM.

The focused regression reproduces minimatch's literal-negation defect in the
original hash-verified input and verifies literal `!`/`#` behavior with the
replacement. A mutated private tool is refused before executable dependencies are loaded.
Chunked sources with a valid early TAR terminator and a delayed integrity or
transport failure are rejected with and without cache; a valid full-stream
control succeeds. Both sync/async glob routes retain absolute exclusions under literal brace roots,
relative exclusions and ordinary enumeration. Own `__proto__` options cannot
poison a later default match; explicit case-insensitive matching still works.
The previous isolated versions reproduced both defects locally. The existing package suite
checks reproducibility, real offline installs, hostile/corrupt archives and
ordinary CLI/library behavior; installed security boundaries and fresh OSV
results remain separate gates.

Native Linux AMD64, macOS ARM64 and Windows AMD64 jobs must use the exact
candidate archives and repaired installer for both predecessor and successor.
The historical Node binaries/package archives are not edited. Each native
receipt records the repaired installer separately from original provenance.

Qualified commands are `ci`, `pack`, local `install` and `uninstall`, with
lifecycle scripts disabled and fixed project inputs. Native builds/downloads,
`npm diff`, arbitrary package metadata, other npm commands, general sandboxing,
publisher signing and exhaustive exploit reproduction are outside this repair.
Node native/OS advisory coverage remains separate. Current CI on the exact
revision is authoritative; this document does not predeclare a successful scan,
native run, release approval or adoption of the proposed 1.0 core.
