import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {mkdtempSync,readFileSync,readdirSync,writeFileSync} from "node:fs";
import path from "node:path";
import Ajv2020 from "ajv/dist/2020.js";
import {parse} from "yaml";

export function testAssembly({check,cli,scratch,repository,directory,bin,consumer,env,effects,reads}) {
  const schema=JSON.parse(readFileSync(path.join(directory,"contracts/assembly.schema.json")));
  const validate=new Ajv2020({strict:false,allErrors:true}).compile(schema);
  const team=path.join(repository,"tooling/assembly/team");
  const files=root=>Object.fromEntries(readdirSync(root).map(f=>[f,readFileSync(path.join(root,f),"utf8")]));
  const original=files(team);
  function variant(change) {
    const root=mkdtempSync(path.join(scratch,"assembly-"));
    const docs=Object.fromEntries(Object.entries(original).map(([name,text])=>[name.split(".")[0],parse(text)]));
    change(docs);
    for(const [name,doc] of Object.entries(docs)) writeFileSync(path.join(root,name+".yaml"),JSON.stringify(doc));
    return root;
  }
  function run(root,agent="docs-agent",json=true,extra=[]) {
    const args=["assembly","--root",root,...(agent?["--agent",agent]:[]),...extra];
    if(json) args.push("--format=json");
    const child=spawnSync(bin,args,{cwd:consumer,encoding:"utf8",timeout:20000,env:{
      ...env,NODE_OPTIONS:`--import=${JSON.stringify(effects)} --import=${JSON.stringify(reads)}`,
      NEXFLOW_TEST_MODULE_ROOT:path.join(consumer,"node_modules"),NEXFLOW_TEST_READ_ROOT:root,
    }});
    assert.equal(child.error,undefined);
    assert.equal(child.stderr,"");
    assert.ok(child.stdout.endsWith("\n"));
    assert.ok(!child.stdout.includes(root));
    assert.doesNotMatch(child.stdout,/PRIVATE_CANARY|Use short sentences|Draft documentation/);
    if(!json) {
      assert.equal(child.status,1);
      assert.match(child.stdout,/No execution is authorized/);
      return child.stdout;
    }
    const report=JSON.parse(child.stdout);
    assert.ok(validate(report),JSON.stringify(validate.errors));
    assert.equal(child.status,report.exitCode);
    assert.equal(report.executionAuthorized,false);
    return {report,bytes:child.stdout};
  }
  const has=(facts,rule,field)=>assert.ok(facts.some(f=>f.rule===rule && (!field||f.sources.includes(field))),rule+" "+JSON.stringify(facts));
  check("assembly preserves inspect and separates both output contracts",()=>{
    const old=cli(["inspect","--root",team,"--format=json"],team);
    assert.equal(old.formatVersion,"0.5-preview.2");
    assert.equal(old.exitCode,0);
    assert.equal(old.checks.semantic,"not-run");
    assert.ok(!validate(old));
    const {report}=run(team);
    assert.ok(!validate({...report,executionAuthorized:true}));
    assert.ok(!validate({...report,exitCode:0}));
    assert.ok(!validate({...report,extra:"unexpected"}));
  });
  for(const [agent,rule,source] of [
    ["docs-agent","permission-denied","PermissionSet[docs_write].effect"],
    ["review-agent","context-denied","ContextSet[manual].access.deniedActors"],
  ]) check("assembly traces "+rule+" in both formats with repeatable bytes",()=>{
    const {report,bytes}=run(team,agent);
    assert.equal(report.status,"blocked");
    has(report.blockers,rule,source);
    has(report.approvals,"required-approver","Project.project.approvalGates[human_review].requiredApprovers");
    has(report.unknowns,"live-decision");
    if(agent==="review-agent") has(report.approvals,"gate","PermissionSet[review_write].approvalGate");
    const human=run(team,agent,false);
    assert.ok(human.includes(rule)&&human.includes(source));
    const other=variant(d=>{
      d.agents.agents.reverse();
      d.definitions.agentDefinitions.reverse();
      d.actors.actors.reverse();
      d.permissions.permissions.reverse();
      d.prompts.promptSets[0].prompts[0].inline="PRIVATE_CANARY";
    });
    assert.equal(run(other,agent).bytes,bytes);
    assert.equal(run(other,agent,false),human);
  });
  check("assembly declaration, typed gate and masked free-form version never grant execution",()=>{
    const root=variant(d=>{
      d.permissions.permissions[0].effect="allow";
      d.project.project.approvalGates.push({id:"second",description:"Review",targets:[{kind:"capability",id:"write_docs"}]});
      d.definitions.agentDefinitions[0].definitionVersion="PRIVATE_CANARY";
    });
    const {report}=run(root);
    assert.equal(report.status,"declared");
    assert.ok(report.identity.some(f=>f.value==="[redacted]"));
    has(report.approvals,"gate","Project.project.approvalGates[second].targets[capability/write_docs]");
    has(report.unknowns,"approvers");
  });
  check("assembly preserves an unrequested deny alongside a requested allow",()=>{
    const root=variant(d=>{
      const rules=d.permissions.permissions;
      rules.push({...rules[0],id:"deny_other"});
      rules[0].effect="allow";
    });
    const {report}=run(root);
    has(report.constraints,"permission-allow");
    has(report.blockers,"permission-denied","PermissionSet[deny_other].effect");
  });
  for(const [rule,change] of [
    ["no-active-definition",d=>d.definitions.agentDefinitions.shift()],
    ["ambiguous-definition",d=>d.definitions.agentDefinitions.push({...d.definitions.agentDefinitions[0],id:"another"})],
    ["NF-GRAPH-CYCLE",d=>{
      const def=d.definitions.agentDefinitions[0];
      d.definitions.agentDefinitions.push({...def,id:"older",status:"draft",replaces:def.id});
      def.replaces="older";
    }],
    ["NF-REFERENCE-MISSING",d=>{d.definitions.agentDefinitions[0].components.promptSetRef="writer";}],
    ["NF-COMPONENT-INELIGIBLE",d=>{d.prompts.promptSets[0].status="retired";}],
    ["permission-mismatch",d=>{d.definitions.agentDefinitions[0].components.permissionRefs=["review_write"];}],
    ["unresolved-condition",d=>{d.permissions.permissions[0].conditions=["PRIVATE_CANARY"];}],
    ["memory-denied",d=>{d.memory.memoryScopes[0].allowedConsumers=["review-agent"];}],
    ["retrieval-exclusion",d=>{d.retrieval.retrievalProfiles[0].excludedSources=["manual"];}],
    ["nonhuman-approver",d=>{d.project.project.approvalGates[0].requiredApprovers=["docs-agent"];}],
  ]) check("assembly refuses "+rule,()=>{
    const {report}=run(variant(change));
    assert.equal(report.exitCode,1);
    has(report.blockers,rule);
  });
  check("assembly follows the actor bridge even when participant and agent IDs differ",()=>{
    const root=variant(d=>{
      d.agents.agents[0].id="writer-agent";
      d.actors.actors[1].agentRef.id="writer-agent";
      d.definitions.agentDefinitions[0].agentRef="writer-agent";
    });
    const {report}=run(root,"writer-agent");
    has(report.identity,"actor","ActorSet[docs-agent].agentRef.id");
    has(report.blockers,"permission-denied","ActorSet[docs-agent].agentRef.id");
  });
  check("assembly rejects unrecognized components without printing private keys or values",()=>{
    const root=variant(d=>{d.definitions.agentDefinitions[0].components.PRIVATE_CANARY="PRIVATE_CANARY";});
    const {report}=run(root);
    assert.equal(report.status,"unsupported");
    has(report.blockers,"unsupported-component");
  });
  check("assembly rejects unsupported dialect, unknown identity and repeated or missing selector",()=>{
    assert.equal(run(path.join(repository,"examples/minimal-team")).report.status,"unsupported");
    has(run(team,"absent").report.blockers,"agent-missing");
    assert.equal(run(team,"").report.status,"usage");
    assert.equal(run(team,"docs-agent",true,["--agent=review-agent"]).report.status,"usage");
    assert.deepEqual(files(team),original);
  });
}
