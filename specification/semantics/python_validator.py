"""Independent native static declaration validator; no JavaScript backend/effects.

Input is bounded JSON document values, not a YAML/discovery or runtime interface.
Only the field contract data and frozen schema resources are shared with JS.
"""
import json
import math
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "evaluation/prototypes/python"))
from nexflow_python_evaluation.schema import SchemaEngine

FIELDS = json.loads((Path(__file__).parent / "fields.json").read_bytes())
SCHEMA_INDEX = json.loads((ROOT / "specification/1.0/index.json").read_bytes())
ENGINE = SchemaEngine([json.loads((ROOT / "specification/1.0" / row["file"]).read_bytes()) for row in SCHEMA_INDEX["schemas"]])


def walk(value, parts, pointer=""):
    pending = [(value, 0, pointer)]
    while pending:
        value, offset, pointer = pending.pop()
        if offset == len(parts):
            yield value, pointer
        elif parts[offset] == "*" and isinstance(value, list):
            pending.extend((child, offset + 1, pointer + "/" + str(i)) for i, child in reversed(list(enumerate(value))))
        elif isinstance(value, dict) and parts[offset] in value:
            pending.append((value[parts[offset]], offset + 1, pointer + "/" + parts[offset]))
        elif isinstance(value, list) and parts[offset].isdigit() and int(parts[offset]) < len(value):
            pending.append((value[int(parts[offset])], offset + 1, pointer + "/" + parts[offset]))


def validate_documents(documents, effective=False):
    issues, omitted = [], []

    def report(code, row=None, pointer=None, unsupported=False):
        target = omitted if unsupported else issues
        target.append({"code": code, "severity": "error", "source": row["source"] if row else None,
                       "path": pointer if pointer is not None else row["path"] if row else None})

    base = {"claim": "NF-SEMANTIC", "executionAuthorized": False, "runtime": "not-run"}
    if not isinstance(documents, list) or not 1 <= len(documents) <= 128:
        return {**base, "status": "invalid", "semantic": "not-evaluated", "diagnostics": [{"code": "NF-INPUT-LIMIT"}]}
    sources, kinds, workflows = set(), set(), set()
    for doc in documents:
        # Bound plain JSON trees before serialization, schema traversal or graph work.
        pending, count = [(doc, 0)], 0
        while pending:
            item, depth = pending.pop()
            count += 1
            if count > 10000 or depth > 80 or type(item) not in (dict, list, str, int, float, bool, type(None)) or (type(item) is float and not math.isfinite(item)):
                return {**base, "status": "invalid", "semantic": "not-evaluated", "diagnostics": [{"code": "NF-INPUT-LIMIT"}]}
            if type(item) is dict:
                if any(type(k) is not str for k in item):
                    return {**base, "status": "invalid", "semantic": "not-evaluated", "diagnostics": [{"code": "NF-INPUT-LIMIT"}]}
                pending.extend((v, depth + 1) for v in item.values())
            elif type(item) is list:
                pending.extend((v, depth + 1) for v in item)
        if type(doc) is not dict:
            report("NF-INPUT-SOURCE")
            continue
        source, value = doc.get("source"), doc.get("value")
        if not isinstance(source, str) or len(source) > 240 or not re.fullmatch(r"[A-Za-z0-9._/-]+", source) or any(p in ("", ".", "..") for p in source.split("/")):
            report("NF-INPUT-SOURCE")
            continue
        row = {"source": source, "path": ""}
        if source in sources:
            report("NF-DUPLICATE-SOURCE", row)
        sources.add(source)
        if not isinstance(value, dict) or value.get("specVersion") != "1.0":
            report("NF-UNSUPPORTED-SEMANTIC-DIALECT", row, unsupported=True)
            continue
        if value.get("kind") not in ENGINE.validators:
            report("NF-UNSUPPORTED-KIND", row, unsupported=True)
            continue
        if ENGINE.validate_value(value["kind"], value):
            report("NF-SCHEMA", row)
            continue
        if value["kind"] == "Workflow":
            if value["workflow"]["id"] in workflows:
                report("NF-DUPLICATE-WORKFLOW", row)
            workflows.add(value["workflow"]["id"])
        elif value["kind"] in kinds:
            report("NF-DUPLICATE-KIND", row)
        kinds.add(value["kind"])
    if len(json.dumps(documents).encode()) > 4 * 1024 * 1024:
        report("NF-INPUT-LIMIT")
    if issues or omitted:
        return {**base, "status": "invalid" if issues else "unsupported", "semantic": "not-evaluated", "diagnostics": issues + omitted}
    projects = [d for d in documents if d["value"]["kind"] == "Project"]
    if len(projects) != 1 or not kinds.intersection({"ActorSet", "AgentSet"}):
        report("NF-ASSEMBLY-ROOT")
    else:
        project = projects[0]["value"]
        for doc in documents:
            if doc["value"]["metadata"]["project"] != project["project"]["id"]:
                report("NF-PROJECT-MISMATCH", {"source": doc["source"], "path": "/metadata/project"})
        # Native closure against explicit local source names; never loads paths.
        expected = dict(zip(["actors", "agents", "agentDefinitions", "capabilities", "permissions", "tasks", "workflow", "handoffs", "context", "memory", "providers", "modelProfiles", "promptSets", "retrievalProfiles", "events", "extensions"],
                            ["ActorSet", "AgentSet", "AgentDefinitionSet", "CapabilitySet", "PermissionSet", "TaskSet", "Workflow", "HandoffSet", "ContextSet", "MemorySet", "ProviderSet", "ModelProfileSet", "PromptSet", "RetrievalProfileSet", "EventSet", "ExtensionSet"]))
        hints = project.get("manifests", {})
        if "workflow" in hints and "workflows" in hints:
            report("NF-UNSUPPORTED-HINT")
        for field, names in hints.items():
            if field not in expected and field != "workflows":
                report("NF-UNSUPPORTED-HINT")
                continue
            names = names if field == "workflows" else [names]
            for name in names:
                matches = [d for d in documents if d["source"] == name]
                if len(matches) != 1 or matches[0]["value"]["kind"] != expected.get(field, "Workflow"):
                    report("NF-SOURCE-CLOSURE")
    if issues:
        return {**base, "status": "invalid", "schemaValid": True, "semantic": "not-evaluated", "diagnostics": issues}
    actor_mode = "ActorSet" in kinds
    resources, references, index = [], [], {}
    for doc in documents:
        for definition in FIELDS["resources"]:
            if definition["document"] != doc["value"]["kind"]:
                continue
            for value, pointer in walk(doc["value"], definition["path"]):
                scope = doc["value"]["workflow"]["id"] if definition["scope"] == "workflow" else doc["value"]["promptSets"][int(pointer.split("/")[2])]["id"] if definition["scope"] == "prompt-set" else None
                resources.append({"source": doc["source"], "path": pointer, "kind": definition["namespace"], "scope": scope,
                                  "id": value[definition["identity"]], "value": value})
    if len(resources) > 1000:
        report("NF-SEMANTIC-LIMIT")
        return {**base, "status": "invalid", "semantic": "failed", "diagnostics": issues}
    resources.sort(key=lambda r: (r["source"], r["path"]))
    for number, row in enumerate(resources):
        row["number"] = number
        index.setdefault((row["kind"], row["scope"], row["id"]), []).append(row)
    for bucket in index.values():
        if len(bucket) > 1:
            for row in bucket:
                report("NF-DUPLICATE-IDENTITY", row)

    def lookup(kind, identity, scope=None):
        namespaces = ["actor"] if actor_mode else ["legacy-human", "agent"]
        buckets = [index.get((ns, scope, identity), []) for ns in (namespaces if kind == "participant" else [kind])]
        found = [r for bucket in buckets for r in bucket]
        # Documented legacy union is membership only, never human authority.
        return found[:1] if kind == "participant" and not actor_mode and all(len(b) <= 1 for b in buckets) else found

    def single(kind, identity, scope=None):
        found = lookup(kind, identity, scope)
        return found[0] if len(found) == 1 else None

    def members(kind):
        return [r for r in resources if r["kind"] == kind]

    for row in resources:
        for definition in FIELDS["references"]:
            if definition["owner"] != row["kind"] or (not actor_mode and row["kind"] == "project" and definition["path"][0] == "maintainers"):
                continue
            for value, pointer in walk(row["value"], definition["path"], row["path"]):
                references.append({"owner": row, "definition": definition, "value": value, "path": pointer, "resolved": None})
    if len(references) > 4000:
        report("NF-SEMANTIC-LIMIT")
        return {**base, "status": "invalid", "semantic": "failed", "diagnostics": issues}
    for ref in references:
        row, definition, value = ref["owner"], ref["definition"], ref["value"]
        target, identity = definition["target"], value
        scope = (row["id"] if row["kind"] == "workflow" else row["scope"]) if target in ("workflow-stage", "workflow-step") else None
        if definition["shape"] != "scalar":
            identity = value["id"]
            if definition["shape"] == "target":
                target, scope = value["kind"], value.get("scope", {}).get("id")
                if target in ("workflow-stage", "workflow-step"):
                    if value.get("scope", {}).get("kind") != "workflow" or not single("workflow", scope):
                        report("NF-REFERENCE-SCOPE", row, ref["path"])
                        continue
                elif "scope" in value:
                    report("NF-REFERENCE-SCOPE", row, ref["path"])
                    continue
            elif value["kind"] != target or "scope" in value:
                report("NF-REFERENCE-KIND-OR-SCOPE", row, ref["path"])
                continue
        found = lookup(target, identity, scope)
        if len(found) == 1:
            ref["resolved"] = found[0]
        else:
            report("NF-REFERENCE-AMBIGUOUS" if found else "NF-REFERENCE-MISSING", row, ref["path"])

    # Kahn's algorithm, independently implemented from the JS DFS interpreter.
    def dag(nodes, edges, location, pointer=None):
        outgoing = {n["number"]: set() for n in nodes}
        for source, target in edges:
            if source["number"] in outgoing and target["number"] in outgoing:
                outgoing[source["number"]].add(target["number"])
        incoming = {n: 0 for n in outgoing}
        for targets in outgoing.values():
            for target in targets:
                incoming[target] += 1
        queue = [n for n, count in incoming.items() if not count]
        visited = 0
        while queue:
            current = queue.pop()
            visited += 1
            for target in outgoing[current]:
                incoming[target] -= 1
                if incoming[target] == 0:
                    queue.append(target)
        acyclic = visited == len(nodes)
        if not acyclic:
            report("NF-GRAPH-CYCLE", location, pointer)
        return {"nodes": len(nodes), "edges": sum(map(len, outgoing.values())), "acyclic": acyclic}

    graphs = []
    for kind, allowed, pointer in [("task", {"dependsOn"}, "/tasks"), ("actor", {"operatedBy", "representedBy"}, "/actors")]:
        nodes = members(kind)
        edges = [(r["resolved"], r["owner"]) for r in references if r["owner"]["kind"] == kind and r["definition"]["path"][0] in allowed and r["resolved"]]
        if nodes:
            graphs.append({"kind": kind, **dag(nodes, edges, nodes[0], pointer)})
    for workflow in members("workflow"):
        nodes = [r for r in members("workflow-step") if r["scope"] == workflow["id"]]
        edges = [(r["resolved"], r["owner"]) for r in references if r["owner"]["kind"] == "workflow-step" and r["owner"]["scope"] == workflow["id"] and r["definition"]["target"] == "workflow-step" and r["resolved"]]
        for edge in workflow["value"].get("dependencies", []):
            source, target = single("workflow-step", edge["from"], workflow["id"]), single("workflow-step", edge["to"], workflow["id"])
            if source and target:
                edges.append((source, target))
        graphs.append({"kind": "workflow-step", "source": workflow["source"], **dag(nodes, edges, workflow)})
    for kind in ("agent-definition", "prompt-set", "retrieval-profile"):
        nodes, edges = members(kind), []
        for ref in references:
            if ref["owner"]["kind"] == kind and ref["definition"]["target"] == kind and ref["resolved"]:
                if kind == "agent-definition" and ref["owner"]["value"]["agentRef"] != ref["resolved"]["value"]["agentRef"]:
                    report("NF-REPLACEMENT-OWNER", ref["owner"], ref["path"])
                edges.append((ref["resolved"], ref["owner"]))
        if nodes:
            graphs.append({"kind": kind + "-replacement", **dag(nodes, edges, nodes[0], "/" + nodes[0]["path"].split("/")[1])})
    bridges = {}
    for row in members("actor"):
        if row["value"]["kind"] != "agent":
            continue
        target = single("agent", row["value"]["agentRef"]["id"])
        if not target:
            continue
        if target["number"] in bridges:
            report("NF-DUPLICATE-BRIDGE", bridges[target["number"]], bridges[target["number"]]["path"] + "/agentRef")
            report("NF-DUPLICATE-BRIDGE", row, row["path"] + "/agentRef")
        bridges[target["number"]] = row

    if actor_mode:
        for agent in members("agent"):
            if agent["number"] not in bridges:
                report("NF-MISSING-BRIDGE", agent)

    # Per-validation completed results, independent of the JS recursive walk.
    # Explicit postorder frames bound shared-DAG work by actors and edges.
    human_results = {}

    def human_authority(row):
        if not row:
            return False
        pending, active = [(row, None)], set()
        while pending:
            current, children = pending.pop()
            number = current["number"]
            if number in human_results:
                continue
            if children is not None:
                active.discard(number)
                human_results[number] = all(child is not None and human_results.get(child["number"], False) for child in children)
                continue
            if number in active:
                human_results[number] = False
                continue
            value = current["value"]
            if value["kind"] == "human":
                human_results[number] = True
            elif value["kind"] != "authority" or not value.get("representedBy"):
                human_results[number] = False
            else:
                children = [single("actor", r["id"]) for r in value["representedBy"]]
                active.add(number)
                pending.append((current, children))
                pending.extend((child, None) for child in children if child is not None)
        return human_results[row["number"]]

    for ref in references:
        if ref["definition"]["path"] == ["policies", "humanOverride", "authorities", "*"]:
            if not actor_mode:
                report("NF-AUTHORITY-ACTORSET-REQUIRED", ref["owner"], ref["path"])
            elif ref["resolved"] and not human_authority(ref["resolved"]):
                report("NF-AUTHORITY-NOT-HUMAN", ref["owner"], ref["path"])
    for kind, code in [("prompt", "NF-UNSUPPORTED-PROMPT-TARGET"), ("approval-gate", "NF-UNSUPPORTED-LEGACY-GATE-BINDING")]:
        for row in members(kind):
            if row["value"].get("appliesTo"):
                report(code, row, row["path"] + "/appliesTo", unsupported=True)
    selections = []
    for agent in members("agent"):
        active = [r for r in members("agent-definition") if r["value"]["agentRef"] == agent["id"] and r["value"]["status"] == "active"]
        if len(active) > 1 or (effective and not active):
            report("NF-EFFECTIVE-SELECTION", agent)
        selections.append({"source": agent["source"], "path": agent["path"], "state": "declaration-only" if len(active) == 1 else "ambiguous" if active else "no-active-definition", "runtimeEligibility": "not-evaluated"})
    for definition in [r for r in members("agent-definition") if r["value"]["status"] == "active"]:
        if "scope" in definition["value"] or "activationScope" in definition["value"]:
            report("NF-UNSUPPORTED-SCOPED-ACTIVATION", definition, unsupported=True)
        for field, kind in [("modelProfileRef", "model-profile"), ("promptSetRef", "prompt-set"), ("retrievalProfileRef", "retrieval-profile")]:
            component = single(kind, definition["value"]["components"][field])
            if not component:
                continue
            value = component["value"]
            if kind in ("prompt-set", "retrieval-profile") and value["status"] != "active":
                report("NF-COMPONENT-INELIGIBLE", definition, definition["path"] + "/components/" + field)
            review = value.get("review", {})
            if review.get("required") is True:
                if kind == "prompt-set" and review.get("safetyReviewStatus") != "approved":
                    report("NF-COMPONENT-REVIEW", definition, definition["path"] + "/components/" + field)
                elif kind != "prompt-set":
                    report("NF-UNSUPPORTED-COMPONENT-REVIEW", definition, definition["path"] + "/components/" + field, unsupported=True)
        for identity in definition["value"]["components"]["extensionRefs"]:
            extension = single("extension", identity)
            if extension and extension["value"]["lifecycle"] in ("deprecated", "removed"):
                report("NF-COMPONENT-INELIGIBLE", definition, definition["path"] + "/components/extensionRefs")
    unique = {(d["source"], d["path"], d["code"]): d for d in issues + omitted}
    ordered = sorted(unique.values(), key=lambda d: (d["source"] or "", d["path"] or "", d["code"]))
    return {**base, "status": "invalid" if issues else "unsupported" if omitted else "semantic-valid", "schemaValid": True,
            "semantic": "failed" if issues else "unsupported" if omitted else "passed-scoped", "diagnostics": ordered[:200], "truncated": len(ordered) > 200,
            "resources": len(resources), "references": len(references), "graphs": graphs, "selections": selections,
            "scope": "1.0 static declarations, exact references, graph and declared authority; no authenticated approval, dynamic provider eligibility or enforcing runtime"}


if __name__ == "__main__":
    packet = sys.stdin.buffer.read(8 * 1024 * 1024 + 1)
    if len(packet) > 8 * 1024 * 1024:
        raise ValueError("bounded input exceeded")
    entries = json.loads(packet)
    if not isinstance(entries, list) or len(entries) > 1000:
        raise ValueError("bounded cases exceeded")
    print(json.dumps([{"caseId": e["id"], "result": validate_documents(e["documents"], e.get("effective", False))} for e in entries], separators=(",", ":"), ensure_ascii=True))
