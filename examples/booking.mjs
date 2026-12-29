import {plan,invalidate} from '../src/index.mjs';
import {read,find} from '../tools/catalog.mjs';
const spec=JSON.parse(read('flows/booking.json'));
const scope='booking:demo';
const facts={
  service:{scope,value:'recording',revision:'s1',verified:true},
  duration:{scope,value:2,revision:'d1',verified:true,basedOn:{service:'s1'}},
  timezone:{scope,value:'America/New_York',verified:true,revision:'z1'},
  contact:{scope,value:'contact-reference',verified:true,revision:'c1'}
};
console.log('Handoffs:',find('booking').handoffs.map(e=>e.requires));
console.log('On return:',plan(spec,facts,scope));
console.log('After duration change:',plan(spec,invalidate(spec,facts,'duration'),scope));
