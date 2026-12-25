// Trusted base only. Never resolve a tool or configuration from the PR.
import { createHash } from "node:crypto";
import { execFileSync, spawnSync } from "node:child_process";
import { lstatSync, mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const version = "0.5.0-alpha.2";
const revision = "b558dff2aa83c6f1d646c71b01fea3c9578f3510";
const sha256 = "ec37a70a5cbe07cfff0d84ec20ebf0b9b2e54b96626560d7379830b515053273";
const files = { "actors.yaml": "ActorSet", "agents.yaml": "AgentSet", "project.yaml": "Project" };
const failure = [4, "tool CI-TOOL-FAILURE"];
const unavailable = [3, "unsupported CI-SEMANTICS-UNAVAILABLE"];

function diagnostic(group, d) {
  // Avoid raw output, user-supplied names, message text and workflow commands.
  const file = Object.hasOwn(files, d.file) ? d.file : "<input>";
  const pointer = /^\/(?:project|actors|agents)(?:\/(?:maintainers|id|kind|displayName|agentRef|role|[0-9]{1,4})){0,6}$/.test(d.path)
    ? d.path : "-";
  return group + " " + d.code + " " + file + " " + pointer;
}

function classify(run) {
  if (run.error || run.signal || run.stderr.length || ![0, 1, 3].includes(run.status)) return failure;
  const r = JSON.parse(run.stdout);
  const c = r.checks;
  if (r.command !== "validate" || r.formatVersion !== "0.5-preview.2" ||
      r.tool?.name !== "@nexflow/cli" || r.tool.version !== version ||
      r.exitCode !== run.status || r.success !== (run.status === 0) ||
      r.executionAuthorized !== false || c.runtime !== "not-run" ||
      !Array.isArray(r.diagnostics)) return failure;
  if (run.status !== 0) {
    const d = r.diagnostics.find(d => d.severity === "error");
    if (!d || !/^NF-[A-Z0-9-]{1,64}$/.test(d.code)) return failure;
    if (run.status === 3) return [3, diagnostic("unsupported", d)];
    const stage = c.schema === "failed" ? "schema" : c.semantic === "failed" ? "semantic" : "input";
    return [1, diagnostic(stage, d)];
  }
  if (c.discovery !== "passed" || c.schema !== "passed" || r.truncated !== false ||
      r.diagnostics.length) return failure;
  if (r.semanticContract !== "semantic-preview.1" || c.semantic !== "passed-scoped" ||
      !Array.isArray(r.unsupported) || r.unsupported.length) return unavailable;
  // A removed ActorSet can change the interpretation of a maintainer.
  const docs = r.result?.documents;
  if (!Array.isArray(docs) || docs.length !== 3 ||
      !Object.entries(files).every(([file, kind]) => docs.some(d => d.file === file && d.kind === kind)))
    return [1, "input CI-TEAM-INCOMPLETE"];
  return [0, "valid passed-scoped"];
}

function check(work) {
  if (process.versions.node !== "26.15.0" || process.argv.length !== 3) return failure;
  const archive = readFileSync(new URL("./nexflow-cli-" + version + ".tgz", import.meta.url));
  if (createHash("sha256").update(archive).digest("hex") !== sha256) return [4, "tool CI-CHECKSUM"];
  const team = resolve(process.argv[2]);
  if (!lstatSync(team, { throwIfNoEntry: false })?.isDirectory() || readdirSync(team).length !== 3 ||
      !Object.keys(files).every(name => lstatSync(join(team, name), { throwIfNoEntry: false })?.isFile()))
    return [1, "input CI-TEAM-INCOMPLETE"];
  execFileSync("/usr/bin/tar", ["-xzf", "-", "-C", work], {
    input: archive, stdio: ["pipe", "ignore", "pipe"], env: { PATH: "/usr/bin:/bin" }, timeout: 10000
  });
  const root = join(work, "package");
  if (JSON.parse(readFileSync(join(root, "build-info.json"))).sourceRevision !== revision) return failure;
  return classify(spawnSync(process.execPath, [
    "--permission", "--allow-fs-read=*", join(root, "dist/main.js"),
    "validate", "--semantic", "--root", team, "--format", "json"
  ], { cwd: work, env: {}, encoding: "utf8", timeout: 15000, killSignal: "SIGKILL", maxBuffer: 512 * 1024 }));
}

let outcome = failure;
try {
  const work = mkdtempSync(join(tmpdir(), "declarations-"));
  try { outcome = check(work); }
  finally { rmSync(work, { recursive: true, force: true }); }
} catch { outcome = failure; }
console.log(outcome[1]);
process.exitCode = outcome[0];
