export const nodes = [
  ...Array.from({length:4},(_,i)=>({id:'Switch'+i,type:'switch',model:'2960-24TT',x:[180,540,540,180][i],y:[150,150,350,350][i]})),
  ...Array.from({length:4},(_,i)=>({id:'PC'+i,type:'pc',x:[70,650,650,70][i],y:[55,55,445,445][i]})),
  {id:'Power distribution',type:'power',x:360,y:470}
];
export const links = [
  ...Array.from({length:4},(_,i)=>({a:'PC'+i,b:'Switch'+i,portA:'FastEthernet0',portB:'FastEthernet0/1',cable:'Straight-through'})),
  ...[[0,2,2],[1,3,2],[0,1,3],[2,3,3],[0,3,4],[1,2,4]].map(([a,b,p])=>({a:'Switch'+a,b:'Switch'+b,portA:'FastEthernet0/'+p,portB:'FastEthernet0/'+p,cable:'Crossover'}))
];
export const adjacent = (id, omitted=-1)=>links.flatMap((l,i)=>i===omitted?[]:l.a===id?[l.b]:l.b===id?[l.a]:[]);
export function paths(start,end,omitted=-1) {
  const visit=(node,seen)=>node===end?[seen]:adjacent(node,omitted).filter(next=>!seen.includes(next)).flatMap(next=>visit(next,[...seen,next]));
  return nodes.some(n=>n.id===start)&&nodes.some(n=>n.id===end)?visit(start,[start]):[];
}
