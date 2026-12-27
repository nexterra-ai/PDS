import { launch } from './probe-cdp.mjs';
const O=process.env.P97_O||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
let s=await launch(O);
try{await s.ev(`location.hash='#gobierno'`);await s.sleep(600);
console.log(JSON.stringify(await s.ev(`(()=>[...document.querySelectorAll('a')].filter(e=>e.getClientRects().length&&Math.round(e.getBoundingClientRect().height)===30)
 .slice(0,5).map(e=>({href:e.getAttribute('href')?.slice(0,60),aria:e.getAttribute('aria-label')?.slice(0,60),
  parent:(()=>{let p=[],n=e;for(let i=0;i<5&&n;i++){p.push(n.tagName.toLowerCase()+(n.className?'.'+String(n.className).trim().split(/\s+/).join('.'):(n.id?'#'+n.id:'')));n=n.parentElement}return p.join(' < ')})(),html:e.outerHTML.slice(0,220)})))()`),null,1));
}finally{s.close();}
