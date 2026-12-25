import { launch } from './probe-cdp.mjs';
const BASE='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const {ev,sleep,close}=await launch(BASE);
try{ await sleep(900);
 console.log('cob inputs',JSON.stringify(await ev(`[...document.querySelectorAll('[id^="cob-"]')].map(e=>e.id+'='+(e.value??e.innerText))`)));
 const set=async(id,v)=>{await ev(`(()=>{const e=document.getElementById('${id}');if(!e)return;e.value=${JSON.stringify(v)};e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));})()`);await sleep(250);};
 for(const [label,vals] of [['cob 850 split20',{'cob-monto':'850','cob-split':'20'}],['cob 0',{'cob-monto':'0'}],['cob negativo',{'cob-monto':'-100'}],['cob split150',{'cob-monto':'850','cob-split':'150'}],['cob texto',{'cob-monto':'abc'}]]){
  for(const [id,v] of Object.entries(vals)) await set(id,v);
  console.log(label,JSON.stringify(await ev(`({neto:document.getElementById('cob-neto')?.innerText,splitv:document.getElementById('cob-splitv')?.innerText,tarifa:document.getElementById('cob-tarifa')?.innerText,cfdi:document.getElementById('cob-cfdi')?.innerText,soporte:document.getElementById('cob-soporte')?.innerText,msg:document.getElementById('cob-msg')?.innerText})`)));
 }
 // buscadores: won-q, gp-buscar, lic?
 console.log('search inputs',JSON.stringify(await ev(`[...document.querySelectorAll('input[type="search"],input[id$="-q"],input[id*="buscar"]')].map(e=>e.id)`)));
 for(const id of ['won-q','gp-buscar']){
  await set(id,'xyzabc123');
  console.log(id,'sin match',JSON.stringify(await ev(`({won:document.getElementById('won-count')?.innerText,gpeople:document.getElementById('g-people')?.innerText.slice(0,160)})`)));
  await set(id,'');
 }
 console.log('meta',JSON.stringify({ox:await ev(`document.documentElement.scrollWidth-innerWidth`),errors:await ev(`window.__errors`),opened:await ev(`window.__opened`)}));
}finally{close();}
