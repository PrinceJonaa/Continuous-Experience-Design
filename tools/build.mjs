import {writeFileSync} from 'node:fs';
import {all,read,flows,recipes} from './catalog.mjs';
const check=process.argv.includes('--check');
function emit(path,content) {
  if(check) {
    if(read(path)!==content)throw Error('Stale '+path+'. Run npm run build.');
  } else writeFileSync(new URL('../'+path,import.meta.url),content);
}
const encode=value=>JSON.stringify(value).replaceAll('<','\\u003c');
const html=read('tools/viewer.html.in')
  .replace('__COUNTS__',flows.length+' flows + '+recipes.length+' recipes')
  .replace('__CSS__',()=>read('styles/ced.css'))
  .replace('__ENGINE__',()=>['flow','compose','experience','adapters']
    .map(name=>read('src/'+name+'.mjs').replace(/^import .*$/gm,'').replaceAll('export function','function'))
    .join('\n'))
  .replace('__GRAPHS__',()=>encode({graphs:all}))
  .replace('__SPEC__',()=>encode(JSON.parse(read('flows/booking.json'))));
emit('index.html',html);
const safe=s=>s.replace(/[^a-zA-Z0-9 .,?!_–—-]/g,' ');
const diagrams=all.map(g=>{
  const lines=['flowchart TD'];
  for(const n of g.nodes)lines.push('  node_'+n.id+'["'+safe(n.label)+'"]');
  for(const e of g.edges)lines.push('  node_'+e.from+' -->|'+safe(e.event)+'| node_'+e.to);
  return ['## '+g.id+' · '+g.title,g.example,'```mermaid',...lines,'```','',
    '**Keep** '+g.preserve.join(', '),'','**Evidence** '+g.proof.join(' or '),'',g.rule].join('\n');
});
emit('docs/graphs.md','# Flow catalog\n\n'+diagrams.join('\n\n')+'\n');
console.log(check?'Generated files match.':'Built index.html and docs/graphs.md');
