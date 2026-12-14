#!/usr/bin/env node
// Rehearse locally produced source archives; never publish or replace source bytes.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {cpSync,lstatSync,mkdirSync,mkdtempSync,readFileSync,readdirSync,realpathSync,rmSync,writeFileSync} from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const [target,out]=process.argv.slice(2);
const targets={'linux-amd64':['linux','x64'],'macos-arm64':['darwin','arm64'],'windows-amd64':['win32','x64']};
assert.deepEqual([process.platform,process.arch],targets[target]);assert.equal(process.versions.node,'26.15.0');
const runners={'linux-amd64':'ubuntu-24.04','macos-arm64':'macos-15','windows-amd64':'windows-2025'};
const systemVersion=process.platform==='darwin'?execFileSync('sw_vers',['-productVersion'],{encoding:'utf8'}).trim()
  :process.platform==='win32'?execFileSync('powershell.exe',['-NoProfile','-NonInteractive','-Command','(Get-CimInstance Win32_OperatingSystem).Caption'],{encoding:'utf8'}).trim()
  :readFileSync('/etc/os-release','utf8').split('\n').filter(line=>/^(ID|VERSION_ID)=/u.test(line)).join(' ');
const agreedOSMatches=process.platform==='darwin'?systemVersion.startsWith('15.')
  :process.platform==='win32'?/Windows Server 2025/u.test(systemVersion):/ID=ubuntu/u.test(systemVersion)&&/VERSION_ID="24[.]04"/u.test(systemVersion);
if(process.env.CI==='true')assert(agreedOSMatches,'Actual OS must match the declared native runner cohort');
const source=process.cwd(),git=(...args)=>execFileSync('git',args,{cwd:source,maxBuffer:64*1024*1024});
assert.equal(git('status','--porcelain','--untracked-files=normal').toString().trim(),'','Use a clean exact revision');
const revision=git('rev-parse','HEAD').toString().trim();
const sha=b=>createHash('sha256').update(b).digest('hex');
const scratch=realpathSync(mkdtempSync(path.join(os.tmpdir(),'nexflow-09-source-')));
const tree=git('ls-tree','-rz','HEAD').toString().split('\0').filter(Boolean).map(row=>{
  const split=row.indexOf('\t'),[mode,type,oid]=row.slice(0,split).split(' '),file=row.slice(split+1);
  assert(type==='blob'&&['100644','100755'].includes(mode));
  assert(!path.posix.isAbsolute(file)&&!/[\\:\u0000-\u001f]/u.test(file)&&file.split('/').every(p=>p&&p!=='.'&&p!=='..'));
  return {path:file,mode,oid};
});
try{
  // Windows runner checkout policy must not rewrite bytes in a source artifact.
  const archiveFile=path.join(scratch,'source.tar');
  git('-c','core.autocrlf=false','archive','--format=tar','--output='+archiveFile,'HEAD');
  const archive=readFileSync(archiveFile);
  const extracted=path.join(scratch,'source');mkdirSync(extracted);
  const tar=process.platform==='win32'?path.join(process.env.SystemRoot,'System32','tar.exe'):'tar';
  const entries=execFileSync(tar,['-tf',archiveFile],{encoding:'utf8'}).split(/\r?\n/u).filter(Boolean);
  assert(entries.every(file=>!path.posix.isAbsolute(file)&&!/[\\:\u0000-\u001f]/u.test(file)&&file.replace(/\/$/u,'').split('/').every(p=>p&&p!=='.'&&p!=='..')));
  execFileSync(tar,['-xf',archiveFile,'-C',extracted]);
  function verifyBlobs(){
    for(const entry of tree){
      const file=path.join(extracted,entry.path);assert(lstatSync(file).isFile());
      const bytes=readFileSync(file),blob=createHash('sha1').update(Buffer.from('blob '+bytes.length+'\0')).update(bytes).digest('hex');
      assert.equal(blob,entry.oid,entry.path);
    }
  }
  function files(root,prefix=''){
    return readdirSync(root).sort().flatMap(name=>{
      const file=path.join(root,name),relative=prefix+name,stat=lstatSync(file);assert(!stat.isSymbolicLink());
      return stat.isDirectory()?files(file,relative+'/'):[relative];
    });
  }
  assert.deepEqual(files(extracted).sort(),tree.map(x=>x.path).sort());verifyBlobs();
  // Dependencies and Git objects are explicit prerequisites; authored source
  // files always remain the extracted archive's bytes.
  cpSync(path.join(source,'node_modules'),path.join(extracted,'node_modules'),{recursive:true});
  cpSync(path.join(source,'packages/validation/node_modules'),path.join(extracted,'packages/validation/node_modules'),{recursive:true});
  const metadata=path.join(scratch,'metadata.git');execFileSync('git',['clone','--quiet','--bare','--shared',source,metadata]);
  execFileSync('git',['--git-dir='+metadata,'update-ref','refs/heads/source-review',revision]);
  execFileSync('git',['--git-dir='+metadata,'symbolic-ref','HEAD','refs/heads/source-review']);
  const env={...process.env,GIT_DIR:metadata,GIT_WORK_TREE:extracted};
  execFileSync('git',['read-tree','HEAD'],{cwd:extracted,env});
  const run=args=>execFileSync(process.execPath,args,{cwd:extracted,env,encoding:'utf8',maxBuffer:16*1024*1024});
  run(['packages/validation/scripts/build.mjs']);run(['packages/cli/scripts/build.mjs']);
  const checks=[];let reviewOutcome=null;
  for(const file of ['scripts/validate-schemas.mjs','scripts/interoperability-corpus-smoke.mjs','scripts/stabilization-migrations-smoke.mjs','scripts/release-0-9-readiness-smoke.mjs']){
    const output=run([file]);checks.push({command:file,exitCode:0,outputSha256:sha(output)});
    if(file.endsWith('release-0-9-readiness-smoke.mjs')){
      reviewOutcome=JSON.parse(output);assert.equal(reviewOutcome.releaseReady,true);
      assert.equal(reviewOutcome.policyAccepted,true);assert.equal(reviewOutcome.publicationAuthorized,false);
    }
    if(file.endsWith('stabilization-migrations-smoke.mjs')){
      const result=JSON.parse(output);assert.equal(result.sourceRevision,revision);assert.equal(result.observations.length,24);assert.equal(result.rollback.length,6);
    }
  }
  for(const operation of ['validate','inspect','graph']){
    const output=run(['--import','./scripts/test/no-runtime-deny.mjs','packages/cli/dist/main.js',operation,'--root',path.join(extracted,'examples/minimal-team'),'--format=json']);
    const result=JSON.parse(output);assert.equal(result.exitCode,0);assert.equal(result.executionAuthorized,false);assert.equal(result.checks.runtime,'not-run');
    checks.push({command:'reference-cli '+operation,exitCode:0,outputSha256:sha(output),executionAuthorized:false});
  }
  verifyBlobs();
  const report={task:'NF-124',revision,target,environment:{platform:process.platform,architecture:process.arch,osRelease:os.release(),systemVersion,cpuClass:os.cpus()[0].model,node:process.versions.node,requestedRunner:runners[target],agreedOSMatches,cohort:agreedOSMatches?'declared-target-OS':'supplemental-host-drift'},
    sourceArchiveSha256:sha(archive),sourceArchiveBytes:archive.length,gitBlobs:tree.length,gitTree:git('rev-parse','HEAD^{tree}').toString().trim(),
    sourceBeforeAndAfter:'all Git blobs identical',prerequisites:'Locked dependencies and full Git objects provisioned separately; compiled outputs generated from extracted source',
    checks,prepublicationRehearsal:true,publicDownloadVerified:false,nativePackageLifecycleVerified:false,osContainmentClaimed:false,signaturesVerified:false,releaseReady:reviewOutcome.releaseReady,releaseOutcome:reviewOutcome.releaseOutcome,policyAccepted:true,publicationAuthorized:false};
  mkdirSync(path.dirname(path.resolve(out)),{recursive:true});writeFileSync(out,JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({target,revision,gitBlobs:tree.length,checks:checks.length,preparation:'passed',releaseReady:reviewOutcome.releaseReady,publicationAuthorized:false}));
}finally{rmSync(scratch,{recursive:true,force:true});}
