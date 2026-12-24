import {nodes,links,paths} from './topology.mjs';
const $=id=>document.getElementById(id), svg=$('topology'), ns='http://www.w3.org/2000/svg';
const make=(tag,attrs)=>{const el=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs)) el.setAttribute(k,v);return el};
const nodeById=id=>nodes.find(n=>n.id===id);
const cableName=l=>l.a+' ↔ '+l.b;
const opt=(el,value,label)=>{const o=document.createElement('option');o.value=value;o.textContent=label;el.append(o)};
for(const n of nodes) opt($('selection'),'n:'+n.id,n.id);
for(const [i,l] of links.entries()) opt($('selection'),'l:'+i,cableName(l));
for(const n of nodes.filter(n=>n.type==='pc')) {opt($('from'),n.id,n.id);opt($('to'),n.id,n.id)}
$('to').value='PC2';opt($('omit'),'-1','None');
links.forEach((l,i)=>opt($('omit'),String(i),cableName(l)));
function render(){
 const [kind,id]=$('selection').value.split(':');const omit=Number($('omit').value);svg.replaceChildren();
 for(const [i,l] of links.entries()){
   const a=nodeById(l.a),b=nodeById(l.b);const active=kind==='l'?i===Number(id):l.a===id||l.b===id;
   const line=make('line',{x1:a.x,y1:a.y,x2:b.x,y2:b.y,class:'cable '+(l.cable==='Crossover'?'mesh ':'')+(active?'active ':'')+(i===omit?'omitted':'')});line.style.cursor='pointer';
   line.addEventListener('click',()=>{$('selection').value='l:'+i;render()});svg.append(line);
 }
 for(const n of nodes){const g=make('g',{class:'node '+(kind==='n'&&id===n.id?'active':'')});const width=n.type==='power'?170:102;const r=make('rect',{x:n.x-width/2,y:n.y-21,width,height:42,rx:9}),t=make('text',{x:n.x,y:n.y+5});t.textContent=n.id;g.append(r,t);g.addEventListener('click',()=>{$('selection').value='n:'+n.id;render()});svg.append(g)}
 const details=$('details');
 if(kind==='l'){const l=links[Number(id)];details.textContent=l.a+' '+l.portA+' ↔ '+l.b+' '+l.portB+' · Copper '+l.cable.toLowerCase()+(Number(id)===omit?' · omitted in path calculation':'')}
 else{const n=nodeById(id);const lines=links.filter(l=>l.a===n.id||l.b===n.id).map(l=>l.a===n.id?l.portA+' → '+l.b+' '+l.portB:l.portB+' → '+l.a+' '+l.portA);details.replaceChildren();const h=document.createElement('strong');h.textContent=n.id+(n.model?' · '+n.model:'')+(n.type==='pc'?' · no IPv4 assigned':'');details.append(h);const ul=document.createElement('ul');for(const s of lines.length?lines:['No data connection in saved topology']){const li=document.createElement('li');li.textContent=s;ul.append(li)}details.append(ul)}
 const result=$('paths');result.replaceChildren();const a=$('from').value,b=$('to').value;
 if(a===b){result.textContent='Choose two different PCs.';return}
 const p=paths(a,b,omit).sort((x,y)=>x.length-y.length);const heading=document.createElement('strong');heading.textContent=p.length+' possible simple physical path'+(p.length!==1?'s':'');result.append(heading);const ul=document.createElement('ol');for(const path of p){const li=document.createElement('li');li.textContent=path.join(' → ');ul.append(li)}result.append(ul);
}
for(const id of ['selection','from','to','omit']) $(id).addEventListener('change',render);
$('clear').addEventListener('click',()=>{$('omit').value='-1';render()});render();
