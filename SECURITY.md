# Security Policy

The [0.5.0-alpha.2 candidate](tooling/reference/README.md) extends static
validation to 1.0 with separate fixed schemas and rejects mixed assemblies.
The optional declaration check cannot authenticate a human, apply approval
or authorize execution. Its diagnostics omit target values.
Use only checksum-verified candidate archives for evaluation. Existing
release support and reporting channels remain unchanged.

The separate [PR approval checker](tooling/pr-approval/README.md) reads
GitHub review metadata over HTTPS only on explicit invocation. Run trusted
code with a protected policy digest, team and event inputs outside the PR.
Keep optional read credentials out of untrusted jobs. Treat reports as
private, time-bound observations. A successful result grants no authority.

The [consumer CI example](tooling/consumer-ci/README.md) runs a pinned
checker from the reviewed base with read-only repository permissions.
Use an isolated runner without secrets. Review workflow changes separately.
The child can read local files and its process controls are not an OS sandbox.

NexFlow is a specification-first project with executable repository checks,
experimental validation candidates, published reference validation/CLI packages,
and a source-only host for one synthetic offline operation. Production workflow,
provider, credential and executable-extension support remains deferred.

Current security review covers untrusted manifest/data inputs, parsing and
validation dependencies, bounded filesystem reads, prototype initializer writes,
diagnostics, CI and release-artifact integrity. The
[reference validation library](packages/validation/README.md) has a pure data
entry; its separate [workspace adapter](packages/cli/README.md) owns permitted
project-file reads. The historical CLI prototype is a different executable
surface, including its bounded `init` command. Installable reference candidate
archives have separate [security](docs/reference-package-security.md) and
[native lifecycle](docs/reference-native-lifecycle.md) evidence. The
[published alpha](https://github.com/iwizy/NexFlow/releases/tag/v0.5.0-alpha.1)
contains the reference CLI and validator; `init` remains deferred.
The [preview support/correction policy](docs/reference-cli-compatibility.md)
retains the existing single-maintainer ownership and best-effort limits.

The source-only [1.0 authoring reader and migration route](docs/1.0/schema-reader-migration.md)
use fixed local schemas and bounded project reads. Validate/inspect are read-only;
migration writes an explicitly selected new data record, and rollback writes a
fresh destination. Records contain authored data and must be kept private. The
bounded identity route grants no execution or authority and is not a general
policy converter, sandbox, installer rollback or published package replacement.

The [offline schema candidate](docs/1.0/offline-schemas.md) is unsigned.
Use an independently trusted checksum and checkout, a private destination
and the supplied verification steps. Schema identifiers are local lookup
keys. No network retrieval, manifest import or runtime authority is granted.

The [actor migration command](docs/1.0/actor-migration.md) in this checkout
requires a separately retained record digest and the same tool inputs for
rollback. Use a private, trusted directory and protect both versions of the
authored data. A checksum supplied with an untrusted file proves no origin.

Separate [1.0 static semantic libraries](docs/1.0/conformance-review.md) qualify
declared references, graphs and human-authority branches. They do not authenticate
approvals, invoke providers or enforce effects. [NF-127](release/1.0/review.md)
reviews the included source/static candidate, dated dependencies and preserved
unsupported cases; it grants no release or new runtime/support authority.

The public [Threat Model](docs/threat-model.md) separates current repository
risks from conditional future-runtime attacker stories and documents scope,
trust boundaries, mitigations, assumptions, and severity calibration. It does
not replace private vulnerability reporting.

## Reporting Security Issues

Report security issues privately, including weaknesses involving:

- YAML/data parsing, resource limits or dependency behavior
- path containment, symbolic links or unintended file reads/writes
- sensitive data or unsafe content reflected in diagnostics and inspection
- CI permissions, dependencies or artifact/provenance integrity
- credential handling
- privilege escalation
- unsafe autonomy defaults
- destructive operation approval bypasses
- schema ambiguity that could authorize unintended behavior

Distinguish a security-relevant specification weakness from an exploit in
implemented tooling. Hypothetical bugs in an absent runtime are design concerns,
not evidence that such a runtime is implemented or vulnerable.

Report vulnerabilities through
[GitHub private vulnerability reporting](https://github.com/iwizy/NexFlow/security/advisories/new).
Include the affected file/component and exact commit, tag or package revision,
reproduction conditions, observed impact and any relevant limits. Use synthetic
inputs; do not send real credentials or customer data. Do not include
vulnerability details in a public issue. Non-security conduct reports follow
[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md), not security advisories.

The maintainer owns triage and coordinated follow-up under the adopted
[single-maintainer ownership record](rfcs/reviews/2026-10-11-single-maintainer-ownership.md).
Current maintenance is best effort, with no response SLA, fixed availability or
backup responder. This does not promise a remediation deadline or independent
security certification.

## Security Principles

These principles constrain the specification and future runtime. Their presence
does not establish runtime enforcement. Current tooling must preserve its own
documented parsing, effect and output boundaries:

- The validation kernel uses supplied data and fixed local schemas; it does not
  open project files, fetch schemas, spawn processes, discover credentials or
  load executable extensions. Normal installed-module loading is separate.
- The read adapter confines selected inputs to an explicit root and rejects
  unsafe paths, symbolic links, non-regular files and exceeded input budgets.
  It is not an operating-system sandbox or a guarantee against parent-path races.
- Public validation/inspection results are bounded projections. Raw parser and
  document helpers return authored data and must not be printed as redacted
  diagnostics. A truncated or failed check must not become success or authority.

The specification's broader principles remain:

- Least privilege by default.
- Explicit capabilities and permissions.
- Human override for dangerous actions.
- Approval gates for sensitive operations.
- No implicit credential access.
- No unsafe default network access.
- Auditable events for meaningful state changes.
- Clear memory retention and visibility boundaries.

The specification's [Credential Handling](docs/credential-handling.md) model
requires external-only values, deny-by-default policy, operation-scoped
mediation, no ambient discovery or direct actor exposure, and redacted audit.
This repository does not implement a credential broker or runtime enforcement.

## Supported Versions

Security maintenance follows the current development revision in `develop`.
Report issues found in published snapshots with their exact tag or commit;
triage against current code does not promise backports to every historical tag.

| Surface | Current status |
| --- | --- |
| `develop` | Active specification and implemented-tooling maintenance. |
| `v1.0.0` | Latest published source milestone; see the [stable-core source release](https://github.com/iwizy/NexFlow/releases/tag/v1.0.0). Security maintenance for the included contract follows P1-P6. The published checks cover offline source validation and dated build-tool evidence. |
| `v0.9.0` | Historical stabilization source milestone; retained authoring migrations and adopted version/support policy remain scoped to 0.1 Draft. Five interoperability differences, 306 outside-common cases, dated dependency risks and scan gaps remain in `release/0.9/review.md`. Source checks are offline and the host remains synthetic. |
| Earlier release tags | Historical snapshots; include the exact revision when reporting an issue. |
| Authored `specVersion: "1.0"` and legacy `"0.1"` | Version identifiers for the stable included contract and preserved Draft format. Security maintenance is tracked by repository release line. |
| CLI and validation packages `0.5.0-alpha.1` | Published unsigned developer preview; exact archive and target limits are recorded in the installation and support guides. |

The adopted [P1-P6 policy](rfcs/RFC-0026-stable-version-support-and-compatibility.md)
applies to the explicitly included contract and maintained 1.x source line.
Published CLI and library previews retain their own version and support scope.
Security intake is best effort under the single-maintainer process.

See [Versioning](docs/versioning.md) for the independent version domains and
[library qualification scope](docs/reference-validation-library.md) for its
actual evidence. Frozen evaluation reports and dated advisory dispositions do
not establish current package security acceptance; that review remains separate.

## Runtime Warning

Any future runtime MUST treat NexFlow manifests as policy-bearing configuration, not merely descriptive metadata. Runtime implementations are responsible for enforcing approval gates, permissions, credential isolation, and auditability.
