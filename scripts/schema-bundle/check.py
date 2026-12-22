"""Repeatable Linux/macOS qualification. All candidate outputs stay outside Git."""
import io
import json
import os
from pathlib import Path
import shutil
import stat
import subprocess
import sys
import tempfile
import warnings
import zipfile

from archive import archive, build, encode, require, sha, sums, verify


def snapshot(folder):
    return {f.name: f.read_bytes() for f in folder.iterdir()}


def refusals(work, files, revision):
    root = next(n[:-4] for n in files if n.endswith(".zip"))
    with zipfile.ZipFile(io.BytesIO(files[root + ".zip"])) as z:
        clean = {name: z.read(name) for name in z.namelist()}
    folder = work / "bad"
    folder.mkdir()
    target = work / "must-not-exist"
    key = root + "/schema-bundle.json"
    first = root + "/schemas/1.0/project.schema.json"
    rejected = []

    def reject(label, entries, detached=None, raw=None, corrupt=False):
        # Recompute the outer sums to exercise the inner checks independently.
        pair = {root + ".zip": raw if raw else archive(entries),
                root + ".index.json": detached or entries[key]}
        checks = sums(pair)
        for name, data in pair.items():
            (folder / name).write_bytes(data)
        (folder / "SHA256SUMS").write_bytes(checks)
        try:
            verify(folder, revision, "0"*64 if corrupt else sha(checks), target)
        except ValueError:
            require(not target.exists(), "wrote before verification")
            rejected.append(label)
            return
        raise AssertionError(label)

    reject("untrusted sums", clean, corrupt=True)
    reject("missing inventory", clean, detached=b"{}")
    reject("index mismatch", clean, detached=clean[key] + b" ")
    reject("changed bytes", {**clean, first: clean[first] + b" "})
    reject("missing", {k: v for k, v in clean.items() if k != first})
    reject("extra", {**clean, root + "/unexpected": b""})
    for path in ["../escape", "/absolute", "C:\\outside"]:
        reject(path, {path if k == first else k: v for k, v in clean.items()})
    for field in ["id", "path", "sha256", "role", "manifestKind", "unknown"]:
        index = json.loads(clean[key])
        index["schemas"][0][field] = "changed"
        reject(field, {**clean, key: encode(index)})
    for label, mode in [("symlink", stat.S_IFLNK), ("device", stat.S_IFCHR),
                        ("duplicate", stat.S_IFREG), ("oversize", stat.S_IFREG)]:
        stream = io.BytesIO()
        with zipfile.ZipFile(stream, "w") as z, warnings.catch_warnings():
            warnings.filterwarnings("ignore", message="Duplicate name:")
            for name, data in clean.items():
                entry = zipfile.ZipInfo(name)
                entry.external_attr = ((mode if name == first else stat.S_IFREG) | 0o644) << 16
                z.writestr(entry, b"x"*262145 if label == "oversize" and name == first else data)
            if label == "duplicate":
                z.writestr(first, clean[first])
        reject(label, clean, raw=stream.getvalue())
    return rejected


def qualify(out):
    require(not out.exists(), "new output required")
    with tempfile.TemporaryDirectory() as temp:
        work = Path(temp).resolve()
        require(Path.cwd() not in work.parents, "consumer must be outside checkout")
        project = work / "consumer"
        project.mkdir()
        revision = subprocess.check_output(["git", "rev-parse", "HEAD"], text=True).strip()
        first = work / "first"
        digest = build(first)
        files = snapshot(first)
        require(build(work / "second") == digest and snapshot(work / "second") == files,
                "builds differ")
        rejected = refusals(work, files, revision)
        for name in ["archive.py", "consumer.mjs", "associations.json", "index-0.1.schema.json"]:
            shutil.copyfile(Path(__file__).parent / name, project / name)
        shutil.copyfile("scripts/test/package-network-deny.mjs", project / "deny.mjs")
        for name in ["agents.yaml", "project.yaml"]:
            shutil.copyfile(Path("specification/1.0/examples/minimal") / name, project / name)
        # Only the preinstalled, locked third-party modules enter the consumer.
        for package in json.loads(Path("package-lock.json").read_bytes())["packages"]:
            if package:
                require(package.startswith("node_modules/"), "non-package input")
                shutil.copytree(package, project / package)
        env = {"PATH": os.environ["PATH"], "HOME": str(project)}
        directory = subprocess.check_output([sys.executable, "-IB", "archive.py", "verify",
            str(first), revision, digest, "verified"], cwd=project, env=env, text=True).strip()
        result = subprocess.run(["node", "--import", "./deny.mjs", "consumer.mjs", directory],
                                cwd=project, env=env, text=True, capture_output=True)
        require(result.returncode == 0 and not result.stderr, result.stderr)
        evidence = json.loads(result.stdout)
        require(evidence["revision"] == revision and len(evidence["examples"]) == 2, "consumer")
        evidence.update(checksumsSha256=digest, hashes={k: sha(v) for k,v in files.items()},
                        rejected=rejected, builds=2, signed=False, published=False,
                        python=sys.version.split()[0], node=subprocess.check_output(
                            ["node", "--version"], text=True).strip(),
                        lockSha256=sha(Path("package-lock.json").read_bytes()))
        out.mkdir(mode=0o700)
        shutil.copytree(first, out / "candidate")
        (out / "evidence.json").write_bytes(encode(evidence))
        print(encode(evidence).decode())


if __name__ == "__main__":
    qualify(Path(sys.argv[1]))
