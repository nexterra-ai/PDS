import { launch } from './probe-cdp.mjs';
const base='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const s=await launch(base+'#/tienda'); const {ev,sleep}=s;
try{ await sleep(700);
 console.log('langbtns',JSON.stringify(await ev(`[...document.querySelectorAll('[data-lang]')].map(e=>e.getAttribute('data-lang')+':'+e.innerText.trim().slice(0,20))`)));
 for(const code of ['fr','de','nl','es']){
  await ev(`document.querySelector('[data-lang="${code}"]')?.click()`); await sleep(600);
  console.log('lang',code,JSON.stringify(await ev(`({htmlLang:document.documentElement.lang,summaries:[...document.querySelectorAll('summary')].map(e=>e.innerText.trim().slice(0,80)).slice(0,4),count:document.querySelector('.resultcount')?.innerText?.slice(0,60)})`)));
 }
 console.log('meta',JSON.stringify(await ev(`({errors:window.__errors,opened:window.__opened,ox:document.documentElement.scrollWidth-innerWidth})`)));
} finally{s.close();}
const s2=await launch('file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html');
try{ await s2.sleep(700);
 console.log('ops-singular-borde',JSON.stringify(await s2.ev(`(()=>{const t=document.body.innerText;const out={};for(const k of ['meses','fichas','filas','dias','días']){out['1 '+k]=(t.match(new RegExp('\\\\b1 '+k+'\\\\b','g'))||[]).length}return out})()`)));
} finally{s2.close();}
