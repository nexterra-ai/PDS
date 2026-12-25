import { launch } from './probe-cdp.mjs';
// Website: filtro Material en tienda
{
 const s=await launch('file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html#/tienda'); const {ev,sleep}=s;
 try{ await sleep(900);
  console.log('web material ctx',JSON.stringify(await ev(`(()=>{const t=document.body.innerText;const i=t.search(/Material/i);return i<0?null:t.slice(Math.max(0,i-100),i+400)})()`)));
  console.log('web selects',JSON.stringify(await ev(`[...document.querySelectorAll('select')].map(s=>({id:s.id,opts:[...s.options].map(o=>o.text).slice(0,12)}))`)));
  console.log('web porConfirmar ctx',JSON.stringify(await ev(`(()=>{const t=document.body.innerText;const out=[];let i=0;while((i=t.indexOf('Por confirmar',i))>=0&&out.length<5){out.push(t.slice(Math.max(0,i-60),i+30));i+=13}return out})()`)));
 } finally{s.close();}
}
await new Promise(r=>setTimeout(r,600));
// Ops: residuales P-51b/P-50b/P-48b + vacío directorio
{
 const s=await launch('file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html'); const {ev,sleep}=s;
 try{ await sleep(900);
  console.log('ops tabs',JSON.stringify(await ev(`[...document.querySelectorAll('[id^="tab-"]')].map(e=>e.id)`)));
  console.log('ops dir base',JSON.stringify(await ev(`({count:document.getElementById('dir-count')?.innerText,rows:document.querySelectorAll('#dir-body > *').length})`)));
  await ev(`(()=>{const e=document.getElementById('dir-q'); if(e){e.value='xyzabc123';e.dispatchEvent(new Event('input',{bubbles:true}));}})()`); await sleep(350);
  console.log('ops dir sin match',JSON.stringify(await ev(`({count:document.getElementById('dir-count')?.innerText,rows:document.querySelectorAll('#dir-body > *').length,body:document.getElementById('dir-body')?.innerText.slice(0,240)})`)));
  await ev(`(()=>{const e=document.getElementById('dir-q'); e.value='';e.dispatchEvent(new Event('input',{bubbles:true}));})()`); await sleep(350);
  console.log('ops dir restaurado',JSON.stringify(await ev(`({count:document.getElementById('dir-count')?.innerText,rows:document.querySelectorAll('#dir-body > *').length})`)));
  console.log('ops ue-msg',JSON.stringify(await ev(`document.getElementById('ue-msg')?.innerText`)));
  console.log('ops ue outs',JSON.stringify(await ev(`[...document.querySelectorAll('#panel-ue [id^="o-"]')].map(e=>e.id+'='+e.innerText)`)));
  console.log('ops s-msg',JSON.stringify(await ev(`document.getElementById('s-msg')?.innerText`)));
  console.log('ops saas outs',JSON.stringify(await ev(`[...document.querySelectorAll('#panel-saas [id^="so-"]')].map(e=>e.id+'='+e.innerText)`)));
  console.log('ops meta',JSON.stringify({skip:await ev(`!!document.getElementById('skipLink')`),ox:await ev(`document.documentElement.scrollWidth-innerWidth`),errors:await ev(`window.__errors`),opened:await ev(`window.__opened`)}));
 } finally{s.close();}
}
