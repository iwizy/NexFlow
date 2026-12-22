# Manifest bundles for local review

**Draft review of [RFC-0012](../rfcs/RFC-0012-manifest-bundling.md).** Keep
separate YAML files canonical. Prefer a local, referenced, complete index
as the first format to consider. Reviewers can diff the original bytes and
keep the existing [discovery boundary](manifest-discovery.md). Inline content
needs new source maps. YAML streams lose file identity. Archives add an
extraction and resource-limit contract. Defer those three options.

This proposal concerns authored manifests only. The [schema candidate](schema-bundle-publication.md)
is independent. No new manifest kind, CLI input mode or runtime behavior
has been adopted.

## Minimal review profile

Use one explicitly selected directory containing exactly [bundle.json](../fixtures/manifest-bundle/bundle.json),
[project.yaml](../fixtures/manifest-bundle/project.yaml) and
[agents.yaml](../fixtures/manifest-bundle/agents.yaml). The caller supplies
the trusted root and chooses the index. Never discover it automatically.

| Field | Review rule |
| --- | --- |
| `bundleFormatVersion` | Exact string `0.1` identifies this envelope proposal. |
| `kind`, `mode`, `complete` | `ManifestBundle`, `referenced`, true. Closed fields. Partial and embedded forms are unsupported. |
| `specVersion` | Exact `1.0` on both documents. No migration or mixed assembly. |
| `manifests[]` | Exactly one entry per file, with `path`, expected `kind` and lowercase SHA-256 over original UTF-8 bytes. |

Only the two literal, lowercase YAML basenames above qualify. Reject aliases,
case variants, absolute paths, traversal, remote references, links, special
files, duplicate paths and unlisted data. Limit each file to 1 MiB and one
document with unique keys. Require the exact Project hint `agents: agents.yaml`.
Do not merge competing discovery results or let order resolve a collision.

Treat all content as untrusted. Keep the externally selected source revision
or local origin, raw index digest, logical path and file digest with each
review. A future importer should also preserve the original diagnostic
location and reject duplicate envelope keys before object conversion.
Index membership supplies no permission, runtime activation, authorship
proof or consent. Never fetch sources, substitute credentials or execute
extensions from bundle metadata.

## Reproducible review

Run `node --import ./scripts/test/package-network-deny.mjs scripts/manifest-bundle-review.mjs`.
The [fixture check](../scripts/manifest-bundle-review.mjs) compares both entry
orders with the original 1.0 example using the same schema and scoped static
checks. It reports source digests and the negative cases. For example, replace
`agents.yaml` with `../agents.yaml` to violate the root rule, repeat
`project.yaml` to produce a collision, or change the Project hint and update
its digest to exercise an internally consistent conflict.

Unsafe entries are synthetic in-memory records, including link metadata.
The test reads only the two known example paths and a fixed JSON fixture.
It does not qualify a filesystem importer, archive parser, race protection
or real signature verification.

## Decisions still open

- Which optional kinds, multiple workflows and partial sets should qualify?
  How should discovery handle a mismatch with project hints outside this profile?
- Should nested paths be portable across case folding and Unicode normalization?
  What total size, count, file-handle and race checks are required?
- Who pins the trusted origin, authenticates the index and owns key rotation,
  expiry, redaction and diagnostic source mapping?
- Does the envelope need a separate schema and compatibility policy before
  proposing import or export? Remote sources and network authority require
  separate review.
