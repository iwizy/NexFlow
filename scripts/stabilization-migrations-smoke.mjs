#!/usr/bin/env node
// Exercise explicit synthetic authoring fixtures, never rewrite a user's project.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {copyFileSync,mkdtempSync,readFileSync,readdirSync,realpathSync,rmSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {compileSchemaRegistry,loadRepositorySchemaRegistry,validateManifestAssembly} from './lib/schema-validation.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const read=p=>readFileSync(path.join(root,p));
const json=p=>JSON.parse(read(p));
const sha=b=>createHash('sha256').update(b).digest('hex');
const git=(...args)=>execFileSync('git',args,{cwd:root});
const fixture=json('fixtures/stabilization/migrations.json');
const frozen=json('fixtures/interoperability/v1/supplemental.json');
const cases=new Map(frozen.schemaCases.map(c=>[c.id,c]));
const schemaFiles=readdirSync(path.join(root,'schemas')).filter(p=>p.endsWith('.schema.json')).sort();
const registries=new Map();
for(const revision of [fixture.baselineRevision,fixture.previousRevision,fixture.foundationRevision]) {
  assert.match(revision,/^[0-9a-f]{40}$/u);
  git('merge-base','--is-ancestor',revision,'HEAD');
  const schemas=schemaFiles.map(file=>{
    const bytes=git('show',revision+':schemas/'+file);
    if(revision!==fixture.foundationRevision)assert.equal(sha(bytes),sha(read('schemas/'+file)),'Changed schema requires new migration qualification: '+file);
    return JSON.parse(bytes);
  });
  registries.set(revision,compileSchemaRegistry(schemas));
}
const current=await loadRepositorySchemaRegistry();
function observe(value,registry=current) {
  const bytes=JSON.stringify(value);
  const result=validateManifestAssembly({specVersion:'0.1',loadedDocuments:[{source:'fixture.json',manifest:value}]},registry);
  assert.equal(JSON.stringify(value),bytes,'Validator mutated an input');
  return {valid:result.valid,diagnostics:result.diagnostics.map(({code,severity,instancePath,keyword})=>({code,severity,path:instancePath,keyword}))};
}
const observations=[];
for(const route of fixture.routes)for(const phase of ['before','after','conflict']) {
  const item=cases.get(route[phase]);assert(item,route.id);
  const result=observe(item.input.value);
  assert.equal(result.valid,item.expected.valid,item.id);
  assert.deepEqual([...new Set(result.diagnostics.map(d=>d.code))],item.expected.diagnosticCodes,item.id);
  for(const revision of [fixture.baselineRevision,fixture.previousRevision])assert.deepEqual(observe(item.input.value,registries.get(revision)),result,item.id);
  observations.push({id:item.id,route:route.id,phase,inputSha256:sha(JSON.stringify(item.input.value)),...result,semanticChecks:'not-run',executionAuthorized:false});
}
const {identity}=fixture;
const compact=structuredClone(identity.before);
for(const field of identity.deprecatedFields)delete compact.agents[0][field];
assert.deepEqual(compact,identity.after,'Identity fixture changes more than deprecated duplicates');
assert.deepEqual(identity.inventory,['D01','D02','D03','D04','D05','D06','D07']);
for(const phase of ['before','after']) {
  const result=observe(identity[phase]);assert.equal(result.valid,true);
  for(const revision of [fixture.baselineRevision,fixture.previousRevision])assert.deepEqual(observe(identity[phase],registries.get(revision)),result);
  observations.push({id:'agent-identity-'+phase,route:'agent-identity',phase,inputSha256:sha(JSON.stringify(identity[phase])),...result,semanticChecks:'not-run',executionAuthorized:false});
}
for(const field of identity.deprecatedFields) {
  const value=structuredClone(identity.before);value.agents[0][field]=42;
  const result=observe(value);assert.equal(result.valid,false,field+' must remain checked');
  observations.push({id:'agent-invalid-'+field,route:'agent-identity',phase:'invalid',inputSha256:sha(JSON.stringify(value)),...result,semanticChecks:'not-run',executionAuthorized:false});
}
// Test byte restoration and revalidation, including the credential counterexample.
const scratch=realpathSync(mkdtempSync(path.join(tmpdir(),'nexflow-migration-')));
const rollback=[];
try {
  for(const route of [...fixture.routes,{id:'agent-identity',before:identity.before,after:identity.after}]) {
    const before=typeof route.before==='string'?cases.get(route.before).input.value:route.before;
    const after=typeof route.after==='string'?cases.get(route.after).input.value:route.after;
    const bytes=Buffer.from(JSON.stringify(before,null,2)+'\n');
    const saved=path.join(scratch,'original.json'),working=path.join(scratch,'working.json');
    writeFileSync(saved,bytes);writeFileSync(working,JSON.stringify(after,null,2)+'\n');
    assert.equal(observe(JSON.parse(readFileSync(working))).valid,true);
    copyFileSync(saved,working);assert.deepEqual(readFileSync(working),bytes);
    const result=observe(JSON.parse(readFileSync(working)));
    assert.deepEqual(result,observe(before,registries.get(fixture.previousRevision)));
    rollback.push({route:route.id,originalSha256:sha(bytes),restoredSha256:sha(readFileSync(working)),byteRestoration:'passed',pairedCurrentAndPreviousSchemaValid:result.valid,externalEffectsUndone:false});
  }
} finally {rmSync(scratch,{recursive:true,force:true});}
const opaque=cases.get('credential-policy-opaque-before').input.value;
assert.equal(observe(opaque,registries.get(fixture.foundationRevision)).valid,true);
assert.equal(observe(opaque).valid,false);
const unsupported=structuredClone(identity.after);unsupported.specVersion='0.2';
assert.equal(observe(unsupported).valid,false);
// Actual schema annotations must still match all ten compatibility records.
const deprecated=[];
function visit(value,pointer,file) {
  if(!value||typeof value!=='object')return;
  if(value.deprecated===true)deprecated.push({file,pointer});
  for(const [key,child] of Object.entries(value))visit(child,pointer+'/'+key.replaceAll('~','~0').replaceAll('/','~1'),file);
}
for(const file of schemaFiles)visit(json('schemas/'+file),'','schemas/'+file);
assert.equal(deprecated.length,10);
const agents=deprecated.filter(x=>x.file==='schemas/agents.schema.json').map(x=>x.pointer.split('/').pop()).sort();
assert.deepEqual(agents,[...identity.deprecatedFields].sort());
assert.deepEqual(deprecated.filter(x=>x.file!=='schemas/agents.schema.json').map(x=>[x.file,x.pointer.split('/').pop()]).sort(),[
  ['schemas/common.schema.json','appliesTo'],['schemas/providers.schema.json','allowTrainingUse'],['schemas/providers.schema.json','capabilities']
].sort());
assert.deepEqual([...new Set([...fixture.routes.flatMap(r=>r.inventory),...identity.inventory].filter(id=>id.startsWith('D')))].sort(),Array.from({length:10},(_,i)=>'D'+String(i+1).padStart(2,'0')));
console.log(JSON.stringify({task:'NF-123',sourceRevision:git('rev-parse','HEAD').toString().trim(),node:process.versions.node,
  baselineRevision:fixture.baselineRevision,previousRevision:fixture.previousRevision,manifestSpecVersion:'0.1',specificationStatus:'Draft',
  scope:'synthetic authoring/schema qualification; not a migration tool or runtime',runnerSha256:sha(read('scripts/stabilization-migrations-smoke.mjs')),fixtureSha256:sha(read('fixtures/stabilization/migrations.json')),
  frozenSupplementalSha256:sha(read('fixtures/interoperability/v1/supplemental.json')),schemaPins:schemaFiles.map(file=>({path:'schemas/'+file,sha256:sha(read('schemas/'+file))})),
  observations,rollback,deprecatedFields:deprecated,
  retainedCounterexample:{foundationRevision:fixture.foundationRevision,foundationValid:true,currentValid:false,safeAutomaticTranslation:false},
  unsupported:[{case:'manifest 0.2',schemaValid:false},{case:'ambiguous approval or credential intent',automaticMigration:'unsupported'},{case:'runtime/state/credential/external-effect rollback',tested:false}],
  semanticEquivalenceEstablished:false,executionAuthorized:false,stableCoreReady:false},null,2));
