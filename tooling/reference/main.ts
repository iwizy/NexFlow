#!/usr/bin/env node
import { readFileSync } from "node:fs";
import type { Diagnostic, Kind, ValidationResult, SemanticResult } from "@nexflow/validation";
import { assemble, failure, renderAssembly, type Assembly } from "./agent-assembly.js";
import { graphInspection } from "./graph.js";
import { parseArguments, type Arguments } from "./arguments.js";
import { identity, versions, formatVersion } from "./candidate.js";
import { asciiJson, textOutput, diagnostic, envelope, ordered, usage, type Envelope } from "./output.js";

const unsupported = new Set(["NF-DISCOVERY-UNSUPPORTED-VERSION", "NF-DISCOVERY-UNSUPPORTED-KIND", "NF-DISCOVERY-UNSUPPORTED-HINT"]);
const notice = "Unreleased validation-only preview. No execution is authorized; init is deferred.";
function fail(value: Envelope, code: string, exit: number): Envelope {
  return { ...value, success: false, exitCode: exit, diagnostics: [diagnostic(code)], result: null };
}
function normalized(issues: Diagnostic[]): Diagnostic[] {
  return issues.map(d => d.code === "NEXFLOW-VALIDATION-INTERNAL" ? diagnostic("NEXFLOW-CLI-INTERNAL")
    : d.code === "NEXFLOW-VALIDATION-INSPECTION-LIMIT" ? diagnostic("NEXFLOW-CLI-LIMIT") : d);
}
function inputFailure(value: Envelope, issues: Diagnostic[], truncated = false): Envelope {
  const diagnostics = ordered(normalized(issues));
  const internal = diagnostics.some(d=>d.code === "NEXFLOW-CLI-INTERNAL");
  const onlyUnsupported = diagnostics.length > 0 && diagnostics.every(d=>unsupported.has(d.code));
  return { ...value, exitCode: internal ? 4 : onlyUnsupported ? 3 : 1,
    diagnostics: diagnostics.slice(0,200), truncated: truncated || diagnostics.length > 200, result: null };
}
function libraryChecks(value: Envelope, result: ValidationResult): Envelope {
  return { ...value, checks: { ...result.checks } };
}
type Output = Envelope | (Omit<Envelope, "checks"> & Pick<SemanticResult, "checks" | "semanticContract" | "unsupported">);

// Respect consumed option values, including files literally named --semantic.
function options(argv: readonly string[]) {
  const tokens: string[] = [];
  const assembly = argv[0] === "assembly";
  const agents: string[] = [];
  let flags = 0;
  for (let i = 0; i < argv.length; i++) {
    if (assembly && i === 0) { tokens.push("inspect"); continue; }
    if (assembly && (argv[i] === "--agent" || argv[i].startsWith("--agent="))) {
      agents.push(argv[i] === "--agent" ? argv[++i] ?? "" : argv[i].slice(8));
      continue;
    }
    if (argv[i] === "--semantic") { flags++; continue; }
    tokens.push(argv[i]);
    if (["--root", "--file", "--project", "--format"].includes(argv[i]) && i + 1 < argv.length) tokens.push(argv[++i]);
  }
  const args = parseArguments(tokens);
  if (flags && (flags !== 1 || argv[0] !== "validate" || args.command !== "validate")) args.valid = false;
  if (assembly && (args.command !== "inspect" || agents.length !== 1 || agents[0].length > 128 ||
      !/^[a-z][a-z0-9]*(?:[-_][a-z0-9]+)*$/u.test(agents[0]))) args.valid = false;
  return { args, semantic: flags === 1, agent: agents[0] };
}

async function evaluate(argv: readonly string[]): Promise<{ format: Arguments["format"]; value: Output | Assembly }> {
  const { args, semantic, agent } = options(argv);
  let value = envelope(args.command, identity);
  if (!args.valid) return { format: args.format, value: fail(value,"NEXFLOW-CLI-USAGE",2) };
  try {
    // Fixed installed-code metadata only. No workspace access occurs before setup checks.
    const metadata = JSON.parse(readFileSync(new URL("../package.json",import.meta.url),"utf8"));
    if (metadata.name !== identity.name || typeof metadata.version !== "string" || !/^\d+\.\d+\.\d+(?:-[a-z0-9.-]+)?$/u.test(metadata.version)) throw new Error();
    value.tool = { name: identity.name, version: metadata.version };
    if (metadata.version !== identity.version || process.versions.node !== "26.15.0") throw new Error();
    if (args.command === "help" || args.command === "version") {
      return { format: args.format, value: { ...value, success: true, exitCode: 0, result: args.command === "help"
        ? { topic: "help", subject: args.subject, usage: usage.map(line => line.replace("validate --root", "validate [--semantic] --root")), commands: ["validate","inspect","graph"], unsupportedCommands: ["init","discover","run"], notice }
        : { topic: "version", version: metadata.version, requiredLibraryApiVersion: "validation-api-v1-preview", notice } } };
    }
    const libraryEntry = import.meta.resolve("@nexflow/validation");
    const libraryMetadata = JSON.parse(readFileSync(new URL("../package.json",libraryEntry),"utf8"));
    if (libraryMetadata.name !== "@nexflow/validation" || libraryMetadata.version !== metadata.version) throw new Error();
    const library = await import("@nexflow/validation");
    if (library.apiVersion !== "validation-api-v1-preview" || versions.some(v => library.schemaSnapshots[v].specVersion !== v)) throw new Error();
    const { readWorkspace } = await import("./workspace.js");
    const selection = readWorkspace({ root: args.root, ...(args.project === undefined ? {} : { project: args.project }), ...(args.files === undefined ? {} : { files: args.files }) });
    value.inputMode = selection.mode;
    if (selection.diagnostics.length) {
      let issues = selection.diagnostics;
      // A missing Project caused solely by rejected kind/dialect is not a second,
      // independent invalid-input diagnosis. Mixed real input errors still win.
      if (issues.some(d=>unsupported.has(d.code)) && issues.every(d=>unsupported.has(d.code)||d.code==="NF-DISCOVERY-NO-PROJECT")) {
        issues = issues.filter(d=>d.code!=="NF-DISCOVERY-NO-PROJECT");
      }
      return { format: args.format, value: inputFailure({ ...value, checks: { ...value.checks, discovery: "failed" } },issues) };
    }
    const validator = library.createValidator();
    if (agent) {
      const checked = validator.validateSemantics(selection.documents);
      return { format: args.format, value: assemble(selection.documents, agent, checked) };
    }
    if (semantic) {
      const checked = validator.validateSemantics(selection.documents);
      if (checked.checks.semantic === "not-run") {
        return { format: args.format, value: inputFailure({ ...value, checks: { ...checked.checks, semantic: "not-run" } },
          checked.diagnostics, checked.truncated) };
      }
      return { format: args.format, value: {
        ...value, checks: checked.checks, semanticContract: checked.semanticContract, unsupported: checked.unsupported,
        diagnostics: checked.diagnostics, truncated: checked.truncated, success: checked.valid,
        exitCode: checked.valid ? 0 : checked.status === "unsupported" ? 3 : 1,
        result: checked.result && { documentCount: checked.result.documentCount,
          documents: checked.result.documents.map(d => ({file:d.file,kind:d.kind as Kind})) },
      } };
    }
    const checked = args.command === "validate" ? validator.validateDocuments(selection.documents) : validator.inspectDocuments(selection.documents);
    value = libraryChecks(value,checked);
    if (!checked.valid) {
      let issues=checked.diagnostics;
      // The library bounds its aggregate diagnostics before returning them.
      // Recover each file's bounded prefix when needed, so the CLI can apply
      // its Unicode code-point ordering before the global 200-item limit.
      // Within one file the schema's safe pointer/keyword fields are ASCII.
      if(checked.truncated && checked.checks.schema==="failed") {
        issues=selection.documents.flatMap(d=>validator.validateManifest(d.value,d.file).diagnostics);
      }
      return { format: args.format, value: inputFailure(value,issues,checked.truncated) };
    }
    if (!checked.result) throw new Error();
    value.result = { documentCount: checked.result.documentCount, documents: checked.result.documents.map(d=>({file:d.file,kind:d.kind as Kind})) };
    if (args.command !== "validate" && !checked.result.inspection) throw new Error();
    if (args.command === "inspect") value.result.inspection = checked.result.inspection;
    if (args.command === "graph") {
      if (!checked.result.inspection) throw new Error();
      value.checks.projection = "failed";
      value.result.graph = graphInspection(checked.result.inspection);
      value.checks.projection = "passed";
    }
    return { format: args.format, value: { ...value, success: true, exitCode: 0 } };
  } catch { return { format: args.format, value: fail(value,"NEXFLOW-CLI-INTERNAL",4) }; }
}

function render(value: Output): string {
  if (!("semanticContract" in value)) return textOutput(value);
  return [
    "NexFlow validate --semantic: " + value.checks.semantic + " (exit " + value.exitCode + ").",
    ...value.diagnostics.map(d => [d.code, d.message, asciiJson(d.file), asciiJson(d.path)].join(" ")),
    ...(value.truncated ? ["Additional issues omitted."] : []),
    "Static declarations only. No execution is authorized.",
  ].join("\n") + "\n";
}

const argv = process.argv.slice(2);
const { value, format } = await evaluate(argv);
if (argv[0] === "assembly") {
  const report = "blockers" in value ? value : failure(value.exitCode, value.diagnostics, value.truncated);
  process.stdout.write(format === "json" ? asciiJson(report) + "\n" : renderAssembly(report));
  process.exitCode = report.exitCode;
} else if (!("blockers" in value)) {
  const output = { ...value, formatVersion, supportedSpecVersions: versions };
  process.stdout.write(format === "json" ? asciiJson(output) + "\n" : render(value));
  process.exitCode = value.exitCode;
}
