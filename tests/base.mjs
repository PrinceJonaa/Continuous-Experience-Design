import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {step,order,plan,invalidate} from '../src/flow.mjs';
const read=f=>JSON.parse(readFileSync(new URL(f,import.meta.url)));
const {graphs}=read('../flows/graphs.json');
assert.equal(new Set(graphs.map(g=>g.id)).size,graphs.length);assert.ok(graphs.length>=24);
for(const g of graphs){
  const ids=g.nodes.map(n=>n.id);
  assert.equal(new Set(ids).size,ids.length);
  const seen=new Set([g.entry]), finish=new Set(g.nodes.filter(n=>n.terminal).map(n=>n.id));
  for(const e of g.edges){
    assert(ids.includes(e.from)&&ids.includes(e.to)&&!finish.has(e.from));
    assert.equal(step(g,e.from,e.event),e.to);
  }
  for(const _ of ids)for(const e of g.edges){
    if(seen.has(e.from))seen.add(e.to);
    if(finish.has(e.to))finish.add(e.from);
  }
  assert(ids.every(i=>seen.has(i)&&finish.has(i)),g.id);
  assert.throws(()=>step(g,g.entry,'bad event'));
}
const spec=read('../flows/booking.json'),facts={},scope='demo-session';
for(const id of order(spec))facts[id]={value:id,revision:id+'-1',verified:true,scope,basedOn:Object.fromEntries(spec[id].needs.map(k=>[k,facts[k].revision]))};
assert.equal(plan(spec,facts,scope).next,null);
const updated=invalidate(spec,facts,'duration');
assert.deepEqual(Object.keys(updated),['service','timezone','contact']);
const expired=plan(spec,{...facts,hold:{...facts.hold,expiresAt:1}},scope,2);
assert.deepEqual(expired.missing,['hold','approval','receipt']);
assert.deepEqual(plan(spec,{...facts,quote:{...facts.quote,revision:'new'}},scope).missing,['approval','receipt']);
assert.equal(plan(spec,facts,'someone-else').reuse.length,0);
assert.throws(()=>order({a:{needs:['a']}}));
console.log('PASS '+graphs.length+' graphs, '+graphs.reduce((s,g)=>s+g.edges.length,0)+' transitions, booking reuse, expiry, revision, scope and cycle checks');
console.log('After changing duration',plan(spec,updated,scope));
