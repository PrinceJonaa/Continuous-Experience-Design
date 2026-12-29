import {step, order, plan} from './flow.mjs';
import {validate, choices, outcome} from './compose.mjs';

// Keep unrelated facts in the caller's store, outside this plan.
export function planGoal(spec, facts, {goal, scope, now=Date.now()}) {
  const keys=order(spec);
  if(!keys.includes(goal)) throw Error('Unknown goal');
  const needed=new Set([goal]);
  for(const id of [...keys].reverse())
    if(needed.has(id)) for(const parent of spec[id].needs) needed.add(parent);
  const slice=Object.fromEntries(keys.filter(k=>needed.has(k)).map(k=>[k,spec[k]]));
  const result=plan(slice,facts,scope,now);
  const tasks=result.ready.map(id=>{
    const f=facts[id];
    const reason=!f ? 'missing' : f.scope!==scope ? 'different scope' :
      f.expiresAt!==undefined && f.expiresAt<=now ? 'expired' :
      spec[id].needs.some(k=>f.basedOn?.[k]!==facts[k].revision) ? 'inputs changed' : 'unverified';
    return {id,reason,owner:spec[id].owner ?? 'person',ask:spec[id].ask};
  });
  return {...result,goal,tasks,complete:result.reuse.includes(goal),
    deferred:keys.filter(k=>!needed.has(k))};
}

const meaningful=x=>typeof x==='string' && x.trim().length>0;
const fresh=(receipt,now)=>receipt.expiresAt===undefined ||
  (Number.isFinite(receipt.expiresAt) && receipt.expiresAt>now);

// One operation per immutable input revision. Only the host can verify real results.
export function createExperience(source,{scope,revision,operation}) {
  if(![scope,revision,operation].every(meaningful)) throw Error('Missing operation context');
  const graph=validate(structuredClone(source));
  let state=graph.entry, turn=0, receipt=null;
  const binding=()=>({flow:graph.id,scope,revision,operation,state,turn});
  function view(now=Date.now()) {
    if(!Number.isFinite(now)) throw Error('Invalid clock');
    const node=graph.nodes.find(n=>n.id===state);
    const kind=outcome(graph,state);
    const verified=receipt!==null && fresh(receipt,now);
    const status=verified?'verified':kind?'pending':'active';
    const actions=choices(graph,state).map(({event,requires})=>({
      event,request:requires?{...binding(),kind:requires,event}:null
    }));
    return {...binding(),status,actions,stage:node.stage??1,
      title:kind&&!verified?'Waiting for '+kind:node.label,
      request:kind&&!verified?{...binding(),kind}:null,
      result:verified?{kind,ref:receipt.ref}:null,
      preserve:[...graph.preserve],rule:graph.rule};
  }
  function send({event,turn:expectedTurn,operation:expectedOperation}) {
    if(expectedTurn!==turn || expectedOperation!==operation) throw Error('Stale action');
    state=step(graph,state,event);
    turn++;
    return view();
  }
  function confirm(proof,now=Date.now()) {
    const current=view(now);
    const request=current.request??current.actions.find(a=>a.event===proof?.event)?.request;
    if(!request || !Object.entries(request).every(([k,v])=>proof?.[k]===v) ||
       proof.verified!==true || !meaningful(proof.ref) || !fresh(proof,now))
      throw Error('Missing, stale or mismatched evidence');
    if(current.request) receipt={ref:proof.ref,expiresAt:proof.expiresAt};
    else state=step(graph,state,request.event,proof);
    turn++;
    return view(now);
  }
  return {view,send,confirm};
}
