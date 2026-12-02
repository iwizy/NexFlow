import assert from "node:assert/strict";
import {createHash} from "node:crypto";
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
  assert.deepEqual(verifyBuildNpm(npm),receipt);
  console.log(JSON.stringify({scope:"Build npm regression and integrity controls",before:"literal negation defect reproduced",after:"literal !/# controls passed",tamperedTool:"refused",overrides:receipt.overrides.length,
    limits:"Not a dynamic exploit test of every advisory or general-purpose npm API qualification"}));
} finally {rmSync(scratch,{recursive:true,force:true});}
