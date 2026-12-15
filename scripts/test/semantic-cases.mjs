// Fresh synthetic cases. The original source documents and oracle stay immutable.
import { readFileSync } from "node:fs";
import { parse } from "yaml";

export function maintainerCases() {
  const clean = ["project.yaml", "actors.yaml"].map(source => ({
    source, value: parse(readFileSync(new URL("../../fixtures/semantics/maintainer/" + source, import.meta.url), "utf8")),
  }));
  return ["valid", "missing", "repaired", "legacy-gate", "both"].map(id => {
    const documents = structuredClone(clean);
    const project = documents[0].value.project;
    if (id !== "valid") project.maintainers[0].id = "missing-private-canary";
    if (id === "repaired" || id === "legacy-gate") project.maintainers[0].id = "reviewer";
    if (id === "legacy-gate" || id === "both") {
      project.approvalGates = [{id:"review", description:"Synthetic gate", requiredApprovers:["reviewer"], appliesTo:["retained-private-canary"]}];
    }
    const issues = [];
    if (id === "legacy-gate" || id === "both") issues.push(["NF-UNSUPPORTED-LEGACY-GATE-BINDING", "/project/approvalGates/0/appliesTo"]);
    if (id === "missing" || id === "both") issues.push(["NF-REFERENCE-MISSING", "/project/maintainers/0/id"]);
    return {id, documents, issues, exit: id === "legacy-gate" ? 3 : issues.length ? 1 : 0};
  });
}
