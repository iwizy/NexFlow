import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {spawnSync} from "node:child_process";
import {existsSync,mkdirSync,mkdtempSync,readFileSync,rmSync,writeFileSync} from "node:fs";
import {createRequire} from "node:module";
import {tmpdir} from "node:os";
import path from "node:path";
import {pathToFileURL} from "node:url";
import {pins,verifyBuildNpm} from "./provision.mjs";

const npm=process.env.npm_execpath;assert.ok(npm,"Select the isolated build npm");
const receipt=verifyBuildNpm(npm),root=path.resolve(path.dirname(npm),"..");
const require=createRequire(pathToFileURL(path.join(root,"package.json")));
const tar=require("tar"),fixed=require("minimatch");
const scratch=mkdtempSync(path.join(tmpdir(),"nexflow-npm-regression-"));
try {
  const baseline=path.join(path.dirname(root),"archives/npm.tgz");
  assert.equal(createHash("sha256").update(readFileSync(baseline)).digest("hex"),pins.archives[0].sha256);
  tar.extractSync({file:baseline,cwd:scratch,strict:true});
  const old=createRequire(pathToFileURL(path.join(scratch,"package/package.json")))("minimatch");
  // Bounded upstream regression: literal input must not become a negated glob.
  assert.equal(old.minimatch("unrelated",old.escape("!literal")),true);
  for(const literal of ["!literal","#literal"]) {
    assert.equal(fixed.minimatch(literal,fixed.escape(literal)),true);
    assert.equal(fixed.minimatch("unrelated",fixed.escape(literal)),false);
  }
  // GHSA-3924-r96c-gp9w: untrusted option keys must not poison another call.
  for(const [index,options] of [JSON.parse('{"__proto__":{"nocase":true}}'),
    Object.defineProperty({},"__proto__",{value:{nocase:true},enumerable:true})].entries()) {
    const pattern=`cache-control-${index}.txt`,file=pattern.toUpperCase();
    assert.equal(fixed.minimatch(file,pattern,options),false);
    assert.equal(fixed.minimatch(file,pattern),false);
    assert.equal(fixed.minimatch(file,pattern,{nocase:true}),true);
    assert.equal(fixed.minimatch(pattern,pattern),true);
  }
  // GHSA-c6wh-w8c3-cv3g: absolute exclusions remain literal under braces.
  const glob=require("glob"),oldGlob=createRequire(pathToFileURL(path.join(scratch,"package/package.json")))("glob");
  for(const directory of ["plain","root{7,8}","root{a,b}"]) {
    const cwd=path.join(scratch,directory);mkdirSync(cwd);
    writeFileSync(path.join(cwd,"keep.txt"),"synthetic-control");writeFileSync(path.join(cwd,"skip.log"),"synthetic-exclusion");
    const options={cwd,root:cwd,ignore:["/skip.log"],platform:process.platform};
    if(directory!=="plain")assert.ok(oldGlob.globSync("*",options).includes("skip.log"));
    assert.deepEqual(glob.globSync("*",options),["keep.txt"]);
    assert.deepEqual(await glob.glob("*",options),["keep.txt"]);
    assert.deepEqual(glob.globSync("*",{cwd,ignore:["*.log"]}),["keep.txt"]);
    assert.deepEqual(glob.globSync("*",{cwd}).sort(),["keep.txt","skip.log"]);
  }
  // Check original consumer ranges as well as the exact replacement version.
  const semver=require("semver");
  const parents=receipt.overrides.filter(row=>row.name==="semver");
  // Only init-package-json left the previous 15-parent set.
  assert.deepEqual(parents.map(row=>row.consumer).sort(),[
    "@npmcli/arborist","@npmcli/config","@npmcli/fs","@npmcli/git",
    "@npmcli/metavuln-calculator","@npmcli/package-json","libnpmexec",
    "libnpmpublish","libnpmversion","node-gyp","npm","npm-install-checks",
    "npm-package-arg","npm-pick-manifest"
  ]);
  // Check the installed npm consumer rather than an unrelated parser on PATH.
  const parserParents=receipt.overrides.filter(row=>row.name==="postcss-selector-parser");
  assert.deepEqual(parserParents,[{consumer:"@npmcli/query",consumerVersion:"5.0.0",
    name:"postcss-selector-parser",declaredRange:"^7.0.0",selected:"7.1.8"}]);
  const fromQuery=createRequire(path.join(root,"node_modules/@npmcli/query/package.json"));
  const parser=fromQuery("postcss-selector-parser/package.json");
  assert.equal(parser.version,parserParents[0].selected);
  assert.ok(semver.satisfies(parser.version,parserParents[0].declaredRange));
  assert.ok(!parser.dependencies.cssesc);
  assert.ok(!existsSync(path.join(root,"node_modules/cssesc")));
  const {parser:parseQuery}=require("@npmcli/query");
  assert.equal(parseQuery(':root > [name="demo"]').toString(),':root>[name="demo"]');
  assert.equal(parseQuery(".prod > .dev").toString(),".prod>.dev");
  assert.throws(()=>parseQuery("[name="));
  const cacheParents=receipt.overrides.filter(row=>row.name==="http-cache-semantics");
  assert.equal(cacheParents.length,1);
  const [http]=cacheParents;
  assert.equal(http.consumer,"make-fetch-happen");
  assert.equal(http.selected,"4.3.0");
  assert.ok(semver.satisfies(http.selected,http.declaredRange));
  const fromFetcher=createRequire(path.join(root,"node_modules/make-fetch-happen/package.json"));
  const CachePolicy=fromFetcher("http-cache-semantics");
  const request={url:"https://example.invalid/",method:"GET",headers:{accept:"text/plain"}};
  for(const [vary,reusable] of [["accept",true],["*",false],["accept, *",false]]) {
    const policy=new CachePolicy(request,{status:200,headers:{vary,"cache-control":"max-age=300"}});
    assert.equal(policy.satisfiesWithoutRevalidation(request),reusable,vary);
  }
  for(const name of ["init-package-json","promzard"]) {
    assert.ok(existsSync(path.join(scratch,"package/node_modules",name,"package.json")));
    assert.ok(!existsSync(path.join(root,"node_modules",name)));
  }
  const commands=require(path.join(root,"lib/utils/cmd-list.js"));
  assert.ok(!existsSync(path.join(root,"lib/commands/init.js")));
  for(const command of ["init","create","innit"]) {
    assert.equal(commands.deref(command),undefined);
    const child=spawnSync(process.execPath,[npm,command,"--yes","--offline","--ignore-scripts","--update-notifier=false"],
      {cwd:scratch,encoding:"utf8",timeout:10000});
    assert.equal(child.status,1);
    assert.ok(child.stdout.includes('Unknown command: "'+command+'"'));
    assert.ok(!existsSync(path.join(scratch,"package.json")));
  }
  for(const {consumer,declaredRange,selected} of parents) {
    assert.equal(selected,"7.8.6");
    assert.ok(semver.satisfies(selected,declaredRange),consumer);
  }
  assert.equal(require("semver/package.json").version,"7.8.6");
  assert.equal(semver.satisfies("7.8.6",">= 7.8.5 < 8"),true);
  assert.equal(semver.satisfies("8.0.0",">= 7.8.5 < 8"),false);
  const globParents=receipt.overrides.filter(row=>row.name==="glob");
  assert.deepEqual(globParents.map(row=>row.consumer).sort(),["@npmcli/map-workspaces","@npmcli/package-json","cacache","npm"]);
  assert.ok(globParents.every(row=>row.declaredRange.startsWith("^13.")&&row.selected==="14.0.6"));
  const metadata=path.join(root,"node_modules/minimatch/package.json"),before=readFileSync(metadata);
  try {writeFileSync(metadata,Buffer.concat([before,Buffer.from(" ")]));assert.throws(()=>verifyBuildNpm(npm));}
  finally {writeFileSync(metadata,before);}
  // Verify before executing any selected-tool module, not only after loading it.
  const entry=require.resolve("tar"),originalEntry=readFileSync(entry);
  try {
    writeFileSync(entry,Buffer.concat([Buffer.from("throw new Error('UNVERIFIED_TOOL_WAS_EXECUTED');\n"),originalEntry]));
    for(const relative of ["../reference-packages.mjs","../reference-cli-smoke.mjs","../reference-validation-smoke.mjs"]) {
      const url=new URL(relative,import.meta.url).href;
      const child=spawnSync(process.execPath,["--input-type=module","-e","await import("+JSON.stringify(url)+")"],{env:process.env,encoding:"utf8",timeout:10000});
      assert.equal(child.error,undefined);assert.equal(child.signal,null);assert.notEqual(child.status,0);
      assert.match(child.stderr,/AssertionError/u);assert.ok(!child.stderr.includes("UNVERIFIED_TOOL_WAS_EXECUTED"));
    }
  } finally {writeFileSync(entry,originalEntry);}
  assert.deepEqual(verifyBuildNpm(npm),receipt);
  // Exercise the real pacote extraction boundary with a valid early TAR end
  // and a later transport/integrity result. TAR completion is not input EOF.
  const Fetcher=require(path.join(root,"node_modules/pacote/lib/fetcher.js"));
  const protectedKeys=require(path.join(root,"node_modules/pacote/lib/util/protected.js"));
  const {Minipass}=require("minipass"),ssri=require("ssri");
  writeFileSync(path.join(scratch,"control.txt"),"synthetic-control");
  const archive=Buffer.concat([...tar.createSync({cwd:scratch,prefix:"package/",portable:true},["control.txt"])]);
  const tail=Buffer.from("synthetic-trailer");
  for(const cacheFetches of [false,true])for(const mode of ["integrity","transport","valid"]) {
    let tailDelivered=false;
    class ChunkedFetcher extends Fetcher {
      get [protectedKeys.cacheFetches]() {return cacheFetches;}
      [protectedKeys.tarballFromResolved]() {
        const source=new Minipass();
        queueMicrotask(()=>{
          source.write(archive);
          setTimeout(()=>{
            tailDelivered=true;
            if(mode==="transport")source.emit("error",Object.assign(new Error("synthetic delayed source failure"),{code:"LATE_SOURCE_ERROR"}));
            else source.end(tail);
          },30);
        });
        return source;
      }
    }
    const expected=mode==="integrity"?Buffer.from("different-expected-trailer"):tail;
    const fetcher=new ChunkedFetcher("./synthetic.tgz",{resolved:"synthetic.tgz",preferOnline:true,cache:path.join(scratch,"stream-cache",String(cacheFetches),mode),
      integrity:String(ssri.fromData(Buffer.concat([archive,expected])))});
    const extraction=fetcher.extract(path.join(scratch,"stream-out-"+mode));
    if(mode==="valid") {
      await extraction;assert.equal(tailDelivered,true,"Must await complete source validation");
      assert.equal(readFileSync(path.join(scratch,"stream-out-valid/control.txt"),"utf8"),"synthetic-control");
    } else await assert.rejects(extraction,error=>error.code===(mode==="integrity"?"EINTEGRITY":"LATE_SOURCE_ERROR"));
  }
  console.log(JSON.stringify({scope:"Build npm regression and integrity controls",before:"literal negation defect reproduced",after:"literal !/# controls passed",tamperedTool:"refused before executable load",completeInput:"late integrity/transport refused; valid full stream passed with and without cache",globIgnore:"sync/async literal roots and relative exclusions passed; previous bundled glob reproduced exclusion failure",matcherCache:"own proto keys refused without poisoning; explicit nocase retained",cachePolicy:http.selected,initializer:"removed and aliases refused",selectorParser:parser.version,semverParentsChecked:parents.length,overrides:receipt.overrides.length,
    limits:"Not a dynamic exploit test of every advisory or general-purpose npm API qualification"}));
} finally {rmSync(scratch,{recursive:true,force:true});}
