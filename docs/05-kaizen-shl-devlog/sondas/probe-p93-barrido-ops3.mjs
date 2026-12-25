import { launch } from './probe-cdp.mjs';
const BASE='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
async function trial(label,vals){
 const {ev,sleep,close}=await launch(BASE);
 try{ await sleep(800);
  for(const [id,v] of Object.entries(vals)){
   await ev(`(()=>{const e=document.getElementById('${id}');e.value=${JSON.stringify(v)};e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));})()`); await sleep(150);
  }
  await sleep(250);
  console.log(label,JSON.stringify(await ev(`({cob:document.getElementById('inv-cob').innerText,reorden:document.getElementById('inv-reorden').innerText,estado:document.getElementById('inv-estado').innerText,msg:document.getElementById('inv-msg').innerText})`)),
   'errors',JSON.stringify(await ev(`window.__errors`)),'opened',JSON.stringify(await ev(`window.__opened`)));
 }finally{close();}
}
await trial('lead0 cob0.1',{'inv-stock':'1','inv-uso':'10','inv-lead':'0'});
await trial('lead5 cob0.1',{'inv-stock':'1','inv-uso':'10','inv-lead':'5'});
await trial('stock0 uso10 lead5',{'inv-stock':'0','inv-uso':'10','inv-lead':'5'});
await trial('uso0',{'inv-stock':'100','inv-uso':'0','inv-lead':'5'});
await trial('negativos',{'inv-stock':'-50','inv-uso':'10','inv-lead':'-3'});
await trial('sano',{'inv-stock':'1000','inv-uso':'10','inv-lead':'5'});
await trial('cob1dia lead5',{'inv-stock':'10','inv-uso':'10','inv-lead':'5'});
