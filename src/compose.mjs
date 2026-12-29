// Data only. Application adapters own permissions, persistence and side effects.
const label = value => typeof value === 'string' && value.trim().length > 0;
const identifier = value => label(value) && /^[a-zA-Z0-9_-]+$/.test(value);

export function validate(graph) {
  const {id, title, nodes, edges, entry, proof, preserve, rule} = graph;
  if (!identifier(id) || !label(title) || !label(rule) ||
      !Array.isArray(preserve) || !preserve.every(label)) throw Error('Invalid flow metadata');
  const ids = new Set();
  const terminals = new Set();
  for (const node of nodes) {
    if (!identifier(node.id) || ids.has(node.id) || !label(node.label) ||
        typeof node.terminal !== 'boolean') throw Error('Invalid or duplicate state: ' + node.id);
    ids.add(node.id);
    if (node.terminal) terminals.add(node.id);
  }
  if (!ids.has(entry)) throw Error('Missing entry: ' + entry);
  if (!Array.isArray(proof) || proof.length !== terminals.size || !proof.every(label))
    throw Error('Provide one proof label per terminal in node order');
  const keys = new Set();
  for (const {from, to, event, requires} of edges) {
    if (!ids.has(from) || !ids.has(to) || terminals.has(from) || !label(event) ||
        (requires !== undefined && !label(requires))) throw Error('Invalid edge from ' + from);
    const key = JSON.stringify([from,event]);
    if (keys.has(key)) throw Error('Ambiguous event: ' + event);
    keys.add(key);
  }
  // A recovery loop is fine if it also has an exit.
  const reachable = new Set([entry]), exits = new Set(terminals);
  for (let i=0; i<ids.size; i++) {
    for (const {from,to} of edges) {
      if (reachable.has(from)) reachable.add(to);
      if (exits.has(to)) exits.add(from);
    }
  }
  for (const state of ids) {
    if (!reachable.has(state)) throw Error('Unreachable state: ' + state);
    if (!exits.has(state)) throw Error('No exit from ' + state);
  }
  return graph;
}

export function compose(catalog, recipe) {
  const {id,title,stages} = recipe;
  if (!Array.isArray(stages) || !stages.length) throw Error('Missing stages');
  const parts = stages.map(key => {
    const matches = catalog.filter(g => g.id === key);
    if (matches.length !== 1) throw Error('Unknown or duplicate flow: ' + key);
    return validate(matches[0]);
  });
  const nodes=[], edges=[], handoffs=[];
  const key = (i,state) => 's'+(i+1)+'_'+state;
  parts.forEach((part,i) => {
    const next=parts[i+1];
    const outcomes=part.nodes.filter(n=>n.terminal);
    // Refuse to route two distinct outcomes through one implicit exit.
    if (next && outcomes.length!==1) throw Error('Choose an explicit outcome for '+part.id+' before chaining');
    for (const n of part.nodes) {
      nodes.push({...n,id:key(i,n.id),stage:i+1,flow:part.id,terminal:n.terminal && !next});
    }
    for (const e of part.edges) edges.push({...e,from:key(i,e.from),to:key(i,e.to)});
    if (next) {
      const edge={from:key(i,outcomes[0].id),to:key(i+1,next.entry),
        event:'Continue to '+next.title,requires:part.proof[0]};
      edges.push(edge);
      handoffs.push({...edge});
    }
  });
  return validate({id,title,group:'Composed workflows',example:stages.join(' → '),
    entry:key(0,parts[0].entry),nodes,edges,handoffs,
    preserve:[...new Set(parts.flatMap(g=>g.preserve))],
    proof:[...parts.at(-1).proof],rule:parts.map(g=>g.rule).join(' ')});
}

export function choices(graph,state) {
  return graph.edges.filter(e=>e.from===state).map(e=>({...e}));
}

export function outcome(graph,state) {
  const index=graph.nodes.filter(n=>n.terminal).findIndex(n=>n.id===state);
  return index<0 ? null : graph.proof[index];
}
