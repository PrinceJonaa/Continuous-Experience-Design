import assert from 'node:assert/strict';
import {all,flows,find,recipes} from '../tools/catalog.mjs';
import {compose,step,validate,choices,outcome} from '../src/index.mjs';
import {view} from '../snippets/transition.mjs';
import {latest} from '../snippets/latest.mjs';

for(const g of all){
  let state=g.entry;
  for(let i=0;!outcome(g,state);i++){
    assert(i<g.nodes.length,'Default route loops in '+g.id);
    const edge=choices(g,state)[0];
    const proof={flow:g.id,state,kind:edge.requires,verified:true};
    if(edge.requires){
      assert.throws(()=>step(g,state,edge.event),/evidence/);
      assert.throws(()=>step(g,state,edge.event,{...proof,flow:'wrong'}),/evidence/);
    }
    state=step(g,state,edge.event,proof);
  }
  assert(g.proof.includes(outcome(g,state)));
}
const repeat=compose(flows,{id:'double',title:'Double review',stages:['13','13']});
assert.equal(repeat.nodes.length,2*find('13').nodes.length);
assert.throws(()=>compose(flows,{id:'bad',title:'Bad',stages:['16','04']}),/outcome/);
assert.throws(()=>validate({...repeat,edges:repeat.edges.slice(1)}));
const editor=view(find('04'));
assert(editor.send(editor.actions[0].event).actions.length);
let rev=1,values=[];
const run=latest(()=>rev,v=>values.push(v));
const slow=run(()=>1);
assert(await run(()=>2));
assert.equal(await slow,false);
const stale=run(()=>3);
rev++;
assert.equal(await stale,false);
assert.deepEqual(values,[2]);
console.log('PASS',recipes.length,'recipes, evidence checks, branches, repeat stages and stale work');
