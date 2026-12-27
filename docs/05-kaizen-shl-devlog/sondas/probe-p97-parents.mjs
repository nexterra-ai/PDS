import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const Q=`(()=>[...document.querySelectorAll('a,button,input[type=checkbox]')].filter(e=>e.getClientRects().length)
 .map(e=>{const r=e.getBoundingClientRect();let p=[],n=e;for(let i=0;i<4&&n;i++){p.push(n.tagName.toLowerCase()+(n.className?'.'+String(n.className).trim().split(/\\s+/).join('.'):''));n=n.parentElement}
  return {t:(e.innerText||e.type||'').trim().slice(0,30),h:Math.round(r.height),path:p.join(' < ')}})
 .filter(x=>x.h>0&&x.h<40&&!/Saltar/.test(x.t)).slice(0,12))()`;
let s=await launch(W);
try{for(const r of ['#/catalogo-maestro','#/cotizador','#/contacto','#/grupo','#/tienda']){
 await s.ev(`location.hash=${JSON.stringify(r)}`);await s.sleep(450);
 console.log(r,JSON.stringify(await s.ev(Q)));}}finally{s.close();}
s=await launch(O);
try{for(const r of ['#crm','#gobierno']){
 await s.ev(`location.hash=${JSON.stringify(r)}`);await s.sleep(550);
 console.log(r,JSON.stringify(await s.ev(Q)));}}finally{s.close();}
