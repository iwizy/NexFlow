// Exercise the committed first-run instructions without touching a developer's install.
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const source = fileURLToPath(new URL("../../", import.meta.url));
const sha = execFileSync("git", ["rev-parse", "HEAD"], { cwd: source, encoding: "utf8" }).trim();
const cwd = mkdtempSync(path.join(tmpdir(), "nexflow-start-"));
const demo = path.join(cwd, "nexflow-demo");
const project = path.join(demo, "team/project.yaml");
const installer = "NexFlow/tooling/quick-start/install.mjs";
const opts = { cwd, stdio: "inherit" };

function validate(semantic, expected) {
  const args = ["validate", ...(semantic ? ["--semantic"] : []), "--root", "team"];
  const before = readFileSync(project, "utf8");
  const result = spawnSync("./node_modules/.bin/nexflow", args, { cwd: demo, encoding: "utf8" });
  if (result.error) throw result.error;
  const output = result.stdout + result.stderr;
  console.log(output.trim());
  assert.equal(result.status, expected);
  assert.equal(readFileSync(project, "utf8"), before);
  if (expected === 1) {
    assert.match(output, /NF-REFERENCE-MISSING.*"project.yaml".*"\/project\/maintainers\/0\/id"/u);
  } else if (semantic) {
    assert.match(output, /passed-scoped/u);
  }
}

try {
  const start = performance.now();
  execFileSync("git", ["clone", "--no-checkout", "--no-hardlinks", source, "NexFlow"], opts);
  execFileSync("git", ["-C", "NexFlow", "checkout", "--detach", sha], opts);
  const cloned = performance.now();
  execFileSync(process.execPath, [installer], opts);
  const installed = performance.now();
  const valid = readFileSync(project, "utf8");
  const broken = valid.replace("id: reviewer", "id: missing-reviewer");
  assert.notEqual(valid, broken);
  validate(true, 0);
  writeFileSync(project, broken);
  validate(true, 1);
  writeFileSync(project, valid);
  validate(true, 0);
  const done = performance.now();
  console.log(JSON.stringify({ sha, cloneMs: cloned - start, installMs: installed - cloned,
    exerciseMs: done - installed, totalMs: done - start }));
  writeFileSync(project, broken);
  validate(false, 0);
  const repeat = spawnSync(process.execPath, [installer], { cwd, encoding: "utf8" });
  assert.equal(repeat.status, 1);
  assert.match(repeat.stderr, /fresh clone/u);
  assert.equal(readFileSync(project, "utf8"), broken);
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
