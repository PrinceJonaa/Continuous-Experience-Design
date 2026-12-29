// Pure navigation and dependency logic. No effects, network, auth or payment calls.
export function step(graph, state, event, evidence) {
  const matches=graph.edges.filter(e=>e.from===state && e.event===event);
  if(matches.length!==1) throw Error('Unavailable or ambiguous transition');
  const edge=matches[0];
  if(edge.requires && (evidence?.state!==state || evidence?.kind!==edge.requires ||
      evidence?.verified!==true || evidence?.flow!==graph.id))
    throw Error('Missing handoff evidence: '+edge.requires);
  return edge.to;
}
export function order(spec) {
  const done=new Set(), visiting=new Set();
  function visit(id) {
    if(done.has(id))return;
    if(!Object.hasOwn(spec,id)||visiting.has(id))throw Error('Invalid dependency '+id);
    visiting.add(id);
    spec[id].needs.forEach(visit);
    visiting.delete(id);
    done.add(id);
  }
  Object.keys(spec).forEach(visit);
  return [...done];
}
// Call after changing a fact, before supplying its updated value.
// A verified historical receipt belongs in a separate immutable record.
export function invalidate(spec, facts, id) {
  if(!Object.hasOwn(spec,id))throw Error('Unknown fact');
  const dirty=new Set([id]);
  for(const k of order(spec))if(spec[k].needs.some(d=>dirty.has(d)))dirty.add(k);
  return Object.fromEntries(Object.entries(facts).filter(([k])=>!dirty.has(k)));
}
export function plan(spec, facts, scope, now=Date.now()) {
  if(!scope||!Number.isFinite(now))throw Error('Missing scope or clock');
  const valid=new Set(), missing=[],ready=[];
  for(const k of order(spec)){
    const f=facts[k], parents=spec[k].needs;
    const possible=parents.every(d=>valid.has(d));
    if(possible && f?.scope===scope && f.verified===true && f.revision &&
       f.value!=null && (f.expiresAt===undefined||(Number.isFinite(f.expiresAt)&&f.expiresAt>now)) &&
       parents.every(d=>f.basedOn?.[d]===facts[d].revision)){
      valid.add(k);
    }else{
      missing.push(k);
      if(possible)ready.push(k);
    }
  }
  return {reuse:[...valid],missing,ready,next:ready.length?spec[ready[0]].ask:null};
}
