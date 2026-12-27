import { launch } from './probe-cdp.mjs';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
let s=await launch(O);
try{await s.ev(`location.hash='#gobierno'`);await s.sleep(600);
console.log(JSON.stringify(await s.ev(`(()=>{const m={};[...document.querySelectorAll('a,button')].filter(e=>e.getClientRects().length)
 .forEach(e=>{const r=e.getBoundingClientRect();if(r.height>=40||r.height===0)return;
  const k=e.tagName.toLowerCase()+'.'+String(e.className).trim().split(/\\s+/).join('.')+' h'+Math.round(r.height)+' «'+(e.innerText||'').trim().slice(0,18)+'»';m[k]=(m[k]||0)+1});return m})()`),null,1));
}finally{s.close();}
