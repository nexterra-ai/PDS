import { launch } from './probe-cdp.mjs';
const BASE='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const s=await launch(BASE); const {ev,sleep}=s;
try{ await sleep(900);
 console.log('tabs',JSON.stringify(await ev(`[...document.querySelectorAll('[id^="tab-"]')].map(e=>e.id+':'+e.innerText.slice(0,30))`)));
 // dir-count residual P-51b: buscar en directorio
 console.log('dir base',JSON.stringify(await ev(`({count:document.getElementById('dir-count')?.innerText,rows:document.querySelectorAll('#dir-body > *').length})`)));
 await ev(`(()=>{const e=document.getElementById('dir-q'); if(e){e.value='xyzabc123';e.dispatchEvent(new Event('input',{bubbles:true}));}})()`); await sleep(300);
 console.log('dir filtro sin match',JSON.stringify(await ev(`({count:document.getElementById('dir-count')?.innerText,rows:document.querySelectorAll('#dir-body > *').length,body:document.getElementById('dir-body')?.innerText.slice(0,200)})`)));
 await ev(`(()=>{const e=document.getElementById('dir-q'); e.value='';e.dispatchEvent(new Event('input',{bubbles:true}));})()`); await sleep(300);
 // UE inputs y salidas
 console.log('ue inputs',JSON.stringify(await ev(`[...document.querySelectorAll('#panel-ue input')].map(e=>e.id+'='+e.value)`)));
 console.log('ue outs',JSON.stringify(await ev(`[...document.querySelectorAll('#panel-ue [id^="o-"]')].map(e=>e.id+'='+e.innerText)`)));
 console.log('ue-msg',JSON.stringify(await ev(`document.getElementById('ue-msg')?.innerText`)));
 // SaaS
 console.log('saas inputs',JSON.stringify(await ev(`[...document.querySelectorAll('#panel-saas input')].map(e=>e.id+'='+e.value)`)));
 console.log('saas outs',JSON.stringify(await ev(`[...document.querySelectorAll('#panel-saas [id^="so-"]')].map(e=>e.id+'='+e.innerText)`)));
 console.log('s-msg',JSON.stringify(await ev(`document.getElementById('s-msg')?.innerText`)));
 console.log('meta',JSON.stringify({skip:await ev(`!!document.getElementById('skipLink')`),ox:await ev(`document.documentElement.scrollWidth-innerWidth`),errors:await ev(`window.__errors`),opened:await ev(`window.__opened`)}));
} finally{s.close();}
