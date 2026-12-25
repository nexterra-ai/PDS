import { launch } from './probe-cdp.mjs';
const BASE='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
async function trial(label,fn){
 const {ev,sleep,close}=await launch(BASE);
 try{ await sleep(800); const out=await fn(ev,sleep);
  console.log(label,JSON.stringify(out),'errors',JSON.stringify(await ev(`window.__errors`)),'opened',JSON.stringify(await ev(`window.__opened`)));
 }finally{close();}
}
const set=(id,v)=>`(()=>{const e=document.getElementById('${id}');e.value=${JSON.stringify(v)};e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));})()`;
// SaaS ejemplo + churn 100 (vida 1 meses?) y churn 0 / negativo / >100
await trial('saas ejemplo',async(ev,sleep)=>{await ev(`document.getElementById('s-ejemplo').click()`);await sleep(300);
 return await ev(`({vida:document.getElementById('so-vida').innerText,ltv:document.getElementById('so-ltv').innerText,msg:document.getElementById('s-msg').innerText,churn:document.getElementById('s-churn').value})`);});
for(const ch of ['100','0','-5','150','0.5']){
 await trial('saas churn '+ch,async(ev,sleep)=>{await ev(`document.getElementById('s-ejemplo').click()`);await sleep(200);await ev(set('s-churn',ch));await sleep(300);
  return await ev(`({vida:document.getElementById('so-vida').innerText,ltv:document.getElementById('so-ltv').innerText,fuga:document.getElementById('so-fuga').innerText,msg:document.getElementById('s-msg').innerText,clamp:document.getElementById('s-clamp')?.innerText})`);});
}
// UE ejemplo + negativos (P-48b signo) + frec 0
await trial('ue ejemplo',async(ev,sleep)=>{await ev(`document.getElementById('ue-ejemplo').click()`);await sleep(300);
 return await ev(`Object.fromEntries([...document.querySelectorAll('#panel-ue [id^="o-"]')].map(e=>[e.id,e.innerText]))`);});
await trial('ue precio bajo (GP negativo)',async(ev,sleep)=>{await ev(`document.getElementById('ue-ejemplo').click()`);await sleep(200);await ev(set('ue-precio','1'));await sleep(300);
 return {...await ev(`Object.fromEntries([...document.querySelectorAll('#panel-ue [id^="o-"]')].map(e=>[e.id,e.innerText]))`),msg:await ev(`document.getElementById('ue-msg').innerText`)};});
// Inventario: lead 0 cobertura baja (P-50b) + bordes
console.log('inv ids probe');
await trial('inv explore',async(ev,sleep)=>{
 return await ev(`[...document.querySelectorAll('[id^="inv-"]')].map(e=>e.id+'='+(e.value??e.innerText))`);});
