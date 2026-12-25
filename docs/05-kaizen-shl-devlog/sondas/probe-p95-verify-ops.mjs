import { launch } from './probe-cdp.mjs';
const base='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const s=await launch(base); const {ev,sleep}=s;
try{ await sleep(700);
 console.log('sospechosos',JSON.stringify(await ev(`(()=>{const t=document.body.innerText;const out={};for(const k of ['1 meses','1 fichas','1 filas','1,203','370,741','2099']){out[k]=t.split(k).length-1}return out})()`)));
 await ev(`(()=>{const e=document.getElementById('dir-q');if(e){e.value='gobierno morelos';e.dispatchEvent(new Event('input',{bubbles:true}))}})()`); await sleep(500);
 console.log('gobierno-morelos',JSON.stringify(await ev(`({count:document.getElementById('dir-count')?.innerText,rows:document.querySelectorAll('#dir-body > *').length})`)));
 await ev(`(()=>{const e=document.getElementById('dir-q');e.value='';e.dispatchEvent(new Event('input',{bubbles:true}))})()`); await sleep(400);
 console.log('dir-restaurado',JSON.stringify(await ev(`document.getElementById('dir-count')?.innerText`)));
 // CRM editar ficha (sesión, sin guardar cambios reales: abrir edición y cancelar)
 await ev(`document.getElementById('tab-crm')?.click()`); await sleep(600);
 console.log('crm',JSON.stringify(await ev(`({editar:[...document.querySelectorAll('#panel-crm button')].filter(e=>e.innerText.trim()==='Editar').length,kanbanCards:[...document.querySelectorAll('#panel-crm [class*=card]')].filter(e=>e.offsetParent).length,fechas2099:(document.getElementById('panel-crm').innerText.match(/2099/g)||[]).length})`)));
 console.log('crm-editar-abre',JSON.stringify(await ev(`(()=>{const b=[...document.querySelectorAll('#panel-crm button')].find(e=>e.innerText.trim()==='Editar');if(!b)return 'sin Editar';b.click();return {principal:document.getElementById('lead-add')?.innerText,cancelVisible:!document.getElementById('lead-edit-cancel')?.hidden,cuenta:document.getElementById('lf-cuenta')?.value?.slice(0,40)}})()`)));
 await sleep(300);
 console.log('crm-cancelar',JSON.stringify(await ev(`(()=>{document.getElementById('lead-edit-cancel')?.click();return {principal:document.getElementById('lead-add')?.innerText,cancelVisible:!document.getElementById('lead-edit-cancel')?.hidden}})()`)));
 // ERP alta SKU presente (no dar de alta: solo presencia de campos/botón)
 console.log('alta-sku',JSON.stringify(await ev(`({btn:document.getElementById('sku-add')?.innerText||null,inputs:[...document.querySelectorAll('[id^="sku-"]')].map(e=>e.id)})`)));
 // inventario/cobertura visibles
 console.log('inv',JSON.stringify(await ev(`({stock:document.getElementById('inv-stock')?.value,outs:[...document.querySelectorAll('#panel-erp [id]')].filter(e=>/inv|cob/.test(e.id)).map(e=>e.id+'='+(e.innerText||e.value||'').trim().slice(0,70)).slice(0,12)})`)));
 // grafo nodos
 console.log('grafo',JSON.stringify(await ev(`({gnodes:document.querySelectorAll('.gnode').length,detail:!!document.getElementById('graph-detail')})`)));
 console.log('meta',JSON.stringify(await ev(`({ox:document.documentElement.scrollWidth-innerWidth,errors:window.__errors,opened:window.__opened})`)));
} finally{s.close();}
