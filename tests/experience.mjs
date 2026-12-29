import assert from 'node:assert/strict';
import {all,read} from '../tools/catalog.mjs';
import {createExperience,message,motionFor,planGoal,order} from '../src/index.mjs';

const scope='demo';
for(const graph of all) {
  const session=createExperience(graph,{scope,revision:'v1',operation:graph.id+'-1'});
  let view=session.view();
  for(let i=0;view.status!=='verified';i++) {
    assert(i<=graph.nodes.length);
    const reply=message(view).replies[0];
    const request=view.request??reply.request;
    if(!request) {
      assert.throws(()=>session.send({...reply,operation:'other'}));
      view=session.send(reply);
      assert.throws(()=>session.send(reply));
      continue;
    }
    if(reply) assert.throws(()=>session.send(reply));
    else assert.equal(view.status,'pending');
    const proof={...request,verified:true,ref:'sample',expiresAt:20};
    for(const invalid of [{scope:'other'},{operation:'old'},{revision:'v0'},{turn:-1},
      {verified:false},{ref:' '},{expiresAt:10},{kind:'wrong'}])
      assert.throws(()=>session.confirm({...proof,...invalid},10));
    view=session.confirm(proof,10);
    assert.throws(()=>session.confirm(proof,10));
  }
  assert.equal(view.result.ref,'sample');
  assert.equal(session.view(20).status,'pending');
}
const spec=JSON.parse(read('flows/booking.json'));
const facts={};
for(const id of order(spec)) facts[id]={value:id,scope,verified:true,revision:id,
  basedOn:Object.fromEntries(spec[id].needs.map(k=>[k,k]))};
facts.hold.expiresAt=10;
const goal=goal=>planGoal(spec,facts,{scope,goal,now:10});
assert(goal('quote').complete);
assert.deepEqual(goal('receipt').tasks.map(t=>[t.id,t.owner,t.reason]),[['hold','service','expired']]);
facts.duration.revision='new';
assert.equal(goal('quote').tasks[0].reason,'inputs changed');
assert(goal('receipt').reuse.includes('contact'));
assert.throws(()=>goal('unknown'));
assert.equal(motionFor({reduced:true}),null);
assert.equal(motionFor({frequent:true}),null);
console.log('PASS',all.length,'default paths, evidence binding, goal changes and motion preferences');
