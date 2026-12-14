"""Verify the two named public v1.0.0 source assets against the exact Git tag."""

import argparse
import hashlib
import json
import os
import platform
import re
import shutil
import stat
import subprocess
import tarfile
import tempfile
import urllib.request
import zipfile
from pathlib import Path, PurePosixPath

TAG = 'v1.0.0'
COMMIT = 'de282a366d037c64badb802b2b1d23564cae5477'
TREE = '60cef11b8b99500c37f26c65f98e5699108e23a8'
PREFIX = 'NexFlow-v1.0.0'
FILES = (f'{PREFIX}.zip', f'{PREFIX}.tar.gz')
PUBLIC = f'https://github.com/iwizy/NexFlow/releases/download/{TAG}/'
TARGETS = {
    'linux-amd64': ('Linux', {'x86_64', 'amd64'}, 'ubuntu-24.04'),
    'macos-arm64': ('Darwin', {'arm64', 'aarch64'}, 'macos-15'),
    'windows-amd64': ('Windows', {'amd64', 'x86_64'}, 'windows-2025'),
}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def run(args, cwd, env=None):
    return subprocess.run(args, cwd=cwd, env=env, stdout=subprocess.PIPE, check=True, timeout=180).stdout


def sha256(data):
    return hashlib.sha256(data).hexdigest()


def tracked(repo):
    require(run(['git', 'rev-parse', f'{COMMIT}^{{tree}}'], repo).decode().strip() == TREE, 'Git tree mismatch')
    files = {}
    for item in run(['git', 'ls-tree', '-rz', COMMIT], repo).decode().rstrip('\0').split('\0'):
        metadata, name = item.split('\t', 1)
        mode, kind, oid = metadata.split()
        require(kind == 'blob' and mode in {'100644', '100755'}, f'Unexpected Git entry {name}')
        files[name] = {'gitBlob': oid, 'mode': mode}
    require(len(files) == 1309, 'Unexpected source count')
    require(len({name.casefold() for name in files}) == len(files), 'Case-colliding source paths')
    return files


def inspect_file(name, content, expected):
    git_blob = hashlib.sha1(f'blob {len(content)}\0'.encode() + content).hexdigest()
    require(git_blob == expected['gitBlob'], f'Git blob mismatch: {name}')
    return {'path': name, **expected, 'bytes': len(content), 'sha256': sha256(content)}


def extract_verified(archive_path, destination, expected):
    allowed_dirs = {str(parent) for name in expected for parent in PurePosixPath(name).parents if str(parent) != '.'}
    seen, extracted = set(), {}

    def accept(raw_name, is_dir, read):
        name = raw_name.removesuffix('/') if is_dir else raw_name
        parts = name.split('/')
        require(parts[0] == PREFIX and all(part not in {'', '.', '..'} and not re.search(r'[\\:\x00-\x1f]', part) and not part.endswith(('.', ' ')) for part in parts), f'Unsafe archive name: {name}')
        require(name.casefold() not in seen, f'Duplicate archive entry: {name}')
        seen.add(name.casefold())
        relative = '/'.join(parts[1:])
        if is_dir:
            require(not relative or relative in allowed_dirs, f'Unexpected directory: {relative}')
            return
        require(relative in expected, f'Unexpected source file: {relative}')
        content = read()
        extracted[relative] = inspect_file(relative, content, expected[relative])
        target = destination.joinpath(*parts[1:])
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(content)
        if os.name != 'nt':
            target.chmod(int(expected[relative]['mode'][-3:], 8))

    if archive_path.suffix == '.zip':
        with zipfile.ZipFile(archive_path) as archive:
            for info in archive.infolist():
                file_type = stat.S_IFMT(info.external_attr >> 16)
                require(file_type in ({0, stat.S_IFDIR} if info.is_dir() else {0, stat.S_IFREG}), f'Unsupported ZIP entry: {info.filename}')
                accept(info.filename, info.is_dir(), lambda: archive.read(info))
    else:
        with tarfile.open(archive_path, 'r:gz') as archive:
            for info in archive:
                require(info.isdir() or info.isfile() and not info.issparse(), f'Unsupported TAR entry: {info.name}')
                accept(info.name, info.isdir(), lambda: archive.extractfile(info).read())
    require(extracted.keys() == expected.keys(), 'Archive file list differs from the tag')
    return [extracted[name] for name in sorted(extracted)]


def download(name, out, max_bytes):
    request = urllib.request.Request(PUBLIC + name, headers={'User-Agent': 'NexFlow public source verification'})
    with urllib.request.urlopen(request, timeout=60) as response:
        require(response.status == 200 and response.url.startswith('https://'), f'Public download failed: {name}')
        data = response.read(max_bytes + 1)
    require(len(data) <= max_bytes, f'Unexpected download size: {name}')
    out.write_bytes(data)
    return {'name': name, 'bytes': len(data), 'sha256': sha256(data)}


def native_environment(target, repo):
    family, architectures, requested = TARGETS[target]
    actual = platform.system()
    machine = platform.machine().lower()
    require(actual == family and machine in architectures, f'Unexpected native target: {actual} {machine}')
    if actual == 'Windows':
        version = run(['powershell.exe', '-NoProfile', '-NonInteractive', '-Command', '(Get-CimInstance Win32_OperatingSystem).Caption'], repo).decode().strip()
        require('Windows Server 2025' in version, f'Unexpected Windows runner: {version}')
    elif actual == 'Darwin':
        version = platform.mac_ver()[0]
        require(version.startswith('15.'), f'Unexpected macOS runner: {version}')
    else:
        distro = platform.freedesktop_os_release()
        version = f"{distro['ID']} {distro['VERSION_ID']}"
        require(version == 'ubuntu 24.04', f'Unexpected Linux runner: {version}')
    node = json.loads(run(['node', '-p', 'JSON.stringify({platform:process.platform,arch:process.arch,version:process.versions.node,cpu:require("node:os").cpus()[0].model})'], repo))
    require(node['version'] == '26.15.0', 'Node version mismatch')
    require(node['arch'] == ('arm64' if target == 'macos-arm64' else 'x64'), 'Node architecture mismatch')
    return {'runner': requested, 'imageVersion': os.environ.get('ImageVersion'), 'machine': machine, 'system': actual, 'systemVersion': version, 'kernel': platform.release(), 'python': platform.python_version(), 'node': node}


def qualify(root, repo, deps, temp, target, label, expected, before, out):
    shutil.copytree(deps, root / 'node_modules', symlinks=True)
    metadata = temp / f'{label}.git'
    run(['git', 'clone', '--quiet', '--bare', '--shared', str(repo), str(metadata)], repo)
    run(['git', '--git-dir', str(metadata), 'update-ref', 'refs/heads/source-review', COMMIT], repo)
    run(['git', '--git-dir', str(metadata), 'symbolic-ref', 'HEAD', 'refs/heads/source-review'], repo)
    run(['git', '--git-dir', str(metadata), 'config', 'core.autocrlf', 'false'], repo)
    if os.name == 'nt':
        run(['git', '--git-dir', str(metadata), 'config', 'core.filemode', 'false'], repo)
    env = dict(os.environ, GIT_DIR=str(metadata), GIT_WORK_TREE=str(root), NEXFLOW_TEST_WRITE_ROOT='')
    run(['git', 'read-tree', 'HEAD'], root, env)
    checks = []
    authoring = out / f'authoring-{label}.json'
    readiness = out / f'readiness-{label}.json'
    commands = [
        ('schemas', ['scripts/validate-schemas.mjs']),
        ('corpus', ['scripts/interoperability-corpus-smoke.mjs']),
        ('authoring and bounded migration', ['scripts/specification-smoke.mjs', '--target', target, '--report', str(authoring)]),
        ('revision-bound release readiness', ['scripts/release-1-0-readiness-smoke.mjs', str(readiness)]),
    ]
    for command, args in commands:
        result = run(['node', *args], root, env)
        checks.append({'check': command, 'exitCode': 0, 'outputSha256': sha256(result)})
    author = json.loads(authoring.read_bytes())
    review = json.loads(readiness.read_bytes())
    require(author['sourceRevision'] == review['producerRevision'] == COMMIT and author['assertions'] == 157, 'Authoring/readiness receipt mismatch')
    require(review['technicalReadiness'] == 'ready-with-notes' and review['sourceTree'] == TREE, 'Readiness changed')
    for op in ('validate', 'inspect'):
        result = run(['node', '--import', './scripts/test/no-runtime-deny.mjs', 'scripts/specification/cli.mjs', op, '--root', 'specification/1.0/examples/minimal', '--project', 'project.yaml'], root, env)
        report = json.loads(result)
        require(report['schemaValid'] and not report['executionAuthorized'] and report['checks']['runtime'] == 'not-run', f'Unexpected CLI result: {op}')
        checks.append({'check': op, 'exitCode': 0, 'outputSha256': sha256(result), 'executionAuthorized': False})
    after = []
    for name in sorted(expected):
        file = root / name
        require(file.is_file() and not file.is_symlink(), f'Tracked path changed type: {name}')
        after.append(inspect_file(name, file.read_bytes(), expected[name]))
    require(after == before and not run(['git','status','--porcelain','--untracked-files=normal'], root, env), 'Extracted source changed')
    return {'checks': checks, 'trackedBeforeSha256': inventory_digest(before), 'trackedAfterSha256': inventory_digest(after), 'authoringAssertions': author['assertions']}


def inventory_digest(files):
    return sha256(json.dumps(files, ensure_ascii=False, sort_keys=True, separators=(',', ':')).encode())


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--repo', type=Path, required=True)
    parser.add_argument('--deps', type=Path)
    parser.add_argument('--out', type=Path, required=True)
    parser.add_argument('--target', choices=TARGETS)
    parser.add_argument('--checksums-sha256', required=True)
    args = parser.parse_args()
    require(bool(args.target) == bool(args.deps), 'Native target and dependency tree must be supplied together')
    repo, out = args.repo.resolve(), args.out.resolve()
    out.mkdir(parents=True, exist_ok=True)
    require(run(['git', 'rev-parse', f'refs/tags/{TAG}^{{commit}}'], repo).decode().strip() == COMMIT, 'Tag commit mismatch')
    blobs = tracked(repo)
    evidence = {'tag': TAG, 'commit': COMMIT, 'tree': TREE, 'gitBlobs': len(blobs), 'archives': [], 'publicDownloadVerified': False, 'nativeOfflineVerified': False, 'scope': 'published source, static validation and bounded migration'}
    if args.target:
        evidence['target'] = args.target
        evidence['environment'] = native_environment(args.target, repo)
    with tempfile.TemporaryDirectory(prefix='nf100-') as name:
        temp = Path(name)
        checksum = download('SHA256SUMS', temp / 'SHA256SUMS', 8192)
        require(checksum['sha256'] == args.checksums_sha256, 'Public checksum manifest digest mismatch')
        sums = dict((file, digest) for digest, file in (line.split('  ', 1) for line in (temp / 'SHA256SUMS').read_text().splitlines()))
        packet = download('PUBLICATION.json', temp / 'PUBLICATION.json', 65536)
        require(packet['sha256'] == sums['PUBLICATION.json'], 'Publication record checksum mismatch')
        publication = json.loads((temp / 'PUBLICATION.json').read_bytes())
        require(publication['commit'] == COMMIT and publication['tree'] == TREE, 'Publication record references different source')
        artifacts = {a['name']: a for a in publication['archives']}
        require(artifacts.keys() == set(FILES), 'Unexpected archive set in publication record')
        previous_digest = None
        for label, file in zip(('zip', 'tar-gz'), FILES):
            entry = artifacts[file]
            local = temp / file
            received = download(file, local, entry['bytes'])
            require(received == entry and sums[file] == received['sha256'], f'Public size or SHA-256 mismatch: {file}')
            root = temp / label
            before = extract_verified(local, root, blobs)
            digest = inventory_digest(before)
            require(digest == publication['sourceInventoryDigest'] and (previous_digest is None or digest == previous_digest), 'Source inventory mismatch')
            previous_digest = digest
            result = {**received, 'trackedSha256': digest}
            if args.target:
                result.update(qualify(root, repo, args.deps.resolve(), temp, args.target, label, blobs, before, out))
            evidence['archives'].append(result)
        evidence['publicDownloadVerified'] = True
        evidence['nativeOfflineVerified'] = bool(args.target)
    (out / 'verification.json').write_text(json.dumps(evidence, indent=2) + '\n')
    print(json.dumps(evidence))


if __name__ == '__main__':
    main()
