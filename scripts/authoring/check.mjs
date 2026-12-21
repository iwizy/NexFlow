// Compare both CLIs on the same bytes. Only synthetic examples enter these records.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { stringify } from 'yaml';
import { loadWorkspace } from '../specification/workspace.mjs';
import { createReader, parseText, sha256 } from '../specification/reader.mjs';
import { prepareMigration, restoreMigration } from './migration.mjs';
import { validateSources } from '../../specification/semantics/javascript.mjs';

const base = 'd4ce12f1bf94dacadc400177e5a3ef676d4c0065';
const git = (...args) => execFileSync('git', args, {encoding:'utf8'}).trim();
const read = file => JSON.parse(readFileSync(file,'utf8'));
const scratch = mkdtempSync(path.join(tmpdir(), 'authoring-'));
const reader = createReader();
const before = read('fixtures/authoring/before.json');
const after = [], controls = [];
const names = before.map(row => row.name);
const cli = 'scripts/authoring/cli.mjs';
const frozen = 'scripts/specification/cli.mjs';
function run(entry, args, exit) {
  const child = spawnSync(process.execPath, ['--import','./scripts/test/package-network-deny.mjs',entry,...args],
    {encoding:'utf8',timeout:30000});
  assert.equal(child.status, exit, child.stdout + child.stderr);
  assert.equal(child.stderr,'');
  assert(!child.stdout.includes(scratch));
  const result = JSON.parse(child.stdout);
  assert.equal(result.executionAuthorized,false);
  return result;
}
const fileHash = files => sha256(JSON.stringify(files));
const team = loadWorkspace('examples/minimal-team','project.yaml');
function variant(change) {
  const docs = Object.fromEntries(team.map(({text}) => {
    const doc = parseText(text).value;
    return [doc.kind,doc];
  }));
  change(docs);
  return Object.values(docs).map(value => ({
    source:({Project:'project',ActorSet:'actors',AgentSet:'agents',ProviderSet:'providers'})[value.kind]+'.yaml',
    text:stringify(value,{aliasDuplicateObjects:false})
  }));
}
function refusal(name, sources, reason) {
  const result = prepareMigration(sources);
  assert.equal(result.reason ?? result.status,reason,name);
  assert(!result.files);
  controls.push({name, status:result.status, reason});
}
function roundTrip(sources, profile) {
  const record = prepareMigration(sources);
  assert.equal(record.profile,profile,JSON.stringify(record).slice(0,200));
  assert.equal(record.sourceTuple.authoredVersion,'0.1');
  assert.equal(record.targetTuple.authoredVersion,'1.0');
  assert.equal(record.executionAuthorized,false);
  const target = record.files.map((file,i) => {
    const text = Buffer.from(file.targetBase64,'base64').toString();
    assert.equal(file.originalSha256,sha256(sources[i].text));
    assert.equal(file.targetSha256,sha256(text));
    assert.deepEqual(parseText(text).value,{...parseText(sources[i].text).value,specVersion:'1.0'});
    return {source:file.source,text};
  });
  assert(reader.readSources(target).schemaValid);
  assert.equal(validateSources(target).semantic,'passed-scoped');
  const restored = restoreMigration(JSON.parse(JSON.stringify(record))).sources;
  assert.deepEqual(restored,sources);
  assert.equal(prepareMigration(target).reason,'source-version');
  controls.push({name:profile,status:'prepared',before:fileHash(sources),after:fileHash(target),restored:fileHash(restored)});
  return record;
}

try {
  assert.equal(git('diff','--name-only',base,'--','scripts/specification/migration.mjs','scripts/specification/cli.mjs'), '');
  assert.equal(names.length,8);
  assert.equal(new Set(names).size,8);
  for (const [i,name] of names.entries()) {
    const root = 'examples/'+name, output = path.join(scratch,name+'.json');
    const inputs = loadWorkspace(root,'project.yaml');
    const args = ['migrate','--root',root,'--project','project.yaml','--output',output];
    const common = {name,documents:inputs.length,inputSha256:fileHash(inputs)};
    assert.deepEqual({...common,exit:1,...run(frozen,args,1),written:existsSync(output)}, before[i], name);
    const exit = name === 'minimal-team' ? 0 : 1;
    const result = run(cli,args,exit);
    assert.equal(result.status,exit ? 'unsupported' : 'prepared');
    assert.equal(existsSync(output),!exit);
    const row = {...common,exit,...result,written:existsSync(output)};
    if (!exit) {
      const record = roundTrip(inputs,'actor-team');
      assert.deepEqual(read(output),record);
      const bytes = readFileSync(output);
      assert.equal(sha256(bytes),result.recordSha256);
      run(cli,args,2);
      assert.deepEqual(readFileSync(output),bytes);
      const restored = path.join(scratch,'restored');
      const rollback = ['rollback','--record',output,'--sha256',result.recordSha256,'--output',restored];
      const bad = path.join(scratch,'bad.json');
      const edited = structuredClone(record);
      edited.files[0].targetSha256 = '0'.repeat(64);
      writeFileSync(bad,JSON.stringify(edited,null,2)+'\n');
      run(cli,['rollback','--record',bad,'--sha256',sha256(readFileSync(bad)),'--output',restored],2);
      run(cli,['rollback','--record',output,'--sha256','0'.repeat(64),'--output',restored],2);
      assert(!existsSync(restored));
      assert.equal(run(cli,rollback,0).status,'restored');
      run(cli,rollback,2);
      row.files = record.files.map(({source,originalSha256,targetSha256}) => {
        const bytes = readFileSync(path.join(restored,source));
        assert.deepEqual(bytes,readFileSync(path.join(root,source)));
        return {source,originalSha256,targetSha256,restoredSha256:sha256(bytes)};
      });
      row.relation = record.relation;
      row.semanticCoverage = record.semanticCoverage;
    } else {
      assert(result.reasons.includes('workflow-review'));
      assert(result.reasons.includes('policy-review'));
      assert(result.reasons.includes('additional-modules'));
      if (name !== 'solo-developer') assert.deepEqual(result.reasons.slice(0,7),
        ['D01','D02','D03','D04','D05','D06','D07']);
    }
    assert.deepEqual(loadWorkspace(root,'project.yaml'),inputs);
    after.push(row);
  }

  roundTrip(read('fixtures/specification/1.0/migration.json').sources,'minimal-inert-identity');
  roundTrip(variant(d => {
    delete d.AgentSet;
    delete d.Project.manifests.agents;
    d.ActorSet.actors.pop();
  }), 'human-team');
  const varied = variant(d => { d.ActorSet.actors[1].id = 'writer'; });
  varied[0].text = '# Résumé\r\n' + varied[0].text.replaceAll('\n','\r\n');
  const record = roundTrip(varied,'actor-team');
  assert.deepEqual(record.relation.bridges,[['writer','docs-agent']]);
  for (const [name,mutate] of [
    ['path',r=>r.files[0].source='../escape.yaml'],
    ['source',r=>r.files[0].originalBase64=''],
    ['target',r=>r.files[0].targetBase64=''],
    ['authority',r=>r.relation.maintainers=[]],
    ['version',r=>r.sourceTuple.authoredVersion='1.0'],
    ['schema',r=>r.targetTuple.schemas[0].sha256='changed'],
    ['tool',r=>r.sourceTuple.semanticsSha256='changed'],
    ['profile',r=>r.profile='human-team'],
  ]) {
    const edited = structuredClone(record);
    mutate(edited);
    assert.throws(()=>restoreMigration(edited));
    controls.push({name:'tampered-'+name,status:'rejected'});
  }

  const legacy = read('fixtures/stabilization/migrations.json').identity;
  legacy.deprecatedFields.forEach((key,i) => {
    refusal(key,variant(d=>{ d.AgentSet.agents[0][key] = legacy.before.agents[0][key]; }),'D0'+(i+1));
  });
  refusal('approval-target',variant(d=>{
    d.Project.project.approvalGates = [{id:'review',description:'Gate',appliesTo:['docs-agent']}];
  }),'D08');
  const cases = read('fixtures/interoperability/v1/supplemental.json').schemaCases;
  for (const [id,reason] of [['training-use-before','D09'],['provider-features-before','D10']]) {
    refusal(id,variant(d=>{
      d.ProviderSet = structuredClone(cases.find(c=>c.id===id).input.value);
      d.ProviderSet.metadata.project = 'minimal-team';
      d.Project.manifests.providers = 'providers.yaml';
    }),reason);
  }
  refusal('training consent',variant(d=>{
    d.ProviderSet = structuredClone(cases.find(c=>c.id==='training-use-before').input.value);
    d.ProviderSet.metadata.project = 'minimal-team';
    d.Project.manifests.providers = 'providers.yaml';
    d.ProviderSet.providers[0].constraints.allowTrainingUse = true;
  }),'D09');
  for (const [name,edit] of [
    ['missing bridge',d=>d.ActorSet.actors.pop()],
    ['ambiguous bridge',d=>d.ActorSet.actors.push({...d.ActorSet.actors[1],id:'other'})],
    ['duplicate actor',d=>d.ActorSet.actors.push({...d.ActorSet.actors[0]})],
    ['missing identity',d=>d.ActorSet.actors[1].agentRef.id='absent'],
    ['nonhuman maintainer',d=>d.Project.project.maintainers[0].id='docs-agent'],
    ['unknown policy',d=>d.ActorSet.actors[0].opaqueAuthority=true],
  ]) refusal(name,variant(edit),'outside-identity');
  const reserved = variant(d => d.Project.manifests.actors='aux.yaml');
  reserved.find(file => file.source==='actors.yaml').source = 'aux.yaml';
  refusal('device path',reserved,'nonportable-path');
  refusal('escaped spelling',team.map(({source,text}) => ({
    source,text:text.replace('"0.1"','"0.\\x31"')
  })),'version-spelling');
  refusal('mixed',variant(d=>d.AgentSet.specVersion='1.0'),'invalid-source');
  refusal('wrong project',variant(d=>d.ActorSet.metadata.project='other'),'invalid-source');
  refusal('wrong kind',variant(d=>d.Project.manifests.actors='agents.yaml'),'invalid-source');
  refusal('schema',variant(d=>delete d.ActorSet.actors[0].roles),'invalid-source');
  refusal('duplicate YAML key',[{...team[0],text:team[0].text+'kind: Project\n'},...team.slice(1)],'invalid-source');

  const evidence = {base,before,sourceRevision:git('rev-parse','HEAD'),node:process.versions.node,
    platform:process.platform,arch:process.arch,after,controls};
  if (process.argv[2]) writeFileSync(process.argv[2],JSON.stringify(evidence,null,2)+'\n',{flag:'wx'});
  assert.deepEqual(after,read('fixtures/authoring/after.json'));
  console.log('Eight example comparisons and '+controls.length+' authoring controls passed.');
} finally {
  rmSync(scratch,{recursive:true,force:true});
}
