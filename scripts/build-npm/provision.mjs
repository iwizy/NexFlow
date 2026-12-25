// Maintainer build tool only. Never imported by a delivered NexFlow package.
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {execFileSync} from "node:child_process";
import {appendFileSync,chmodSync,existsSync,lstatSync,mkdirSync,readFileSync,readdirSync,rmSync,writeFileSync} from "node:fs";
import {createRequire} from "node:module";
import path from "node:path";
import {fileURLToPath,pathToFileURL} from "node:url";

const pinsFile=new URL("./pins.json",import.meta.url),pinBytes=readFileSync(pinsFile);
const compatibilityBytes=readFileSync(new URL("./tar8-compatibility.json",import.meta.url));
const compatibility=JSON.parse(compatibilityBytes);
export const pins=JSON.parse(pinBytes);
const hash=(bytes,algorithm="sha256")=>createHash(algorithm).update(bytes).digest("hex");
const marker=".nexflow-build-tool.json";
function tree(root,prefix="") {
  return readdirSync(root).sort().flatMap(name=>{
    if(!prefix&&name===marker)return [];
    const relative=prefix+name,file=path.join(root,name),stat=lstatSync(file);
    assert.ok(!stat.isSymbolicLink(),"No linked build tool files");
    if(stat.isDirectory())return tree(file,relative+"/");
    assert.ok(stat.isFile());return [{path:relative,sha256:hash(readFileSync(file))}];
  });
}
// Project creation is outside the isolated build command set. Remove the
// command, aliases and dependency edge as well as both installed modules.
function omitInitializer(root) {
  assert.deepEqual(pins.omitInit.map(p=>p.path),["package.json","lib/utils/cmd-list.js"]);
  for(const patch of pins.omitInit) {
    const file=path.join(root,patch.path);
    let source=readFileSync(file,"utf8");
    assert.equal(hash(source),patch.beforeSha256,patch.path);
    for(const line of patch.lines) {
      assert.equal(source.split(line+"\n").length,2);
      source=source.replace(line+"\n","");
    }
    assert.equal(hash(source),patch.afterSha256,patch.path);
    writeFileSync(file,source);
  }
  rmSync(path.join(root,"lib/commands/init.js"));
  for(const [name,version] of [["init-package-json","8.2.5"],["promzard","3.0.1"]]) {
    const directory=path.join(root,"node_modules",name);
    const metadata=JSON.parse(readFileSync(path.join(directory,"package.json")));
    assert.equal(metadata.name,name);
    assert.equal(metadata.version,version);
    rmSync(directory,{recursive:true});
  }
}
// The replaced parser was the only consumer of this bundled module.
function omitUnusedEscape(root) {
  const directory=path.join(root,"node_modules/cssesc");
  const metadata=JSON.parse(readFileSync(path.join(directory,"package.json")));
  assert.equal(metadata.name,"cssesc");
  assert.equal(metadata.version,"3.0.0");
  rmSync(directory,{recursive:true});
}
function checkReplacements(root) {
  const require=createRequire(pathToFileURL(path.join(root,"package.json")));
  const semver=require("semver"),changed=pins.archives.filter(p=>p.name!=="npm");
  // Check every installed copy, not merely the top-level require result.
  const locations=[];
  function visit(directory) {
    const metadata=JSON.parse(readFileSync(path.join(directory,"package.json")));
    assert.ok(!["promzard","init-package-json"].includes(metadata.name),"Unexpected initializer dependency");
    const replacement=changed.find(p=>p.name===metadata.name);
    if(replacement)assert.equal(metadata.version,replacement.version,"Stale nested tool dependency");
    for(const [name,range] of Object.entries(metadata.dependencies??{})) {
      let location=directory,selected;
      while(location.startsWith(root)) {
        const file=path.join(location,"node_modules",name,"package.json");
        if(existsSync(file)){selected=JSON.parse(readFileSync(file));break;}
        if(location===root)break;location=path.dirname(location);
      }
      if(!selected){assert.ok(metadata.optionalDependencies?.[name],`Missing ${metadata.name}: ${name}`);continue;}
      if(name==="postcss-selector-parser")assert.ok(semver.satisfies(selected.version,range),"Incompatible query parser");
      const override=changed.find(p=>p.name===name);
      assert.ok(semver.satisfies(selected.version,override?override.version:range),`${metadata.name}: ${name}`);
      if(override)locations.push({consumer:metadata.name,consumerVersion:metadata.version,name,declaredRange:range,selected:override.version});
    }
    const modules=path.join(directory,"node_modules");if(!existsSync(modules))return;
    for(const name of readdirSync(modules).sort()) {
      if(name.startsWith("."))continue;
      for(const entry of name.startsWith("@")?readdirSync(path.join(modules,name)).map(n=>name+"/"+n):[name]) {
        const child=path.join(modules,entry);
        if(existsSync(path.join(child,"package.json")))visit(child);
      }
    }
  }
  visit(root);
  for(const p of changed)assert.equal(require(p.name+"/package.json").version,p.version);
  return locations;
}
export function verifyBuildNpm(cli) {
  const root=path.resolve(path.dirname(cli),"..");
  assert.equal(path.basename(cli),"npm-cli.js");
  assert.ok(existsSync(path.join(root,marker)),"Provision the pinned isolated build npm before packaging");
  const receipt=JSON.parse(readFileSync(path.join(root,marker)));
  assert.equal(receipt.pinsSha256,hash(pinBytes));
  assert.equal(receipt.compatibilitySha256,hash(compatibilityBytes));
  assert.equal(receipt.provisionerSha256,hash(readFileSync(fileURLToPath(import.meta.url))));
  assert.equal(receipt.treeSha256,pins.treeSha256,"Tool tree must match the source-controlled digest");
  assert.equal(receipt.treeSha256,hash(JSON.stringify(tree(root))));
  assert.deepEqual(receipt.overrides,checkReplacements(root));
  assert.equal(JSON.parse(readFileSync(path.join(root,"package.json"))).version,pins.npm);
  return receipt;
}
export async function provisionBuildNpm(output) {
  output=path.resolve(output);
  assert.ok(!existsSync(output),"Use a new private build-tool directory");
  assert.ok(Number(process.versions.node.split(".")[0])>=22);
  mkdirSync(output,{recursive:true});
  const root=path.join(output,"npm"),downloads=path.join(output,"archives");mkdirSync(downloads);
  const hostTar=process.platform==="win32"?path.join(process.env.SystemRoot,"System32","tar.exe"):"/usr/bin/tar";
  try {
    for(const p of pins.archives) {
      const url=new URL(p.url);assert.equal(url.origin,"https://registry.npmjs.org");
      const response=await fetch(url,{redirect:"error",signal:AbortSignal.timeout(60000)});assert.ok(response.ok);
      const bytes=Buffer.from(await response.arrayBuffer());
      assert.equal(bytes.length,p.bytes);assert.equal(hash(bytes),p.sha256);
      assert.equal("sha512-"+createHash("sha512").update(bytes).digest("base64"),p.integrity);
      const archive=path.join(downloads,p.name.replace("@","").replaceAll("/","-")+".tgz");writeFileSync(archive,bytes);
      // Only fixed, integrity-verified registry inputs reach the host tar bootstrap.
      // No vulnerable npm/tar library processes these downloaded archives.
      const entries=execFileSync(hostTar,["-tf",archive],{encoding:"utf8",maxBuffer:4*1024*1024}).trim().split(/\r?\n/u);
      assert.ok(entries.length>0&&entries.length<=4096);
      assert.ok(entries.every(n=>n.startsWith("package/")&&!/[\\:\u0000-\u001f]/u.test(n)&&n.replace(/\/$/u,"").split("/").every(c=>c&&c!=="."&&c!=="..")));
      const types=execFileSync(hostTar,["-tvf",archive],{encoding:"utf8",maxBuffer:4*1024*1024}).trim().split(/\r?\n/u);
      assert.equal(types.length,entries.length);assert.ok(types.every(line=>/^[d-]/u.test(line)),"No archive links or special files");
      const destination=p.name==="npm"?root:path.join(root,"node_modules",p.name);
      rmSync(destination,{recursive:true,force:true});mkdirSync(destination,{recursive:true});
      execFileSync(hostTar,["-xf",archive,"--strip-components=1","-C",destination]);
      const metadata=JSON.parse(readFileSync(path.join(destination,"package.json")));
      assert.equal(metadata.name,p.name);assert.equal(metadata.version,p.version);
    }
    omitInitializer(root);
    omitUnusedEscape(root);
    for(const patch of compatibility.patches) {
      assert.ok(!path.isAbsolute(patch.path)&&patch.path.split("/").every(c=>c&&c!=="."&&c!==".."));
      const file=path.join(root,patch.path);let source=readFileSync(file,"utf8");
      assert.equal(hash(source),patch.beforeSha256,"Unexpected upstream consumer source");
      for(const {before,after} of patch.replacements) {
        assert.equal(source.split(before).length,2,"Compatibility patch must match once");source=source.replace(before,after);
      }
      assert.equal(hash(source),patch.afterSha256);writeFileSync(file,source);
    }
    const receipt={formatVersion:1,upstreamNpm:pins.npm,overlayRevision:pins.overlayRevision,
      pinsSha256:hash(pinBytes),provisionerSha256:hash(readFileSync(fileURLToPath(import.meta.url))),
      compatibilitySha256:hash(compatibilityBytes),compatibility:compatibility.patches.map(({path,beforeSha256,afterSha256})=>({path,beforeSha256,afterSha256})),
      treeSha256:hash(JSON.stringify(tree(root))),archives:pins.archives.map(({name,version,integrity,sha256})=>({name,version,integrity,sha256})),
      overrides:checkReplacements(root),
      boundary:"Qualified ci/pack/local install/uninstall only; explicit major overrides, not an upstream npm release or general npm compatibility claim",
      publisherSignatures:"not independently verified; pinned HTTPS bytes and checksums only"};
    writeFileSync(path.join(root,marker),JSON.stringify(receipt,null,2)+"\n");
    const cli=path.join(root,"bin/npm-cli.js"),bin=path.join(output,"bin");mkdirSync(bin);
    if(process.platform==="win32")writeFileSync(path.join(bin,"npm.cmd"),`@"${process.execPath}" "${cli}" %*\r\n`);
    else {
      const quote=s=>"'"+s.replaceAll("'","'\\''")+"'";
      writeFileSync(path.join(bin,"npm"),`#!/bin/sh\nexec ${quote(process.execPath)} ${quote(cli)} "$@"\n`);chmodSync(path.join(bin,"npm"),0o755);
    }
    verifyBuildNpm(cli);return {cli,bin,receipt};
  } catch(error) {rmSync(output,{recursive:true,force:true});throw error;}
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  const args=process.argv.slice(2);assert.ok(args.length===2||args.length===3&&args[2]==="--github-env");assert.equal(args[0],"--out");
  const result=await provisionBuildNpm(args[1]);
  if(args[2]) {
    assert.ok(process.env.GITHUB_ENV&&process.env.GITHUB_PATH);
    appendFileSync(process.env.GITHUB_ENV,"npm_execpath="+result.cli+"\n");appendFileSync(process.env.GITHUB_PATH,result.bin+"\n");
  }
  console.log(JSON.stringify({upstreamNpm:pins.npm,overlayRevision:pins.overlayRevision,pinsSha256:result.receipt.pinsSha256,treeSha256:result.receipt.treeSha256}));
}
