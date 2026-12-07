// New synthetic controls. Original corpus witnesses and their intent stay exact.
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { at } from '../../specification/semantics/javascript.mjs';
import { corpus, materialize } from './inputs.mjs';

const read = file => readFileSync(new URL('../../' + file, import.meta.url));
export const fields = JSON.parse(read('specification/semantics/fields.json'));
const original = materialize(corpus.cases.find(c => c.profile === 'semantic')).documents;
const full = structuredClone(original);
const value = (docs, kind) => docs.find(d => d.value.kind === kind).value;
// These are newly authored controls, not migration of original target intent.
value(full, 'TaskSet').tasks[0].owner = 'implementation-agent';
for (const set of value(full, 'PromptSet').promptSets) for (const prompt of set.prompts) delete prompt.appliesTo;
const agents = value(full, 'AgentSet').agents;
full.push({ source: 'actors.yaml', value: { specVersion: '1.0', kind: 'ActorSet', metadata: { project: 'software-team' }, actors: [
  { id: 'reviewer', kind: 'human', displayName: 'Synthetic human', description: 'Declaration only, no authenticated approval.' },
  ...agents.map(agent => ({ id: agent.id === 'reviewer' ? 'reviewer-agent' : agent.id, kind: 'agent', displayName: 'Synthetic agent', description: 'Explicit bridge.', agentRef: { kind: 'agent', id: agent.id } })),
  { id: 'board', kind: 'authority', displayName: 'Synthetic authority', description: 'Human represented.', representedBy: [{ kind: 'actor', id: 'reviewer' }] },
  { id: 'service', kind: 'service', displayName: 'Synthetic service', description: 'Operated by human, not a human authority.', operatedBy: [{ kind: 'actor', id: 'reviewer' }], integrationRef: { kind: 'extension', id: value(full, 'ExtensionSet').extensions[0].id } },
] } });
for (const actor of value(full, 'ActorSet').actors) { actor.roles = ['reviewer']; actor.responsibilities = ['Synthetic declaration qualification.']; }
value(full, 'Project').project.policies.humanOverride = {
  authorities: [{ kind: 'actor', id: 'board' }], operations: ['pause_agent'],
  response: { blockNewActions: true, inFlightActions: 'request_stop', onFailure: 'remain_blocked' },
  resume: { mode: 'approval_required', approvalGate: 'code_review', requireReason: true },
  audit: { events: ['agent.started'], recordAuthority: true, recordReason: true, recordTarget: true, recordOutcome: true },
};
// Real prior declarations, not self-references masquerading as positive lineage.
for (const [kind, field] of [['AgentDefinitionSet', 'agentDefinitions'], ['PromptSet', 'promptSets'], ['RetrievalProfileSet', 'retrievalProfiles']]) {
  const rows = value(full, kind)[field], prior = structuredClone(rows[0]);
  prior.id = 'prior-' + field.toLowerCase(); prior.status = 'draft'; delete prior.replaces;
  if (prior.compatibility) delete prior.compatibility.replaces;
  rows.push(prior);
}
const priorTask = structuredClone(value(full, 'TaskSet').tasks[0]);
priorTask.id = 'prior-task'; priorTask.dependsOn = []; priorTask.artifacts = [];
value(full, 'TaskSet').tasks.push(priorTask);
const priorStep = structuredClone(value(full, 'Workflow').workflow.stages[0].steps[0]);
priorStep.id = 'prior-step'; priorStep.dependsOn = [];
value(full, 'Workflow').workflow.stages[0].steps.push(priorStep);
function first(docs, namespace) {
  for (const spec of fields.resources.filter(r => r.namespace === namespace)) for (const doc of docs.filter(d => d.value.kind === spec.document)) {
    const row = at(doc.value, spec.path)[0];
    if (row) return { ...row, source: doc.source, document: doc.value, definition: spec };
  }
  throw new Error('Missing synthetic namespace ' + namespace);
}
function ownerFor(docs, rule) {
  if (rule.owner !== 'actor') return first(docs, rule.owner);
  const kind = { agentRef: 'agent', operatedBy: 'service', representedBy: 'authority', integrationRef: 'service' }[rule.path[0]];
  const actors = value(docs, 'ActorSet').actors, index = actors.findIndex(a => a.kind === kind);
  return { value: actors[index], path: '/actors/' + index };
}
function put(object, segments, newValue) {
  let current = object;
  for (const [i, part] of segments.entries()) {
    const key = part === '*' ? 0 : part;
    if (i === segments.length - 1) {
      current[key] = structuredClone(newValue);
      if (Array.isArray(current)) for (let j = current.length - 1; j > 0; j--) if (JSON.stringify(current[j]) === JSON.stringify(current[0])) current.splice(j, 1);
      return;
    }
    if (current[key] === undefined) current[key] = segments[i + 1] === '*' ? [] : {};
    current = current[key];
  }
}
export function semanticControls() {
  const cases = [];
  const add = (id, docs, expected, code = null, path = null, effective = false) => cases.push({ id, documents: docs, effective, expected, code, path });
  add('control/full-static-positive', structuredClone(full), 'semantic-valid');
  const minimal = JSON.parse(read('fixtures/specification/1.0/migration.json')).sources.map(row => ({ source: row.source, value: parse(row.text) }));
  for (const row of minimal) row.value.specVersion = '1.0';
  add('control/minimal-declaration-positive', minimal, 'semantic-valid');
  add('control/no-active-effective-selection', structuredClone(minimal), 'invalid', 'NF-EFFECTIVE-SELECTION', null, true);
  for (const [i, rule] of fields.references.entries()) {
    const docs = structuredClone(full), owner = ownerFor(docs, rule);
    let target;
    if (rule.shape === 'target') target = { kind: 'task', id: value(docs, 'TaskSet').tasks[0].id };
    else {
      const namespace = rule.target === 'participant' ? 'actor' : rule.target;
      const resource = rule.target === 'task' && rule.owner === 'task'
        ? { value: value(docs, 'TaskSet').tasks.at(-1), definition: { identity: 'id' } }
        : rule.target === 'workflow-step'
          ? { value: value(docs, 'Workflow').workflow.stages[0].steps.at(-1), definition: { identity: 'id' } }
        : rule.target === rule.owner && ['agent-definition', 'prompt-set', 'retrieval-profile'].includes(rule.owner)
        ? (() => { const def = fields.resources.find(r => r.namespace === namespace); return { value: value(docs, def.document)[def.path[0]].at(-1), definition: def }; })()
        : first(docs, namespace);
      const id = resource.value[resource.definition.identity];
      target = rule.shape === 'typed' ? { kind: rule.target, id } : id;
    }
    put(owner.value, rule.path, target);
    add(`reference/${i}/resolved`, docs, 'semantic-valid');
    const negative = structuredClone(docs), negativeOwner = ownerFor(negative, rule);
    const missing = rule.shape === 'scalar' ? rule.target === 'event' ? 'missing.reference' : rule.target === 'memory-scope' ? 'organization' : 'missing-reference' : { ...target, id: 'missing-reference' };
    put(negativeOwner.value, rule.path, missing);
    const pointer = owner.path + '/' + rule.path.map(p => p === '*' ? 0 : p).join('/');
    add(`reference/${i}/missing`, negative, 'invalid', 'NF-REFERENCE-MISSING', pointer);
  }
  const change = (id, kind, edit, expected, code, path = null) => {
    const docs = structuredClone(full); edit(value(docs, kind), docs); add(id, docs, expected, code, path);
  };
  change('control/actor-no-legacy-fallback', 'ActorSet', d => d.actors = d.actors.filter(a => a.id !== 'implementation-agent'), 'invalid', 'NF-REFERENCE-MISSING');
  change('control/duplicate-agent-bridge', 'ActorSet', d => d.actors.push({ ...structuredClone(d.actors.find(a => a.kind === 'agent')), id: 'duplicate-bridge' }), 'invalid', 'NF-DUPLICATE-BRIDGE');
  change('control/actor-relationship-cycle', 'ActorSet', d => d.actors.find(a => a.id === 'board').representedBy = [{ kind: 'actor', id: 'board' }], 'invalid', 'NF-GRAPH-CYCLE');
  change('control/authority-cannot-be-service', 'Project', d => d.project.policies.humanOverride.authorities = [{ kind: 'actor', id: 'service' }], 'invalid', 'NF-AUTHORITY-NOT-HUMAN');
  change('control/authority-all-branches-must-be-human', 'ActorSet', d => d.actors.find(a => a.id === 'board').representedBy.push({ kind: 'actor', id: 'service' }), 'invalid', 'NF-AUTHORITY-NOT-HUMAN');
  change('control/duplicate-owner-nested-prompt', 'PromptSet', d => d.promptSets[0].prompts.push(structuredClone(d.promptSets[0].prompts[0])), 'invalid', 'NF-DUPLICATE-IDENTITY');
  change('control/replacement-wrong-agent', 'AgentDefinitionSet', d => d.agentDefinitions[0].replaces = d.agentDefinitions[1].id, 'invalid', 'NF-REPLACEMENT-OWNER');
  change('control/retained-prompt-targets', 'PromptSet', d => d.promptSets[0].prompts[0].appliesTo = ['author-intent-retained'], 'unsupported', 'NF-UNSUPPORTED-PROMPT-TARGET');
  change('control/legacy-gate-binding-inert', 'Project', d => { delete d.project.approvalGates[0].targets; d.project.approvalGates[0].appliesTo = ['author-intent-retained']; }, 'unsupported', 'NF-UNSUPPORTED-LEGACY-GATE-BINDING');
  change('control/context-deny-must-resolve', 'ContextSet', d => d.contextSources[0].access.deniedActors = ['missing-deny'], 'invalid', 'NF-REFERENCE-MISSING');
  change('control/scoped-gate-target-positive', 'Project', (d, docs) => {
    const workflow = value(docs, 'Workflow').workflow;
    d.project.approvalGates[0].targets = [{ kind: 'workflow-step', id: workflow.stages[0].steps[0].id, scope: { kind: 'workflow', id: workflow.id } }];
  }, 'semantic-valid');
  change('control/wrong-workflow-scope', 'Project', (d, docs) => {
    const workflow = value(docs, 'Workflow').workflow;
    d.project.approvalGates[0].targets = [{ kind: 'workflow-step', id: workflow.stages[0].steps[0].id, scope: { kind: 'workflow', id: 'missing-workflow' } }];
  }, 'invalid', 'NF-REFERENCE-SCOPE');
  change('control/stage-order-adds-no-edge', 'Workflow', d => d.workflow.stages.reverse(), 'semantic-valid');
  change('control/mixed-step-edge-cycle', 'Workflow', d => {
    const steps = d.workflow.stages.flatMap(s => s.steps);
    steps[0].dependsOn = [steps[1].id];
    d.workflow.dependencies = [{ from: steps[0].id, to: steps[1].id }];
  }, 'invalid', 'NF-GRAPH-CYCLE');
  change('control/handoff-last-endpoint', 'HandoffSet', d => d.handoffs[0].to.push('missing-last-recipient'), 'invalid', 'NF-REFERENCE-MISSING');
  change('control/handoff-last-artifact', 'HandoffSet', d => d.handoffs[0].artifacts.push('missing-last-artifact'), 'invalid', 'NF-REFERENCE-MISSING');
  const multi = structuredClone(full), secondWorkflow = structuredClone(value(multi, 'Workflow'));
  secondWorkflow.workflow.id = 'second-workflow';
  secondWorkflow.workflow.stages[0].steps.push({ ...structuredClone(secondWorkflow.workflow.stages[0].steps[0]), id: 'only-second', dependsOn: [] });
  multi.push({ source: 'workflow2.yaml', value: secondWorkflow });
  delete value(multi, 'Project').manifests.workflow;
  value(multi, 'Project').manifests.workflows = ['workflow.yaml', 'workflow2.yaml'];
  add('control/workflow-local-duplicate-spelling-positive', multi, 'semantic-valid');
  const outside = structuredClone(multi); value(outside, 'Workflow').workflow.stages[0].steps[0].dependsOn = ['only-second'];
  add('control/no-cross-workflow-scalar-fallback', outside, 'invalid', 'NF-REFERENCE-MISSING');
  for (const kind of ['agent-definition', 'capability', 'permission', 'context-source', 'memory-scope', 'provider', 'task', 'workflow', 'workflow-stage', 'workflow-step', 'extension']) {
    const docs = structuredClone(full), resource = first(docs, kind);
    const target = { kind, id: resource.value[resource.definition.identity] };
    if (['workflow-stage', 'workflow-step'].includes(kind)) target.scope = { kind: 'workflow', id: value(docs, 'Workflow').workflow.id };
    value(docs, 'Project').project.approvalGates[0].targets = [target];
    add('control/gate-target-' + kind, docs, 'semantic-valid');
    const missing = structuredClone(docs);
    value(missing, 'Project').project.approvalGates[0].targets[0].id = kind === 'memory-scope' ? 'organization' : 'missing-target';
    add('control/gate-target-' + kind + '-missing', missing, 'invalid', 'NF-REFERENCE-MISSING');
  }
  change('control/typed-kind-does-not-search-other-namespaces', 'Project', (d, docs) => {
    d.project.approvalGates[0].targets = [{ kind: 'capability', id: value(docs, 'TaskSet').tasks[0].id }];
  }, 'invalid', 'NF-REFERENCE-MISSING');
  const activeDocs = structuredClone(full), active = value(activeDocs, 'AgentDefinitionSet').agentDefinitions[0];
  active.status = 'active'; active.review.state = 'approved';
  value(activeDocs, 'ModelProfileSet').modelProfiles.find(r => r.id === active.components.modelProfileRef).review.required = false;
  const prompt = value(activeDocs, 'PromptSet').promptSets.find(r => r.id === active.components.promptSetRef);
  prompt.status = 'active'; prompt.review.required = true; prompt.review.safetyReviewStatus = 'approved';
  const retrieval = value(activeDocs, 'RetrievalProfileSet').retrievalProfiles.find(r => r.id === active.components.retrievalProfileRef);
  retrieval.status = 'active'; retrieval.review.required = false;
  add('control/one-complete-active-definition', activeDocs, 'semantic-valid');
  for (const [id, edit, code, expected = 'invalid'] of [
    ['ambiguous-active-definition', docs => { const d = value(docs, 'AgentDefinitionSet').agentDefinitions; d.push({ ...structuredClone(d[0]), id: 'second-active' }); }, 'NF-EFFECTIVE-SELECTION'],
    ['ineligible-prompt', docs => value(docs, 'PromptSet').promptSets.find(r => r.id === active.components.promptSetRef).status = 'retired', 'NF-COMPONENT-INELIGIBLE'],
    ['unapproved-prompt', docs => value(docs, 'PromptSet').promptSets.find(r => r.id === active.components.promptSetRef).review.safetyReviewStatus = 'pending', 'NF-COMPONENT-REVIEW'],
    ['unknown-component-review', docs => { const r = value(docs, 'RetrievalProfileSet').retrievalProfiles.find(r => r.id === active.components.retrievalProfileRef).review; r.required = true; r.state = 'approved'; }, 'NF-UNSUPPORTED-COMPONENT-REVIEW', 'unsupported'],
  ]) { const docs = structuredClone(activeDocs); edit(docs); add('control/' + id, docs, expected, code); }
  const scoped = structuredClone(activeDocs); value(scoped, 'AgentDefinitionSet').agentDefinitions[0].scope = { task: 'synthetic-scope' };
  add('control/scoped-active-is-not-unscoped-selection', scoped, 'unsupported', 'NF-UNSUPPORTED-SCOPED-ACTIVATION');
  const allEffective = structuredClone(activeDocs), definitions = value(allEffective, 'AgentDefinitionSet').agentDefinitions;
  for (const agent of value(allEffective, 'AgentSet').agents) {
    if (definitions.some(d => d.agentRef === agent.id && d.status === 'active')) continue;
    definitions.push({ ...structuredClone(active), id: 'active-' + agent.id, agentRef: agent.id });
  }
  add('control/all-agent-unscoped-selection', allEffective, 'semantic-valid', null, null, true);
  // Review regression: 55 actors form a valid 24-level DAG with shared pairs.
  // Traversing every path used to expand 50,331,647 authority/human visits.
  for (const variant of ['human', 'service', 'cycle']) {
    const docs = structuredClone(full), actors = value(docs, 'ActorSet').actors;
    const refs = ids => ids.map(id => ({ kind: 'actor', id }));
    actors.find(a => a.id === 'board').representedBy = refs(['layer-0-a', 'layer-0-b']);
    for (let layer = 0; layer < 24; layer++) for (const suffix of ['a', 'b']) {
      const targets = layer < 23 ? [`layer-${layer + 1}-a`, `layer-${layer + 1}-b`]
        : variant === 'human' ? ['reviewer'] : ['reviewer', variant === 'service' ? 'service' : 'board'];
      actors.push({ id: `layer-${layer}-${suffix}`, kind: 'authority', displayName: 'Shared authority',
        description: 'Synthetic shared representation branches.', roles: ['reviewer'], responsibilities: ['Review.'], representedBy: refs(targets) });
    }
    add(`control/shared-authority-dag-${variant}`, docs, variant === 'human' ? 'semantic-valid' : 'invalid',
      variant === 'human' ? null : 'NF-AUTHORITY-NOT-HUMAN');
  }
  return cases;
}
