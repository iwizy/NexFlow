import type { Manifest, Diagnostic, SemanticResult } from "@nexflow/validation";
import { asciiJson } from "./output.js";

// A projection over validated 1.0 documents. Never copy a manifest object into output.
type Fact = { rule: string; value: string; sources: string[] };
type State = "declared" | "blocked" | "incomplete" | "unsupported" | "usage" | "error";
const exits = { declared: 0, blocked: 1, incomplete: 1, unsupported: 3, usage: 2, error: 4 };
const compare = (a: string, b: string) => a < b ? -1 : a > b ? 1 : 0;
const sort = (items: Fact[]) => items.sort((a,b) => compare(a.rule,b.rule) || compare(a.value,b.value) ||
  compare(asciiJson(a.sources),asciiJson(b.sources)));
const fact = (rule: string, value: string, ...sources: string[]): Fact => ({ rule, value, sources: sources.sort() });
const empty = () => ({
  identity: [] as Fact[], requested: [] as Fact[], constraints: [] as Fact[],
  approvals: [] as Fact[], unknowns: [] as Fact[], blockers: [] as Fact[],
});
type Sections = ReturnType<typeof empty>;
function view(status: State, sections: Sections, sourceSpecVersion: "1.0" | null = null) {
  for (const items of Object.values(sections)) sort(items);
  return { formatVersion: "assembly-preview.1", command: "assembly", sourceSpecVersion,
    status, exitCode: exits[status], executionAuthorized: false, runtime: "not-run", ...sections };
}
export type Assembly = ReturnType<typeof view>;

export function failure(exit: number, diagnostics: Diagnostic[], truncated = false) {
  const sections = empty();
  // Never emit paths from the filesystem, parser messages or authored object keys.
  for (const d of diagnostics) {
    const pointer = d.path?.match(/^[/][a-zA-Z]+[/][0-9]+(?=[/]|$)/u)?.[0] ?? "";
    sections.blockers.push(fact(d.code, "unresolved", (d.kind ?? "input") + pointer));
  }
  if (truncated) sections.blockers.push(fact("diagnostic-limit", "truncated", "input"));
  return view(exit === 2 ? "usage" : exit === 3 ? "unsupported" : exit === 4 ? "error" : "incomplete", sections);
}

// Field types used only after the schema and association checks.
type Definition = {
  id: string; agentRef: string; status: string; definitionVersion: string; autonomyLevel: string;
  components: { modelProfileRef: string; promptSetRef: string; retrievalProfileRef: string;
    permissionRefs: string[]; capabilityRefs: string[]; contextSourceRefs: string[];
    memoryScopes: string[]; extensionRefs: string[] };
  review: { approvalGate: string; state: string; approvers: string[] };
};
type Permission = { id: string; subjects: string[]; capabilities: string[]; effect: string;
  scope?: object; conditions?: string[]; approvalGate?: string };
type Gate = { id: string; requiredApprovers?: string[]; targets?: { kind: string; id: string }[] };
type Project = { id: string; maintainers?: {id:string}[]; defaultAutonomy?: string; approvalGates?: Gate[];
  policies?: { requireReview?: boolean } };
type Actor = { id: string; kind: string; agentRef?: { id: string } };
type Context = { id: string; access: { default: string; allowedActors?: string[]; deniedActors?: string[] };
  approvalGates?: string[] };
type Memory = { scope: string; allowedConsumers: string[]; allowedWriters?: string[];
  updateMode?: string; approvalGate?: string };
type Profile = { id: string; status: string; version: string };
const version = (s: string) => /^\d{1,8}(?:\.\d{1,8}){0,3}$/u.test(s) ? s : "[redacted]";

export function assemble(documents: Manifest[], agent: string, checked: SemanticResult): Assembly {
  if (checked.checks.schema !== "passed" || checked.status === "error")
    return failure(checked.status === "error" ? 4 : checked.status === "unsupported" ? 3 : 1, checked.diagnostics, checked.truncated);
  if (documents.some(d => d.value.specVersion !== "1.0")) {
    const report = failure(3, []);
    report.blockers.push(fact("unsupported-dialect", "requires-1.0", "input.specVersion"));
    return report;
  }

  function rows<T>(kind: string, field: string): T[] {
    return documents.filter(d => d.kind === kind).flatMap(d => d.value[field] as unknown as T[]);
  }
  const agents = rows<{id:string}>("AgentSet", "agents").filter(a => a.id === agent);
  const defs = rows<Definition>("AgentDefinitionSet", "agentDefinitions")
    .filter(d => d.agentRef === agent && d.status === "active");
  const parts = empty();
  const { identity, requested, constraints, approvals, unknowns, blockers } = parts;
  if (agents.length === 1) identity.push(fact("agent", agent, "AgentSet[" + agent + "].id"));
  if (!agents.length) blockers.push(fact("agent-missing", "unresolved", "AgentSet.agents"));
  else if (!defs.length) blockers.push(fact("no-active-definition", "unresolved", "AgentDefinitionSet.agentDefinitions.status"));
  else if (defs.length > 1) blockers.push(fact("ambiguous-definition", "unresolved",
    ...defs.map(d => "AgentDefinitionSet[" + d.id + "].status")));
  if (!checked.valid) {
    const invalid = failure(checked.status === "unsupported" ? 3 : 1, checked.diagnostics, checked.truncated);
    blockers.push(...invalid.blockers);
    return view(invalid.status, parts, "1.0");
  }
  if (blockers.length) return view("incomplete", parts, "1.0");

  const project = documents.find(d => d.kind === "Project")!.value.project as unknown as Project;
  const actors = rows<Actor>("ActorSet", "actors");
  const bridge = actors.find(a => a.kind === "agent" && a.agentRef?.id === agent);
  if (!bridge && (actors.length || project.maintainers?.some(m => m.id === agent))) {
    blockers.push(fact("ambiguous-participant",agent,"AgentSet[" + agent + "].id","Project.project.maintainers","ActorSet.actors"));
    return view("incomplete",parts,"1.0");
  }
  const actor = bridge?.id ?? agent;
  const d = defs[0], c = d.components, def = "AgentDefinitionSet[" + d.id + "]";
  const component = (field: string) => def + ".components." + field;
  identity.push(fact("project", project.id, "Project.project.id"),
    fact("active-definition", d.id, def + ".agentRef", def + ".status"),
    fact("definition-version", version(d.definitionVersion), def + ".definitionVersion"),
    fact(bridge ? "actor" : "legacy-participant", actor, bridge ? "ActorSet[" + actor + "].agentRef.id" : "AgentSet[" + agent + "].id"));
  requested.push(fact("autonomyLevel", d.autonomyLevel, def + ".autonomyLevel"));
  if (project.defaultAutonomy) constraints.push(fact("project-default", project.defaultAutonomy, "Project.project.defaultAutonomy"));
  if (project.policies?.requireReview) approvals.push(fact("project-review", "required", "Project.project.policies.requireReview"));

  const targets = new Set(["agent-definition/" + d.id]);
  const gates = new Set<string>();
  const gate = (id: string, source: string) => {
    gates.add(id);
    approvals.push(fact("gate", id, source, "Project.project.approvalGates[" + id + "].id"));
  };
  gate(d.review.approvalGate, def + ".review.approvalGate");
  for (const id of d.review.approvers) approvals.push(fact("definition-reviewer", id, def + ".review.approvers"));
  constraints.push(fact("definition-review", d.review.state, def + ".review.state"));
  const targetKinds = { permissionRefs: "permission", capabilityRefs: "capability", contextSourceRefs: "context-source",
    memoryScopes: "memory-scope", extensionRefs: "extension" };
  for (const field of Object.keys(targetKinds) as (keyof typeof targetKinds)[]) {
    if (!c[field].length) requested.push(fact(field, "[]", component(field)));
    for (const id of c[field]) {
      targets.add(targetKinds[field] + "/" + id);
      requested.push(fact(field, id, component(field)));
    }
  }
  for (const field of ["modelProfileRef","promptSetRef","retrievalProfileRef"] as const)
    requested.push(fact(field, c[field], component(field)));
  const known = new Set([...Object.keys(targetKinds), "modelProfileRef", "promptSetRef", "retrievalProfileRef"]);
  if (Object.keys(c).some(k => !known.has(k))) {
    blockers.push(fact("unsupported-component", "unresolved", def + ".components"));
    return view("unsupported", parts, "1.0");
  }
  const prompt = rows<Profile & { review?: {required: boolean; safetyReviewStatus?: string} }>("PromptSet","promptSets").find(p => p.id === c.promptSetRef)!;
  if (prompt.review?.required) approvals.push(fact("prompt-safety-review", "approved",
    "PromptSet[" + prompt.id + "].review.required", "PromptSet[" + prompt.id + "].review.safetyReviewStatus"));
  const retrieval = rows<Profile & { sources: {contextSourceRef: string; accessMode?: string}[]; excludedSources?: string[] }>(
    "RetrievalProfileSet","retrievalProfiles").find(p => p.id === c.retrievalProfileRef)!;
  for (const [kind, profile] of [["PromptSet",prompt],["RetrievalProfileSet",retrieval]] as const) {
    const source = kind + "[" + profile.id + "]";
    constraints.push(fact("component-status", profile.status, source + ".status"),
      fact("component-version", version(profile.version), source + ".version"));
  }

  // Explicit denies from any matching rule survive even when the request omitted them.
  const permissions = rows<Permission>("PermissionSet","permissions");
  const capabilities = rows<{id: string; requiresApprovalByDefault?: boolean}>("CapabilitySet","capabilities");
  for (const id of c.permissionRefs) {
    const permission = permissions.find(p => p.id === id)!;
    const source = "PermissionSet[" + id + "]";
    if (!permission.subjects.includes(actor) || !permission.capabilities.some(k => c.capabilityRefs.includes(k)))
      blockers.push(fact("permission-mismatch", id, source + ".subjects", source + ".capabilities", component("permissionRefs")));
  }
  for (const id of c.capabilityRefs) {
    const cap = capabilities.find(k => k.id === id)!;
    const ref = component("capabilityRefs");
    if (cap.requiresApprovalByDefault)
      approvals.push(fact("capability-review", id, ref, "CapabilitySet[" + id + "].requiresApprovalByDefault"));
    let covered = false;
    for (const p of permissions) {
      if (!p.subjects.includes(actor) || !p.capabilities.includes(id)) continue;
      const src = "PermissionSet[" + p.id + "]";
      const sources = [ref, src + ".effect", src + ".subjects", src + ".capabilities",
        bridge ? "ActorSet[" + actor + "].agentRef.id" : "AgentSet[" + actor + "].id"];
      if (c.permissionRefs.includes(p.id)) sources.push(component("permissionRefs"));
      const omittedAllow = p.effect === "allow" && !c.permissionRefs.includes(p.id);
      if (omittedAllow) continue;
      targets.add("permission/" + p.id);
      constraints.push(fact("permission-" + p.effect, id, ...sources));
      if (p.approvalGate) gate(p.approvalGate, src + ".approvalGate");
      if (p.scope || p.conditions?.length) {
        if (p.scope) sources.push(src + ".scope");
        if (p.conditions?.length) sources.push(src + ".conditions");
        blockers.push(fact("unresolved-condition", id, ...sources));
        continue;
      }
      if (p.effect === "deny") blockers.push(fact("permission-denied", id, ...sources));
      else if (c.permissionRefs.includes(p.id)) covered = true;
      if (p.effect === "approval_required" && !p.approvalGate)
        blockers.push(fact("missing-approval-gate", id, src + ".effect", src + ".approvalGate"));
    }
    if (!covered && !blockers.some(b => b.value === id && b.sources.includes(ref)))
      blockers.push(fact("no-requested-permission", id, ref, component("permissionRefs")));
  }

  const contexts = rows<Context>("ContextSet","contextSources");
  const retrievalPath = "RetrievalProfileSet[" + retrieval.id + "]";
  for (const source of retrieval.sources) {
    if (!c.contextSourceRefs.includes(source.contextSourceRef))
      blockers.push(fact("outside-request", source.contextSourceRef, retrievalPath + ".sources.contextSourceRef", component("contextSourceRefs")));
  }
  for (const id of c.contextSourceRefs) {
    const ctx = contexts.find(x => x.id === id)!;
    const src = "ContextSet[" + id + "]", ref = component("contextSourceRefs");
    constraints.push(fact("context-default",ctx.access.default,ref,src + ".access.default"));
    for (const request of retrieval.sources.filter(r => r.contextSourceRef === id && r.accessMode)) {
      const field = retrievalPath + ".sources[" + id + "].accessMode";
      requested.push(fact("retrieval-mode", request.accessMode!, field, component("retrievalProfileRef")));
      if (request.accessMode !== ctx.access.default)
        blockers.push(fact("unresolved-access-mode",id,field,src + ".access.default"));
    }
    if (ctx.access.default === "none") blockers.push(fact("context-none",id,ref,src + ".access.default"));
    if (ctx.access.deniedActors?.includes(actor)) blockers.push(fact("context-denied",id,ref,src + ".access.deniedActors"));
    if (ctx.access.allowedActors && !ctx.access.allowedActors.includes(actor))
      blockers.push(fact("outside-allowlist",id,ref,src + ".access.allowedActors"));
    if (retrieval.excludedSources?.includes(id)) blockers.push(fact("retrieval-exclusion",id,ref,retrievalPath + ".excludedSources"));
    for (const g of ctx.approvalGates ?? []) gate(g, src + ".approvalGates");
  }
  for (const id of c.memoryScopes) {
    const m = rows<Memory>("MemorySet","memoryScopes").find(x => x.scope === id)!;
    const src = "MemorySet[" + id + "]", ref = component("memoryScopes");
    constraints.push(fact("memory-consumer", m.allowedConsumers.includes(actor) ? "listed" : "excluded",ref,src + ".allowedConsumers"));
    if (!m.allowedConsumers.includes(actor)) blockers.push(fact("memory-denied",id,ref,src + ".allowedConsumers"));
    if (m.updateMode) constraints.push(fact("update-mode",m.updateMode,ref,src + ".updateMode"));
    if (m.allowedWriters && !m.allowedWriters.includes(actor))
      constraints.push(fact("writer-excluded",id,ref,src + ".allowedWriters"));
    if (m.approvalGate) gate(m.approvalGate, src + ".approvalGate");
    else if (m.updateMode === "approval_required")
      unknowns.push(fact("memory-update-approval",id,src + ".updateMode",src + ".approvalGate"));
  }
  for (const g of project.approvalGates ?? []) {
    const src = "Project.project.approvalGates[" + g.id + "]";
    for (const t of g.targets ?? []) if (targets.has(t.kind + "/" + t.id))
      gate(g.id, src + ".targets[" + t.kind + "/" + t.id + "]");
    if (!gates.has(g.id)) continue;
    if (!g.requiredApprovers?.length) unknowns.push(fact("approvers",g.id,src + ".requiredApprovers"));
    for (const who of g.requiredApprovers ?? []) {
      const kind = actors.find(a => a.id === who)?.kind;
      approvals.push(fact("required-approver",who,src + ".requiredApprovers"));
      if (kind === "agent" || kind === "service")
        blockers.push(fact("nonhuman-approver",who,src + ".requiredApprovers","ActorSet[" + who + "].kind"));
      if (kind !== "human") unknowns.push(fact("human-approval",who,src + ".requiredApprovers"));
    }
  }
  for (const id of gates) unknowns.push(fact("live-decision",id,"Project.project.approvalGates[" + id + "]"));
  for (const field of ["provider","task-and-workflow","autonomy-ceiling","credentials","human-override","execution"])
    unknowns.push(fact(field,"not-evaluated","runtime"));
  if (c.extensionRefs.length) {
    unknowns.push(fact("extension-support","not-evaluated",component("extensionRefs")));
    blockers.push(fact("unsupported-extension-policy","unresolved",component("extensionRefs")));
    return view("unsupported", parts, "1.0");
  }
  return view(blockers.length ? "blocked" : "declared", parts, "1.0");
}

export function renderAssembly(value: Assembly): string {
  const lines = ["Agent Assembly (" + value.formatVersion + ") · " + value.status];
  if (value.status === "usage") lines.push("nexflow assembly --root <directory> --agent <id> [--format json]");
  for (const key of ["identity","requested","constraints","approvals","unknowns","blockers"] as const) {
    lines.push(key.toUpperCase());
    for (const row of value[key]) lines.push("  " + row.rule + " " + row.value + " <- " + row.sources.join(", "));
  }
  lines.push("Static declarations only. No execution is authorized.");
  return lines.join("\n") + "\n";
}
