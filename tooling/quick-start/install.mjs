// Build the local candidate in a fresh clone and install only into a new sibling.
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { copyFileSync, lstatSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { provisionBuildNpm } from "../../scripts/build-npm/provision.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
const demo = path.resolve(root, "../nexflow-demo");
const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();

assert.equal(process.versions.node, "26.15.0", "Use Node 26.15.0 for the candidate");
assert.equal(git("status", "--porcelain"), "", "Start with a clean clone");
const revision = git("rev-parse", "HEAD");
for (const dir of ["node_modules", "packages/validation/node_modules"]) {
  assert(!lstatSync(path.join(root, dir), { throwIfNoEntry: false }), "Use a fresh clone without dependencies");
}
mkdirSync(demo, { mode: 0o700 });
console.log("Building the local candidate from", revision);
const { cli } = await provisionBuildNpm(path.join(demo, "tools"));
const env = { ...process.env, npm_execpath: cli, npm_config_cache: path.join(demo, "build-cache") };
const run = (cwd, ...args) => execFileSync(process.execPath, args, { cwd, env, stdio: "inherit" });
const flags = ["--ignore-scripts", "--no-audit", "--no-fund", "--update-notifier=false"];
run(root, cli, "ci", ...flags);
run(root, cli, "ci", "--prefix", "packages/validation", ...flags);

const archives = path.join(demo, "archives");
run(root, "scripts/reference-packages.mjs", "--out", archives);
const sha256 = file => createHash("sha256").update(readFileSync(file)).digest("hex");
const provenance = JSON.parse(readFileSync(path.join(archives, "PROVENANCE.json")));
assert.equal(provenance.sourceRevision, revision);
const archive = "nexflow-cli-0.5.0-alpha.2.tgz";
const file = path.join(archives, archive);
const digest = sha256(file);
assert.equal(digest, provenance.artifacts.find(a => a.file === archive)?.sha256);
const sums = readFileSync(path.join(archives, "SHA256SUMS"), "utf8").split("\n");
assert(sums.includes(digest + "  " + archive));
writeFileSync(path.join(demo, "package.json"), '{"private":true}\n', { flag: "wx" });
run(demo, cli, "install", "--prefix", demo, "--offline", "--cache", path.join(demo, "install-cache"), ...flags, file);
run(demo, "node_modules/@nexflow/cli/verify-package.mjs");
mkdirSync(path.join(demo, "team"));
for (const name of ["project.yaml", "actors.yaml", "agents.yaml"]) {
  copyFileSync(new URL("team/" + name, import.meta.url), path.join(demo, "team", name));
}
console.log("Ready in nexflow-demo. Run ./node_modules/.bin/nexflow validate --semantic --root team");
