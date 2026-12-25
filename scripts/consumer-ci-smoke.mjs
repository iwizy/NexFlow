// Exercise the copyable project away from the NexFlow checkout and its modules.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFileSync, cpSync, mkdtempSync, readFileSync, renameSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { parse } from "yaml";

const template = new URL("../tooling/consumer-ci/project/", import.meta.url);
const workflow = parse(readFileSync(new URL(".github/workflows/nexflow.yml", template), "utf8"));
assert.equal(workflow.on, "pull_request");
assert.deepEqual(workflow.permissions, { contents: "read" });
const steps = workflow.jobs.declarations.steps;
assert.equal(steps.length, 4);
for (const step of steps.slice(0, 3)) assert.match(step.uses, /^actions\/(checkout|setup-node)@[0-9a-f]{40}$/);
for (const step of steps.slice(0, 2)) assert.equal(step.with["persist-credentials"], false);
assert.equal(steps[0].with.ref, "${{ github.event.pull_request.base.sha }}");
assert.equal(steps[1].with.ref, "${{ github.sha }}");
assert.equal(steps[2].with["node-version"], process.versions.node);
assert.equal(steps[3].run, "node policy/ci/nexflow/check.mjs proposed/team");
const work = mkdtempSync(join(tmpdir(), "consumer-"));
const policy = join(work, "policy/ci/nexflow");
const checker = join(policy, "check.mjs");
const archive = join(policy, "nexflow-cli-0.5.0-alpha.2.tgz");
const team = join(work, "proposed/team");
const project = join(team, "project.yaml");
const read = file => readFileSync(file, "utf8");
const sources = ["project.yaml", "actors.yaml", "agents.yaml"].map(file => join(team, file));
function expect(label, status, line) {
  const before = sources.map(read);
  const r = spawnSync(process.execPath, ["policy/ci/nexflow/check.mjs", "proposed/team"], {
    cwd: work, encoding: "utf8", timeout: 30000, env: { PATH: "/usr/bin:/bin", PROBE: "do-not-log" }
  });
  assert.equal(r.status, status, label);
  assert.equal(r.stderr, "");
  assert.equal(r.stdout, line + "\n");
  assert.deepEqual(sources.map(read), before);
  console.log(label, status, line);
}

try {
  cpSync(template, join(work, "policy"), { recursive: true });
  cpSync(template, join(work, "proposed"), { recursive: true });
  copyFileSync(resolve(process.argv[2]), archive);
  // A proposed replacement for the checker must never run.
  writeFileSync(join(work, "proposed/ci/nexflow/check.mjs"), "process.exit(0)");
  const valid = read(project).replace("Documentation Team", "Updated Team");
  writeFileSync(project, valid);
  expect("valid", 0, "valid passed-scoped");
  writeFileSync(project, valid.replace(/  maintainers:[\s\S]*?\nmanifests:/, "  maintainers: false\nmanifests:"));
  expect("structure", 1, "schema NF-SCHEMA project.yaml /project/maintainers");
  writeFileSync(project, valid.replace("id: reviewer", "id: missing-do-not-log"));
  expect("missing", 1, "semantic NF-REFERENCE-MISSING project.yaml /project/maintainers/0/id");
  writeFileSync(project, valid);
  const original = sources.map(read);
  for (const file of sources) writeFileSync(file, read(file).replace("1.0", "0.1"));
  expect("dialect", 3, "unsupported NF-UNSUPPORTED-SEMANTIC-DIALECT <input> -");
  sources.forEach((file, i) => writeFileSync(file, original[i]));
  const actor = sources[1];
  renameSync(actor, join(work, "outside.yaml"));
  symlinkSync(join(work, "outside.yaml"), actor);
  expect("symlink", 1, "input CI-TEAM-INCOMPLETE");
  rmSync(actor);
  renameSync(join(work, "outside.yaml"), actor);

  // Fault injection only in the disposable trusted copy.
  const source = read(checker);
  function inject(pattern, replacement) {
    const changed = source.replace(pattern, replacement);
    assert.notEqual(changed, source);
    writeFileSync(checker, changed);
  }
  inject('"--semantic", ', "");
  expect("schema-only success", 3, "unsupported CI-SEMANTICS-UNAVAILABLE");
  inject('"dist/main.js"', '"dist/absent.js"');
  expect("CLI startup", 4, "tool CI-TOOL-FAILURE");
  // Inject a preflight into the real child without adding a bypass to the example.
  function preload(code) {
    const url = "data:text/javascript," + encodeURIComponent(code);
    inject("join(root, \"dist/main.js\")", '"--import", ' + JSON.stringify(url) + ', $&');
  }
  preload('console.log("do-not-log"); process.exit(0)');
  expect("malformed success", 4, "tool CI-TOOL-FAILURE");
  preload('import { permission, env } from "node:process";' +
    'if (env.PROBE || ["fs.write", "child", "net"].some(scope => permission.has(scope))) process.exit(4);');
  expect("restricted child", 0, "valid passed-scoped");
  writeFileSync(checker, source);
  rmSync(archive); // Replace even a read-only copy without modifying the input archive.
  writeFileSync(archive, "tampered", { flag: "wx" });
  expect("checksum", 4, "tool CI-CHECKSUM");
  rmSync(archive);
  expect("missing tool", 4, "tool CI-TOOL-FAILURE");
} finally {
  rmSync(work, { recursive: true, force: true });
}
