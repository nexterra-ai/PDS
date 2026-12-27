// P-101 barrido (25 dic 2026 03:06 CST gate, pending=3, elapsed 1800s):
// angulos no cubiertos: dimensiones por/×/reversa, pulgadas/fracciones, calibre,
// galon, sinonimos riego/abono/plantula; links externos rel; ops duplicados/headings.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['10 por 20','10×20','10*20','20x10','bolsa 20x10','media pulgada','1/2 pulgada','1/2"','tres cuartos','3/4 pulgada','calibre 500','cal. 500','cal500','cal 500','1 galon','1 galón','galones','abono','fertilizante','plantula','plántula','esqueje','manguera','goteo','aspersor','bolsas negras','mallas','charolas','guantes','rollo','rollos','bobina','pelicula','película','stretch','playo','cinta','rafia','hilo','mecate','bolsa vivero','500 g','noventa por ciento','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(220);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  // menciones reales en catalogo para distinguir cero honesto
  console.log('menciones',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>[p.code,p.n,p.med,p.unidad,p.d,p.cat].join(' ').toLowerCase());const c=w=>T.filter(t=>t.includes(w)).length;return Object.fromEntries(['abono','fertilizante','plantula','plántula','esqueje','manguera','goteo','aspersor','guante','bobina','pelicula','película','stretch','playo','rafia','mecate','galon','galón','pulgada','calibre','10x20','20x10'].map(w=>[w,c(w)]))})()`)));
  console.log('web-links',JSON.stringify(await s.ev(`(()=>{const a=[...document.querySelectorAll('a[target="_blank"]')];return{blank:a.length,sinRel:a.filter(x=>!/noopener/.test(x.rel||'')).map(x=>x.href.slice(0,60)).slice(0,5),err:window.__errors,ox:document.documentElement.scrollWidth-innerWidth}})()`)));
}finally{s.close();}
s=await launch(O);
try{
  const tabs=await s.ev(`[...new Set([...document.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href')).filter(h=>/^#[a-z]+$/.test(h)))]`);
  for(const r of tabs){await s.ev(`location.hash=${JSON.stringify(r)}`);await s.sleep(400);
    console.log('ops',r,JSON.stringify(await s.ev(`(()=>{const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);const dup=[...new Set(ids.filter((v,i)=>ids.indexOf(v)!==i))];const a=[...document.querySelectorAll('a[target="_blank"]')];return{ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,dup:dup.slice(0,5),blank:a.length,sinRel:a.filter(x=>!/noopener/.test(x.rel||'')).length,h1:document.querySelectorAll('h1').length}})()`)));}
}finally{s.close();}
