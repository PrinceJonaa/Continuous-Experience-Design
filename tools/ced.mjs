import {readFileSync,writeFileSync} from 'node:fs';
import {all,find,flows} from './catalog.mjs';
import {compose,validate} from '../src/index.mjs';

const [cmd='help',key,...args]=process.argv.slice(2);
const json=v=>JSON.stringify(v,null,2)+'\n';
try {
  switch(cmd) {
    case 'list': for(const g of all)console.log(g.id.padEnd(10),g.title);break;
    case 'show': process.stdout.write(json(find(key)));break;
    case 'compose': process.stdout.write(json(compose(flows,{id:key,title:key,stages:args})));break;
    case 'validate': {
      const g=validate(JSON.parse(readFileSync(key,'utf8')));
      console.log('Valid:',g.id,g.nodes.length,'states');break;
    }
    case 'init': {
      const graph=structuredClone(find(args[0]??'04'));
      graph.id=key;
      graph.title='My '+graph.title;
      validate(graph);
      writeFileSync(key+'.json',json(graph),{flag:'wx'});
      console.log('Created '+key+'.json');break;
    }
    case 'help': console.log('ced list | show ID | init NAME [ID] | validate FILE | compose NAME ID ID ...');break;
    default: throw Error('Unknown command. Run help.');
  }
} catch(error) {console.error(error.message);process.exitCode=1}
