import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const Q=`(()=>{const m={};[...document.querySelectorAll('main *')].filter(e=>e.children.length===0&&e.getClientRects().length&&e.innerText?.trim().length>20&&parseFloat(getComputedStyle(e).fontSize)<11)
 .forEach(e=>{let p=[],n=e;for(let i=0;i<3&&n;i++){p.push(n.tagName.toLowerCase()+(n.className?'.'+String(n.className).trim().split(/\\s+/).join('.'):''));n=n.parentElement}
  const k=getComputedStyle(e).fontSize+' '+p.join(' < ');m[k]=(m[k]||0)+1});return m})()`;
let s=await launch(W);
try{for(const r of ['#/','#/grupo']){await s.ev(`location.hash=${JSON.stringify(r)}`);await s.sleep(450);
 console.log('web',r,JSON.stringify(await s.ev(Q)));}}finally{s.close();}
s=await launch(O);
try{for(const r of ['#ops','#crm','#gobierno']){await s.ev(`location.hash=${JSON.stringify(r)}`);await s.sleep(550);
 console.log('ops',r,JSON.stringify(await s.ev(Q)));}}finally{s.close();}
