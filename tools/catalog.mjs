import {readFileSync} from 'node:fs';
import {compose,validate} from '../src/index.mjs';
export const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');
export const flows = JSON.parse(read('flows/graphs.json')).graphs.map(validate);
export const recipes = JSON.parse(read('recipes/workflows.json'));
export const all = [...flows,...recipes.map(r=>compose(flows,r))];
if(new Set(all.map(g=>g.id)).size!==all.length) throw Error('Duplicate catalog ID');
export function find(id) {
  const graph=all.find(g=>g.id===id);
  if(!graph)throw Error('Unknown flow '+id+'. Run list to see IDs.');
  return graph;
}
