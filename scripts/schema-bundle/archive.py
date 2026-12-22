"""Build a local schema candidate or verify one without a source checkout."""
import hashlib
import io
import json
from pathlib import Path
import re
import stat
import subprocess
import sys
import zipfile

DIALECT = "https://json-schema.org/draft/2020-12/schema"
PREFIX = "https://nexflow.dev/schemas/spec/1.0/"
REPO = "https://github.com/iwizy/NexFlow"
README = b"""NexFlow 1.0 structural schemas. Local evaluation only.
Verify SHA256SUMS against a separately trusted digest before opening.
Register every resource by its original ID, offline. No runtime, authority,
signature, semantic conformance or publication is implied. See LICENSE.
"""


def require(ok, message):
    if not ok:
        raise ValueError(message)


def sha(data):
    return hashlib.sha256(data).hexdigest()


def encode(obj):
    return (json.dumps(obj, indent=2, ensure_ascii=False) + "\n").encode()


def version(revision):
    require(re.fullmatch("[a-f0-9]{40}", revision), "expected full revision")
    return "0.1.0-candidate.g" + revision


def inventory(revision, resources):
    rows = []
    kinds = set()
    for name, data in sorted(resources.items()):
        require(re.fullmatch(r"[a-z]+(?:-[a-z]+)*\.schema\.json", name), "unsafe name")
        obj = json.loads(data)
        require(obj["$id"] == PREFIX + name and obj["$schema"] == DIALECT, "schema identity")
        row = dict(path="schemas/1.0/" + name, id=obj["$id"], sha256=sha(data))
        if name == "common.schema.json":
            require(obj["$defs"]["specVersion"]["enum"] == ["1.0"], "wrong dialect version")
            row["role"] = "definitions"
        else:
            kind = obj["properties"]["kind"]["const"]
            require(kind not in kinds, "duplicate kind")
            require(obj["properties"]["specVersion"] == {"$ref": "common.schema.json#/$defs/specVersion"}
                    and {"specVersion", "kind"} <= set(obj["required"]), "manifest version")
            kinds.add(kind)
            row.update(role="manifest", manifestKind=kind)
        rows.append(row)
    require("common.schema.json" in resources and kinds, "incomplete resources")
    return dict(bundleFormatVersion="0.1", kind="NexFlowSchemaBundle",
                artifactVersion=version(revision), specVersion="1.0", jsonSchemaDialect=DIALECT,
                source=dict(repository=REPO, revision=revision), schemas=rows)


def archive(files):
    stream = io.BytesIO()
    with zipfile.ZipFile(stream, "w", allowZip64=False) as z:
        for name, data in sorted(files.items()):
            entry = zipfile.ZipInfo(name, (1980, 1, 1, 0, 0, 0))
            entry.create_system = 3
            entry.external_attr = (stat.S_IFREG | 0o644) << 16
            z.writestr(entry, data)
    return stream.getvalue()


def sums(files):
    return "".join(f"{sha(data)}  {name}\n" for name, data in sorted(files.items())).encode()


def build(out):
    def git(*args):
        return subprocess.check_output(["git", *args])

    require(not git("status", "--porcelain"), "use a clean checkout")
    revision = git("rev-parse", "HEAD").decode().strip()
    prefix = "specification/1.0/"
    names = git("ls-tree", "--name-only", revision + ":" + prefix.rstrip("/")).decode().splitlines()
    projection = json.loads(git("show", revision + ":" + prefix + "index.json"))
    resources = {name: git("show", revision + ":" + prefix + name)
                 for name in names if name.endswith(".schema.json")}
    require([(name, sha(data)) for name, data in sorted(resources.items())] ==
            [(r["file"], r["sha256"]) for r in projection["schemas"]], "projection inventory")
    index = encode(inventory(revision, resources))
    root = "nexflow-schemas-" + version(revision)
    entries = {"schemas/1.0/" + name: data for name, data in resources.items()}
    entries.update({"schema-bundle.json": index, "README.md": README,
                    "LICENSE": git("show", revision + ":LICENSE")})
    outputs = {root + ".index.json": index,
               root + ".zip": archive({root + "/" + k: v for k, v in entries.items()})}
    outputs["SHA256SUMS"] = sums(outputs)
    out.mkdir(mode=0o700)
    for name, data in outputs.items():
        with (out / name).open("xb") as file:
            file.write(data)
    return sha(outputs["SHA256SUMS"])


def read(path, limit):
    st = path.lstat()
    require(stat.S_ISREG(st.st_mode) and st.st_nlink == 1 and st.st_size <= limit, "unsafe input")
    with path.open("rb") as file:
        data = file.read(limit + 1)
    require(len(data) == st.st_size, "input changed")
    return data


def verify(folder, revision, digest, out):
    root = "nexflow-schemas-" + version(revision)
    checks = read(folder / "SHA256SUMS", 1024)
    require(sha(checks) == digest, "untrusted checksums")
    index = read(folder / (root + ".index.json"), 65536)
    data = read(folder / (root + ".zip"), 2**20)
    require(checks == sums({root + ".zip": data, root + ".index.json": index}), "file digest")
    document = json.loads(index)
    require(isinstance(document, dict) and isinstance(document.get("schemas"), list), "index format")
    rows = document["schemas"]
    require(all(isinstance(r, dict) and isinstance(r.get("path"), str) for r in rows), "index row")
    paths = [r["path"] for r in rows]
    require(len(paths) == len(set(paths)) == 18 and all(
        re.fullmatch(r"schemas/1\.0/[a-z]+(?:-[a-z]+)*\.schema\.json", p) for p in paths),
        "unexpected 1.0 inventory")
    expected = {root + "/" + p for p in paths + ["schema-bundle.json", "README.md", "LICENSE"]}
    with zipfile.ZipFile(io.BytesIO(data)) as z:
        require(len(z.namelist()) == len(expected) and set(z.namelist()) == expected, "archive paths")
        files = {}
        for item in z.infolist():
            require(item.compress_type == zipfile.ZIP_STORED and
                    item.file_size == item.compress_size <= 262144 and
                    stat.S_ISREG(item.external_attr >> 16), "unsafe entry")
            files[item.filename] = z.read(item)
    # Reject extra headers, links, aliases and noncanonical metadata before writing.
    require(archive(files) == data, "noncanonical archive")
    require(files[root + "/schema-bundle.json"] == index, "detached index mismatch")
    resources = {p.split("/")[-1]: files[root + "/" + p] for p in paths}
    require(encode(inventory(revision, resources)) == index, "index or schema mismatch")
    out.mkdir(mode=0o700)
    for name, content in files.items():
        target = out / name
        target.parent.mkdir(parents=True, exist_ok=True)
        with target.open("xb") as file:
            file.write(content)
    return out / root


if __name__ == "__main__":
    if len(sys.argv) == 3 and sys.argv[1] == "build":
        print(build(Path(sys.argv[2])))
    elif len(sys.argv) == 6 and sys.argv[1] == "verify":
        print(verify(Path(sys.argv[2]), sys.argv[3], sys.argv[4], Path(sys.argv[5])))
    else:
        sys.exit("build NEW_DIR | verify INPUT REVISION TRUSTED_SUMS_SHA256 NEW_DIR")
