import {read} from '../tools/catalog.mjs';
import {order,planGoal} from '../src/index.mjs';
const spec=JSON.parse(read('flows/review.json'));
const scope='sample-edit';
const facts={};
// A simulated accepted preview. Delivery has not been checked.
for(const id of order(spec).filter(k=>k!=='output')) {
  facts[id]={scope,value:id,verified:true,revision:id+'-1',
    basedOn:Object.fromEntries(spec[id].needs.map(k=>[k,facts[k].revision]))};
}
function show(goal) {
  const {reuse,tasks,complete}=planGoal(spec,facts,{goal,scope});
  console.log({goal,complete,reuse,tasks});
}
show('preview');
show('output');
facts.brief={...facts.brief,value:'Focus on the chorus',revision:'brief-2'};
show('output'); // Keep analysis. Rebuild the candidate before asking for review.
