"""Qualification adapter for the existing native schema engine, not a 1.0 CLI."""
import copy
import importlib.metadata as metadata
import json
from pathlib import Path
import sys

root = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(root / "evaluation/prototypes/python"))
from nexflow_python_evaluation.schema import SchemaEngine
from nexflow_python_evaluation.yaml_input import parse_yaml

index = json.loads((root / "specification/1.0/index.json").read_bytes())
engines = {version: SchemaEngine([
    json.loads((root / directory / row["file"]).read_bytes())
    for row in index["schemas"]
]) for version, directory in [("0.1", "schemas"), ("1.0", "specification/1.0")]}

results = []
for entry in json.load(sys.stdin):
    before = copy.deepcopy(entry)
    try:
        if entry["profile"] == "parser":
            parsed = parse_yaml(entry["text"])
            native = {"valid": parsed["valid"], "category": parsed["category"]}
            result = {"state": "observed", "schemaValid": None, "diagnostics": [], "native": native}
        elif entry["profile"] in ("schema", "semantic", "dispatch"):
            engine = engines[entry["dialect"]]
            issues = []
            supported = True
            for document in entry["documents"]:
                value = document["value"]
                if value.get("kind") not in engine.validators:
                    supported = False
                    break
                for issue in engine.validate_value(value["kind"], value):
                    issues.append({"inputSource": document["source"], "native": issue})
            result = {"state": "observed" if supported else "unsupported",
                "schemaValid": (not issues) if supported else None,
                "diagnostics": [row["native"] for row in issues],
                "native": {"issues": issues, "interface": "SchemaEngine.validate_value"}}
        else:
            result = {"state": "unsupported", "schemaValid": None, "diagnostics": [],
                "native": {"reason": "not-a-schema-engine-operation"}}
        if entry != before:
            raise ValueError("input mutation")
        results.append({"caseId": entry["id"], **result,
            "semantic": "not-evaluated", "runtime": "not-run", "executionAuthorized": False})
    except Exception:
        results.append({"caseId": entry["id"], "state": "error", "schemaValid": None,
            "diagnostics": [], "native": {"reason": "bounded-schema-adapter-error"},
            "semantic": "not-evaluated", "runtime": "not-run", "executionAuthorized": False})

sys.stdout.write(json.dumps({
    "python": sys.version.split()[0],
    "dependencies": dict(sorted((d.metadata["Name"], d.version) for d in metadata.distributions())),
    "results": results,
}, separators=(",", ":"), ensure_ascii=True) + "\n")
