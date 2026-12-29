import {choices,step,outcome} from '../src/index.mjs';

// Bind these values to any UI. Derive trusted evidence in the host application.
export function view(graph,state=graph.entry) {
  const node=graph.nodes.find(n=>n.id===state);
  if(!node)throw Error('State no longer exists');
  return {
    title:node.label,
    actions:choices(graph,state),
    expectedProof:outcome(graph,state),
    send(event,evidence) {return view(graph,step(graph,state,event,evidence))}
  };
}
