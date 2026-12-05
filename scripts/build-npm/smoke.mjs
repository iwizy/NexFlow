import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {spawnSync} from "node:child_process";
import {mkdtempSync,readFileSync,rmSync,writeFileSync} from "node:fs";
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
  console.log(JSON.stringify({scope:"Build npm regression and integrity controls",before:"literal negation defect reproduced",after:"literal !/# controls passed",tamperedTool:"refused before executable load",completeInput:"late integrity/transport refused; valid full stream passed with and without cache",overrides:receipt.overrides.length,
    limits:"Not a dynamic exploit test of every advisory or general-purpose npm API qualification"}));
} finally {rmSync(scratch,{recursive:true,force:true});}
