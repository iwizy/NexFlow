import assert from "node:assert/strict";
import { checkClaims, checkCommands, checkExamples } from "../lib/documentation-consistency.mjs";

// Exercise the real checkers on changed copies. Never modify a guide in place.
export async function testDocumentation(pages, facts, links) {
  const root = "README.md", guide = "docs/adopter-guide.md", core = "docs/1.0/README.md";
  const report = "docs/1.0/conformance-review.md";
  function change(file, before, after) {
    const copy = new Map(pages);
    copy.set(file, pages.get(file).replace(before,after));
    assert.notEqual(copy.get(file), pages.get(file), file + ": control no longer changes this page");
    return copy;
  }
  function reject(errors, file, reason) {
    assert(errors.some(e => e.startsWith(file+":") && e.includes(reason)),
      file + ": did not detect " + reason + " in control");
  }
  const stale = "Current source release: v0.0.0";
  reject(checkClaims(change(root, /Current source release:.*/u, stale), facts), root, "stale source release");
  reject(await links(guide, "[guide](missing-guide.md)"), guide, "missing local target");
  reject(await links(core, "[start](../adopter-guide.md#unknown)"), core, "missing local heading");
  reject(checkCommands(change(root, "--semantic --root team", "--semantic --root examples/minimal-team"), facts),
    root, "semantic validation requires");
  reject(checkCommands(change(guide, "validate --root examples/minimal-team",
    "validate --root specification/1.0/examples/minimal"), facts), guide, "prototype reads");
  reject(checkClaims(change(guide, facts.packageNode, "0.0.0"), facts), guide, "published support");
  reject(checkClaims(change("SECURITY.md", facts.preview+"` | Published", "9.0.0` | Published"), facts),
    "SECURITY.md", "support policy");
  reject(checkClaims(change("CONTRIBUTING.md", "npm "+facts.build.npm, "npm 0.0.0"), facts),
    "CONTRIBUTING.md", "build prerequisites");
  reject(checkClaims(change("docs/compatibility-matrix.md", "0.1 or 1.0", "1.0 only"), facts),
    "docs/compatibility-matrix.md", "tooling support");
  reject(checkExamples(change(root, 'specVersion: "0.1"', 'specVersion: "1.0"'), facts),
    root, "legacy ActorSet");
  const history = new Map(pages);
  history.set(report, "# 2026-10-01\n\n"+stale+"\n\nNode 26.13.1\n");
  assert.deepEqual(checkClaims(history,facts), []);
  assert.deepEqual(checkCommands(history,facts), []);
  assert.deepEqual(checkExamples(history,facts), []); // Retain the real 0.1 YAML example.
  console.log("Documentation controls passed for versions, environment, links, commands, history and legacy YAML.");
}
