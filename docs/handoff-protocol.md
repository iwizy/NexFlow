# Handoff Protocol

**Accepted 1.0 contract — S3:** [RFC-0027](../rfcs/RFC-0027-stable-core-contracts.md) and its [2026-12-05 decision](../rfcs/reviews/2026-12-05-stable-core-adoption.md). All from/to participants and artifacts must resolve with authored cardinality. A handoff declaration is not receipt, successful transfer or operational acceptance. File restoration cannot undo external delivery or resume work. The broader Draft proposals and current 0.1 implementation limits below retain their separate scope.

Handoffs transfer responsibility between actors.

## Supported Forms

NexFlow supports:

- one-to-one handoffs
- one-to-many handoffs
- many-to-many handoffs

## Handoff Fields

```yaml
id: implementation-to-review
from:
  - implementation-agent
to:
  - reviewer
reason: Implementation is ready for review.
status: pending
artifacts:
  - pull-request-42
notes:
  - Tests pass locally.
blockingIssues: []
acceptanceCriteria:
  - Reviewer confirms permissions remain explicit.
nextAction: Review pull request and either approve or request changes.
```

## Status Values

- `pending`
- `accepted`
- `rejected`
- `blocked`
- `cancelled`
- `completed`

## Required Semantics

A handoff SHOULD explain:

- why responsibility is moving
- what artifacts are involved
- what remains blocked
- what acceptance criteria apply
- what the next action is

Artifact IDs resolve in the assembly-wide task artifact namespace. See
[Work Reference Namespaces](work-reference-namespaces.md) for duplicate,
resolution, and compatibility rules.

An A2A Message, remote Task transition, or returned Artifact does not create,
accept, reject, or complete a NexFlow Handoff automatically. A future adapter
may transport handoff content through A2A, but the authored local Handoff
remains authoritative and external artifacts require explicit provenance-
preserving import. See [MCP And A2A Boundaries](mcp-a2a-boundaries.md).

## Handoff Events

Handoffs should emit:

- `handoff.created`
- `handoff.accepted`
- `handoff.rejected`

Future runtimes may also emit `handoff.blocked` and `handoff.completed`.
