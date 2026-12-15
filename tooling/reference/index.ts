import { evaluateDeclarations } from "./semantic-engine.js";
import { checkAssociation as associate, projectSources as hints } from "./assembly.js";
import { diagnostic, orderedDiagnostics, safeLocator } from "./diagnostics.js";
import { inspect, InspectionLimit } from "./inspection.js";
import { knownKind, object, type Diagnostic, type Inspection, type Json, type Manifest } from "./model.js";
import { SchemaEngine, repositorySchemas } from "./schema.js";
import { snapshot, stableSnapshot, stableValues } from "./schema-data.js";

import type { ParsedYaml } from "./yaml.js";
import { parseAllDocuments, isAlias, visit } from "yaml";
export type { Diagnostic, Discovery, Inspection, InspectionRow, Json, Kind, Manifest } from "./model.js";

export const apiVersion = "validation-api-v1-preview";
export const schemaSnapshot = Object.freeze({
  ...snapshot,
  schemas: Object.freeze(snapshot.schemas.map(entry => Object.freeze({ ...entry }))),
});
export const schemaSnapshots = Object.freeze({
  "0.1": schemaSnapshot,
  "1.0": Object.freeze({
    ...stableSnapshot,
    schemas: Object.freeze(stableSnapshot.schemas.map(entry => Object.freeze({ ...entry }))),
  }),
});
function supported(version: unknown): version is keyof typeof schemaSnapshots {
  return version === "0.1" || version === "1.0";
}
export interface ValidationResult {
  apiVersion: typeof apiVersion;
  valid: boolean;
  status: "valid" | "invalid" | "unsupported" | "error";
  diagnostics: Diagnostic[];
  truncated: boolean;
  executionAuthorized: false;
  checks: {
    discovery: "not-run" | "passed" | "failed";
    schema: "not-run" | "passed" | "failed";
    projection: "not-run" | "passed" | "failed";
    semantic: "not-run"; coreProfile: "not-run"; extensionProfiles: "not-run"; runtime: "not-run";
  };
  result: null | { documentCount: number; documents: { file: string; kind: string }[]; inspection?: Inspection };
}

export interface SemanticResult extends Omit<ValidationResult, "checks"> {
  semanticContract: "semantic-preview.1";
  checks: Omit<ValidationResult["checks"], "semantic"> & {
    semantic: "not-run" | "passed-scoped" | "failed" | "unsupported";
  };
  unsupported: Diagnostic[];
}

const reasons: Record<string, string> = {
  "NF-REFERENCE-MISSING": "No declaration matches this reference in its required namespace and scope.",
  "NF-REFERENCE-AMBIGUOUS": "Multiple declarations match this reference.",
  "NF-REFERENCE-SCOPE": "The declared reference scope is invalid.",
  "NF-REFERENCE-KIND-OR-SCOPE": "The target kind or scope is invalid for this field.",
  "NF-DUPLICATE-IDENTITY": "An identity is repeated in the same namespace and scope.",
  "NF-GRAPH-CYCLE": "The declared graph contains a cycle.",
  "NF-UNSUPPORTED-SEMANTIC-DIALECT": "Static semantic validation requires a 1.0 assembly.",
  "NF-UNSUPPORTED-PROMPT-TARGET": "Prompt target resolution is unspecified.",
  "NF-UNSUPPORTED-LEGACY-GATE-BINDING": "Scalar gate hints do not establish a binding.",
  "NF-UNSUPPORTED-SCOPED-ACTIVATION": "Scoped active selection is unspecified.",
  "NF-UNSUPPORTED-COMPONENT-REVIEW": "The required component review has no adopted status grammar.",
};

// Reject accessors, cycles, unusual prototypes and unbounded data before cloning
// or passing a JavaScript caller's values to schema or projection code.
function compatible(value: unknown, maxDepth = 100): value is Json {
  const active = new Set<object>(); let nodes = 0, characters = 0;
  const visit = (item: unknown, depth: number): boolean => {
    if (++nodes > 10000 || depth > maxDepth) return false;
    if (typeof item === "string") { characters += item.length; return characters <= 1024 * 1024; }
    if (item === null || typeof item === "boolean") return true;
    if (typeof item === "number") return Number.isFinite(item);
    if (!item || typeof item !== "object" || active.has(item) || Object.getOwnPropertySymbols(item).length) return false;
    if (Array.isArray(item) && (item.length > 10000 || Object.keys(item).length !== item.length)) return false;
    if (!Array.isArray(item) && ![Object.prototype, null].includes(Object.getPrototypeOf(item))) return false;
    active.add(item);
    for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(item))) {
      if (Array.isArray(item) && key === "length") continue;
      characters += key.length; if (characters > 1024 * 1024) return false;
      if (!descriptor.enumerable || !Object.hasOwn(descriptor, "value") || !visit(descriptor.value, depth + 1)) return false;
    }
    active.delete(item); return true;
  };
  try { return visit(value, 0); } catch { return false; }
}
function usableDocuments(value: unknown): value is Manifest[] {
  return Array.isArray(value) && value.length <= 128 && compatible(value)
    && value.every(d => {
      const row = object(d);
      return typeof row.file === "string" && safeLocator(row.file) !== "<redacted-source>"
        && /\.ya?ml$/u.test(row.file) && knownKind(row.kind) && object(row.value).kind === row.kind;
    });
}
export function parseYaml(text: string): ParsedYaml {
  const invalid = { valid: false, value: null, category: "syntax" };
  if (typeof text !== "string" || new TextEncoder().encode(text).length > 1024 * 1024) return invalid;
  try {
    const docs = parseAllDocuments(text, { version: "1.2", uniqueKeys: true, stringKeys: true, logLevel: "silent" });
    if (docs.length !== 1) return invalid;
    const doc = docs[0];
    if (doc.errors.length || doc.warnings.length) {
      return doc.errors.some(e => e.code === "DUPLICATE_KEY") ? { ...invalid, category: "duplicate-key" } : invalid;
    }
    let alias = false;
    visit(doc, (_, node) => { if (isAlias(node)) alias = true; });
    const value: unknown = doc.toJS({ maxAliasCount: 100 });
    const stable = object(value).specVersion === "1.0";
    if ((stable && alias) || !compatible(value, stable ? 80 : 100)) return invalid;
    return { valid: true, value, category: null };
  } catch { return invalid; }
}

export function parseSource(file: string, text: string, expected?: Manifest["kind"]): { document?: Manifest; diagnostics: Diagnostic[] } {
  if (typeof file !== "string" || safeLocator(file) === "<redacted-source>" || !/\.ya?ml$/u.test(file)) {
    return { diagnostics: [diagnostic("NF-DISCOVERY-OUTSIDE-ROOT")] };
  }
  const parsed = parseYaml(text);
  if (!parsed.valid || !parsed.value || Array.isArray(parsed.value) || typeof parsed.value !== "object") {
    return { diagnostics: [diagnostic("NF-DISCOVERY-UNSAFE-SOURCE", file)] };
  }
  const value = parsed.value;
  if (!supported(value.specVersion)) return { diagnostics: [diagnostic("NF-DISCOVERY-UNSUPPORTED-VERSION", file)] };
  if (!knownKind(value.kind)) return { diagnostics: [diagnostic("NF-DISCOVERY-UNSUPPORTED-KIND", file)] };
  if (expected && value.kind !== expected) return { diagnostics: [diagnostic("NF-DISCOVERY-KIND-MISMATCH", file)] };
  return { document: { file, kind: value.kind, value }, diagnostics: [] };
}
export function projectSources(project: Manifest): ReturnType<typeof hints> {
  if (!usableDocuments([project]) || project.kind !== "Project") return { sources: [], diagnostics: [diagnostic("NF-DISCOVERY-UNSAFE-SOURCE")] };
  return hints(structuredClone(project));
}
export function checkAssociation(documents: Manifest[]): Diagnostic[] {
  if (!usableDocuments(documents)) return [diagnostic("NF-DISCOVERY-UNSAFE-SOURCE")];
  return association(structuredClone(documents));
}

function association(documents: Manifest[]): Diagnostic[] {
  const unknown = documents.find(d => !supported(d.value.specVersion));
  if (unknown) return [diagnostic("NF-DISCOVERY-UNSUPPORTED-VERSION", unknown.file)];
  if (new Set(documents.map(d => d.value.specVersion)).size > 1) return [diagnostic("NF-DISCOVERY-MIXED-VERSIONS")];
  const errors = associate(documents);
  if (errors.length || documents[0]?.value.specVersion !== "1.0") return errors;
  if (!documents.some(d => d.kind === "ActorSet" || d.kind === "AgentSet")) {
    errors.push(diagnostic("NF-DISCOVERY-MISSING-PARTICIPANTS"));
  }
  const project = documents.find(d => d.kind === "Project")!;
  const plan = hints(project);
  errors.push(...plan.diagnostics);
  for (const hint of plan.sources) {
    const file = documents.find(d => d.file === hint.file);
    if (!file) errors.push(diagnostic("NF-DISCOVERY-MISSING-SOURCE", hint.file));
    else if (file.kind !== hint.kind) errors.push(diagnostic("NF-DISCOVERY-KIND-MISMATCH", hint.file));
  }
  return orderedDiagnostics(errors);
}
function result(issues: Diagnostic[], checks: Partial<ValidationResult["checks"]> = {}, data: ValidationResult["result"] = null): ValidationResult {
  const sorted = orderedDiagnostics(issues);
  const unsupported = new Set(["NF-DISCOVERY-UNSUPPORTED-VERSION", "NF-DISCOVERY-UNSUPPORTED-KIND", "NF-DISCOVERY-UNSUPPORTED-HINT"]);
  const status = !issues.length ? "valid" : issues.some(d => d.code === "NEXFLOW-VALIDATION-INTERNAL") ? "error"
    : issues.every(d => unsupported.has(d.code)) ? "unsupported" : "invalid";
  return { apiVersion, valid: status === "valid", status, diagnostics: sorted.slice(0, 200), truncated: sorted.length > 200,
    executionAuthorized: false, checks: { discovery: "not-run", schema: "not-run", projection: "not-run",
      semantic: "not-run", coreProfile: "not-run", extensionProfiles: "not-run", runtime: "not-run", ...checks },
    result: issues.length ? null : data };
}

export function createValidator(): {
  validateManifest(value: unknown, file?: string): ValidationResult;
  validateDocuments(documents: readonly Manifest[]): ValidationResult;
  inspectDocuments(documents: readonly Manifest[]): ValidationResult;
  validateSemantics(documents: readonly Manifest[]): SemanticResult;
} {
  // Schema data is embedded during the reproducible build, never loaded from a
  // caller path or fetched using an identifier. Nothing compiles at module import.
  const schemas = { "0.1": repositorySchemas(), "1.0": new SchemaEngine(stableValues) };
  function validateManifest(value: unknown, file = "<input>"): ValidationResult {
    if (!compatible(value) || !value || typeof value !== "object" || Array.isArray(value)
      || typeof file !== "string" || (file !== "<input>" && safeLocator(file) === "<redacted-source>")) return result([diagnostic("NF-DISCOVERY-UNSAFE-SOURCE")]);
    const document = structuredClone(value);
    if (!supported(document.specVersion)) return result([diagnostic("NF-DISCOVERY-UNSUPPORTED-VERSION", file)]);
    if (!knownKind(document.kind)) return result([diagnostic("NF-DISCOVERY-UNSUPPORTED-KIND", file)]);
    try {
      const issues = schemas[document.specVersion].validate({ file, kind: document.kind, value: document });
      return result(issues, { schema: issues.length ? "failed" : "passed" });
    } catch { return result([diagnostic("NEXFLOW-VALIDATION-INTERNAL", null)]); }
  }
  function validateDocuments(documents: readonly Manifest[]): ValidationResult {
    if (!usableDocuments(documents)) return result([diagnostic("NF-DISCOVERY-UNSAFE-SOURCE")], { discovery: "failed" });
    const copy = structuredClone(documents);
    const seen = new Set<string>();
    for (const document of copy) {
      if (seen.has(document.file)) return result([diagnostic("NF-DISCOVERY-DUPLICATE-SOURCE", document.file)], { discovery: "failed" });
      seen.add(document.file);
    }
    const errors = association(copy);
    if (errors.length) return result(errors, { discovery: "failed" });
    try {
      const version = copy[0].value.specVersion;
      if (!supported(version)) return result([diagnostic("NF-DISCOVERY-UNSUPPORTED-VERSION")]);
      const registry = schemas[version];
      const issues = copy.flatMap(document => registry.validate(document));
      return result(issues, { discovery: "passed", schema: issues.length ? "failed" : "passed" }, {
        documentCount: copy.length, documents: copy.map(({ file, kind }) => ({ file, kind })),
      });
    } catch { return result([diagnostic("NEXFLOW-VALIDATION-INTERNAL", null)], { discovery: "passed" }); }
  }
  function inspectDocuments(documents: readonly Manifest[]): ValidationResult {
    const validation = validateDocuments(documents);
    if (!validation.valid) return validation;
    try {
      const inspection = inspect(structuredClone(documents) as Manifest[]);
      return { ...validation, checks: { ...validation.checks, projection: "passed" }, result: { ...validation.result!, inspection } };
    } catch (error) {
      return result([diagnostic(error instanceof InspectionLimit ? "NEXFLOW-VALIDATION-INSPECTION-LIMIT" : "NEXFLOW-VALIDATION-INTERNAL", null)], { discovery: "passed", schema: "passed", projection: "failed" });
    }
  }
  function validateSemantics(documents: readonly Manifest[]): SemanticResult {
    const validation = validateDocuments(documents);
    const base: SemanticResult = { ...validation, semanticContract: "semantic-preview.1", unsupported: [] };
    if (!validation.valid) return base;
    try {
      const input = structuredClone(documents).map(({ file, value }) => ({ source: file, value }));
      const observed = evaluateDeclarations(input);
      const diagnostics = observed.diagnostics.map(({ code, source, path }) => ({
        ...diagnostic(code, source, documents.find(d => d.file === source)?.kind ?? null, path),
        message: reasons[code] ?? "The static declaration rule is not satisfied.",
      }));
      const valid = observed.semantic === "passed-scoped";
      return { ...base, valid, status: valid ? "valid" : observed.semantic === "unsupported" ? "unsupported" : "invalid",
        checks: { ...base.checks, semantic: observed.semantic },
        diagnostics, unsupported: diagnostics.filter(d => d.code.startsWith("NF-UNSUPPORTED-")),
        truncated: observed.truncated ?? false, result: valid ? base.result : null };
    } catch {
      return { ...base, valid: false, status: "error", result: null,
        diagnostics: [diagnostic("NEXFLOW-VALIDATION-INTERNAL", null)] };
    }
  }
  return Object.freeze({ validateManifest, validateDocuments, inspectDocuments, validateSemantics });
}
