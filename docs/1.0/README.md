# Using NexFlow 1.0

The [v1.0.0 source release](https://github.com/iwizy/NexFlow/releases/tag/v1.0.0)
includes 1.0 schemas, a reader for 0.1 and 1.0 and scoped static checks.
Each assembly uses one dialect. Choose a starting point by the result you need.

| Goal | Start here | Limit |
| --- | --- | --- |
| Read an example with released source | [Run the source reader](../adopter-guide.md#released-source) | Schema and bounded assembly checks. |
| Find a missing maintainer across files | [Build the local candidate](../../tooling/quick-start/README.md) | The optional semantic pass checks selected 1.0 declarations. The [published preview](../reference-cli-installation.md) reads 0.1 only. |
| Migrate and restore authoring files | [Reader and migration contract](schema-reader-migration.md) | The qualified round trip covers the minimal Project + AgentSet profile. Preserve original bytes. |
| Use 1.0 schemas offline | [Local ZIP](offline-schemas.md) | Unpublished candidate and consumer example. |
| Migrate Minimal Team on this branch | [Actor migration](actor-migration.md) | Source command for human and compact agent identities with exact rollback. |
| Check a support claim | [Compatibility matrix](../compatibility-matrix.md) and [release review](../../release/1.0/review.md) | Static results confer no execution authority. |

[Accepted RFC-0027](../../rfcs/RFC-0027-stable-core-contracts.md) defines the
normative core. The [contract index at adoption](stable-core-contracts.md)
preserves the 5 December baseline, when only 0.1 was implemented.
The [qualification record](conformance-review.md) preserves the later
independent checks and their limits. Read their dated next steps in that
order, followed by the [publication record](../../release/README.md).
