import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { version as candidate, versions } from "../../tooling/reference/build.mjs";
import { createReader, parseText } from "../specification/reader.mjs";
import { prepareMigration, restoreMigration } from "../specification/migration.mjs";
import { validateSources } from "../../specification/semantics/javascript.mjs";

const read = file => readFileSync(file, "utf8");
const root = "README.md", guide = "docs/adopter-guide.md", core = "docs/1.0/README.md";
const migration = "docs/1.0/schema-reader-migration.md", matrix = "docs/compatibility-matrix.md";
const quick = "tooling/quick-start/README.md", team = "tooling/quick-start/team";
const minimal = "specification/1.0/examples/minimal";
const repo = "https://github.com/iwizy/NexFlow";
const tag = version => repo + "/releases/tag/v" + version + ")";

// Read objects only. Never run commands from Markdown or load code from an old tag.
function git(...args) {
  try {
    return execFileSync("git", args, { encoding: "utf8", stdio: ["ignore","pipe","pipe"],
      env: { ...process.env, GIT_NO_LAZY_FETCH: "1", GIT_ALLOW_PROTOCOL: "" } });
  } catch {
    throw Error("Missing local Git object " + args.at(-1) + ". Use a full checkout with release tags.");
  }
}
const at = (ref, file) => git("show", ref + ":" + file);
const data = (ref, file) => JSON.parse(at(ref, file));

export function documentationFacts(published) {
  const source = published.find(v => !v.includes("-"));
  const preview = JSON.parse(read("release/0.5-preview/record.json")).candidate.proposedTag.slice(1);
  if (!published.includes(preview)) throw Error("CHANGELOG.md: missing dated package v" + preview);
  const release = "refs/tags/v" + source, packages = "refs/tags/v" + preview;
  const cli = data(packages, "packages/cli/package.json");
  const library = data(packages, "packages/validation/package.json");
  if ([cli, library].some(p => p.version !== preview || p.engines.node !== cli.engines.node ||
      p.engines.npm !== cli.engines.npm)) throw Error("Inconsistent package tag v" + preview);
  const legacy = data(packages, "packages/validation/schema-snapshot.json").specVersion;
  const stable = data(release, "specification/1.0/index.json").authoredSpecVersion;
  const pin = read(quick).match(/quick start now pins\s+\[`[a-f0-9]+`\]\(https:\/\/github\.com\/iwizy\/NexFlow\/commit\/([0-9a-f]{40})\)/u)?.[1];
  if (!pin) throw Error(quick + ": missing full quick-start revision");
  const pinnedVersion = at(pin, "tooling/reference/build.mjs").match(/export const version = "([^"]+)"/u)?.[1];
  const pinnedNode = data(pin, "scripts/build-npm/pins.json").node;
  if (!pinnedVersion || !at(pin, "tooling/quick-start/install.mjs").includes(pinnedNode) ||
      !at(pin, "tooling/reference/main.ts").includes("validateSemantics"))
    throw Error(quick + ": pinned installer must support the semantic exercise");
  return { source, release, revision: git("rev-parse", release+"^{commit}").trim(),
    sourceNode: data(release, "scripts/build-npm/pins.json").node,
    preview, packageNode: cli.engines.node, packageNpm: cli.engines.npm, legacy, stable,
    pin, pinnedVersion, pinnedNode, build: JSON.parse(read("scripts/build-npm/pins.json")) };
}

// Match only the current support claims owned by each page. Dated reviews
// and archived runtime observations describe their own revisions.
export function checkClaims(pages, facts) {
  const {source, revision, sourceNode, preview, packageNode, packageNpm,
    legacy, stable, pinnedVersion, pinnedNode, build} = facts;
  const errors = [];
  function expect(file, label, ...parts) {
    const text = (pages.get(file) ?? "").replaceAll("**","").replaceAll("`","").replace(/\s+/gu," ");
    for (const part of parts) if (!text.includes(part))
      errors.push(file + ": " + label + ' must include "' + part + '"');
  }
  for (const file of [root, guide, core, migration, matrix, "SECURITY.md","CONTRIBUTING.md"]) {
    const lines = pages.get(file)?.split("\n") ?? [];
    for (const [i,line] of lines.entries()) {
      const current = /(?:current|latest) (?:published )?(?:source )?(?:release|milestone)(?: is|:)?\s*[\[*`]*v?(\d+\.\d+\.\d+(?:-[\w.-]+)?)/giu;
      for (const [,version] of line.matchAll(current)) if (version !== source)
        errors.push(file + ":" + (i+1) + ": stale source release v" + version + ", expected v" + source);
    }
  }
  for (const file of [root, matrix, core, migration, "SECURITY.md"])
    expect(file, "published source link", tag(source));
  expect(root, "authored format", "/badge/spec-"+stable+"--accepted-");
  expect(root, "pinned exercise", "Use the local "+pinnedVersion+" candidate.",
    "exactly Node.js "+pinnedNode+",", "In this "+stable+" example",
    "NF-REFERENCE-MISSING", "/project/maintainers/0/id", "passed-scoped (exit 0)");
  expect(root, "released reader", "Published source v"+source+" |",
    "on Node "+sourceNode+". Read "+stable+" or retained "+legacy+".");
  expect(root, "published packages", "Published CLI and library "+preview+" |",
    "on Node "+packageNode+" for "+legacy+" only.");
  expect(root, "branch packages", "Unreleased CLI and library "+candidate+" |",
    "(docs/reference-package-candidate.md) on Node "+build.node+".");
  expect(guide, "released checkout", "v"+source+" source", "Git, Node "+sourceNode+",", "Expect "+revision+",");
  expect(guide, "candidate exercise", "unreleased "+pinnedVersion+" candidate",
    "NF-REFERENCE-MISSING at /project/maintainers/0/id (exit 1)");
  expect(guide, "published support", "require Node "+packageNode+" and accept "+legacy+" only",
    legacy+" repository prototype", 'specVersion: "' + legacy + '"');
  expect(core, "release and reader", "[v"+source+" source release]",
    "includes "+stable+" schemas, a reader for "+legacy+" and "+stable,
    "(../reference-cli-installation.md) reads "+legacy+" only");
  expect(migration, "package boundary", "Published "+preview+" library/CLI", "reject "+stable);
  expect("docs/reference-cli-installation.md", "released packages", "published "+preview+" developer preview",
    tag(preview), "accept "+legacy+" only", "Node "+packageNode+" / npm "+packageNpm);
  expect(quick, "branch installer", "needs Node "+build.node+" on PATH", "isolated npm "+build.npm+" overlay");
  expect("SECURITY.md", "support policy", "["+candidate+" candidate]", tag(preview),
    "CLI and validation packages "+preview+" | Published unsigned",
    'Authored specVersion: "'+stable+'" and legacy "'+legacy+'"');
  expect("CONTRIBUTING.md", "published preview", "[v"+preview+"]("+tag(preview));
  expect("CONTRIBUTING.md", "build prerequisites", "also require Node.js "+build.node+", npm "+build.npm);
  expect(matrix, "tooling support", "Tooling candidate "+candidate+"]",
    "single-dialect assemblies of "+versions.join(" or ")+".",
    "Published package support below stays at "+legacy+".",
    "Published offline-installable "+preview+" developer preview",
    "Published "+preview.split("-")[1]+" rejects "+stable+". [Local "+candidate.split("-")[1]+"]",
    "Published bounded "+preview+",", "reference CLI: published "+preview+";");
  expect("tooling/reference/README.md", "candidate package", candidate+" candidate",
    "Node "+build.node, "npm "+build.npm);
  expect("docs/1.0/schema-reader-migration.md", "reader dialects", "registries accept "+legacy+" and "+stable);
  return errors;
}

// The recipes are ordered by guide. Only known arguments are accepted.
// A typo must fail here instead of turning a Markdown edit into shell input.
export function checkCommands(pages, {source,pin,stable,legacy}) {
  const local = "./node_modules/.bin/nexflow validate ";
  const semantic = local + "--semantic --root team";
  const reader = "node scripts/specification/cli.mjs ";
  const project = " --root " + minimal + " --project project.yaml";
  const prototype = "node scripts/cli-prototype.mjs ";
  const trio = path => ["validate","inspect","graph"].map(op => prototype+op+" --root "+path);
  const recipes = new Map([
    [root, ["git clone "+repo+".git", "git -C NexFlow checkout --detach "+pin,
      "node NexFlow/tooling/quick-start/install.mjs", "cd nexflow-demo", semantic, semantic]],
    [guide, [local+"--root team", semantic,
      "git clone --branch v"+source+" --single-branch "+repo+".git", "cd NexFlow", "git rev-parse HEAD",
      "node scripts/build-npm/provision.mjs --out ../tools",
      "node ../tools/npm/bin/npm-cli.js ci --ignore-scripts --no-audit --no-fund --update-notifier=false",
      reader+"validate"+project, ...trio("examples/minimal-team"), "mkdir ../my-team",
      prototype+'init --root ../my-team --id my-team --name "My Team"',
      ...trio("../my-team"), ...trio("../my-team"), prototype+"validate --root ../my-team --format json"]],
    [core, []],
    [migration, [reader+"validate"+project, reader+"inspect"+project, "node scripts/specification-smoke.mjs",
      reader+"migrate --root old-project --project project.yaml --output migration.json",
      reader+"rollback --record migration.json --output restored-project"]]
  ]);
  const errors = [];
  for (const [file,expected] of recipes) {
    const markdown = pages.get(file) ?? "";
    const commands = [];
    for (const block of markdown.matchAll(/^```(?:sh|bash|shell)\s*\n([\s\S]*?)^```\s*$/gmu)) {
      const first = markdown.slice(0,block.index).split("\n").length + 1;
      for (const [i,line] of block[1].split("\n").entries()) {
        if (line.trim() && !line.trim().startsWith("#")) commands.push({line:first+i, text:line.trim()});
      }
    }
    const mismatch = expected.findIndex((command,i) => commands[i]?.text !== command);
    const i = mismatch < 0 ? expected.length : mismatch;
    if (i < expected.length || i < commands.length) {
      const want = expected[i];
      const reason = want?.includes("--semantic") ? "semantic validation requires the local "+stable+" project"
        : want?.startsWith(prototype) ? "the repository prototype reads "+legacy
        : want?.startsWith(reader) ? "use the documented reader arguments and migration profile"
        : "command outside the documented recipe";
      errors.push(file + ":" + (commands[i]?.line ?? "end") + ": " + reason +
        (want ? ", expected " + want : ""));
    }
  }
  return errors;
}

export function checkExamples(pages, {legacy,stable,pin,release}) {
  const errors = [];
  const reader = createReader();
  const example = pages.get(root)?.match(/^## Legacy Manifest Example · 0\.1\s+```yaml\r?\n([\s\S]*?)^```/mu)?.[1];
  const sample = parseText(example).value;
  if (sample?.specVersion !== legacy || sample.kind !== "ActorSet" ||
      !reader.readSources([{source:"actors.yaml",text:example}], {assembly:false}).schemaValid)
    errors.push(root + ": legacy ActorSet example must validate as "+legacy);

  for (const file of [root, guide, core, migration]) {
    const markdown = pages.get(file) ?? "";
    for (const block of markdown.matchAll(/^```(?:yaml|yml)\r?\n([\s\S]*?)^```/gmu)) {
      if (file === root && block[1] === example) continue;
      const result = reader.readSources([{source:"example.yaml",text:block[1]}], {assembly:false});
      if (!result.schemaValid)
        errors.push(file + ":" + markdown.slice(0,block.index).split("\n").length + ": invalid manifest example");
    }
  }

  function load(dir, files, dialect, ref) {
    const sources = files.map(source => {
      const file = dir+"/"+source;
      const text = read(file);
      if (ref && text !== at(ref,file)) errors.push(file+": example differs from documented revision "+ref);
      if (parseText(text).value?.specVersion !== dialect) errors.push(file+": expected dialect "+dialect);
      return {source, text};
    });
    if (!reader.readSources(sources).schemaValid) errors.push(dir+"/project.yaml: invalid example assembly");
    return sources;
  }
  const three = ["project.yaml","agents.yaml","actors.yaml"];
  load("examples/minimal-team",three,legacy);
  const current = load(minimal,three.slice(0,2),stable,release);
  const valid = load(team,three,stable,pin);
  const broken = valid.map(item => item.source !== "project.yaml" ? item :
    {...item, text:item.text.replace("id: reviewer","id: missing-reviewer")});
  const result = validateSources(broken);
  if (validateSources(valid).semantic !== "passed-scoped" || !reader.readSources(broken).schemaValid ||
      result.semantic !== "failed" || !result.diagnostics.some(d => d.code === "NF-REFERENCE-MISSING" &&
        d.source === "project.yaml" && d.path === "/project/maintainers/0/id"))
    errors.push(root+" and "+guide+": expected a semantic-only failure at /project/maintainers/0/id");

  const original = JSON.parse(read("fixtures/specification/1.0/migration.json")).sources;
  const record = prepareMigration(original);
  if (record.status !== "prepared" || record.files.some(row =>
      current.find(item => item.source === row.source)?.text !== Buffer.from(row.targetBase64,"base64").toString()) ||
      JSON.stringify(restoreMigration(record).sources) !== JSON.stringify(original))
    errors.push(migration+": expected an exact minimal migration and rollback");
  return errors;
}
