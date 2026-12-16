# Check a team in five minutes

Start with the [commands and expected output](../../README.md#five-minute-quick-start).
To try this revision instead of the pinned example, use a fresh clone of this
revision and start at the installer command in its parent directory.

The [installer](install.mjs) needs Node 26.15.0 on PATH, Git, system tar and
registry access. On macOS and Linux it uses `/usr/bin/tar`. It provisions the
[isolated npm 11.20.0 overlay](../../docs/build-npm-toolchain.md), installs
both source locks with scripts disabled, builds the candidate and compares
the CLI archive with its local provenance and checksum. This detects a local
mismatch. It provides no signature or independent publisher verification.
The final install is offline and the bundled verifier checks the installed files.

The checkout receives build dependencies. The new sibling `nexflow-demo`
holds tools, caches, archives, the local CLI and an editable copy of
[team](team/). Keep your own edits elsewhere before discarding the two
disposable directories. If setup stops, use a new empty parent directory.
An existing demo, dirty checkout or previous dependency install blocks setup.

## Timed replay with the current installer

The [initial package run](https://github.com/iwizy/NexFlow/actions/runs/49796109816)
stopped on semver 7.8.5 in the build tool. The quick start now pins
[`2bf5108`](https://github.com/iwizy/NexFlow/commit/2bf5108cecdbd40da0469111388cd40d19982d1e)
with [overlay 3](../../docs/build-npm-toolchain.md) and semver 7.8.6.
On 16 December, a fresh replay under the conditions below took **54.517 s**
from installation through the repaired check (53.785 s for setup and
0.732 s for the exercise). Including the local clone it took 54.778 s.
The optional semantic check again returned 0 → 1 → 0 with the same missing
reference diagnostic. Plain validation accepted the broken copy. A second
installation refused to overwrite it.

## Historical timing before the build repair

On 16 December 2026, [c44c96c](https://github.com/iwizy/NexFlow/commit/c44c96cdab51540c60842be0375d93aea922da72)
ran on macOS 27.2.1 ARM64 with Git 2.56.0, Node 26.15.0, an empty home
and fresh build and install caches. Run `node tooling/quick-start/check.mjs`
from a checkout to replay the committed HEAD in a temporary local clone.
The test removes only its own scratch directory.

| Automated step | Elapsed |
| --- | ---: |
| Local clone and checkout | 0.223 s |
| Provision, build, install offline and verify | 11.294 s |
| Check, edit, detect the missing human, restore and recheck | 3.563 s |
| Installation through repaired success | **14.857 s** |

The three semantic exits were **0 → 1 → 0**. The error was
`NF-REFERENCE-MISSING` at `project.yaml` `/project/maintainers/0/id`.
Outside the timer, the broken copy passed plain validation and a repeat
installation stopped without overwriting the edit. The cold build printed
npm tar cache-miss warnings. Both locked installs and package verification
completed. Check exit status and the final verifier before proceeding.

This measures scripted edits and online dependency preparation. It excludes
downloading Git or Node, remote clone time and time spent reading or typing.
Network conditions vary. No human usability or cross-platform timing claim
follows from this run. See the [adopter guide](../../docs/adopter-guide.md)
for the released source and older package routes.
