// Barrido P-96 (24 dic 2026 noche): defectos observables website+ops, solo evidencia.
// Headless local 390x844, file://, red abortada, window.open stub. No builder.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
async function audit(s,label){
  return await s.ev(`(()=>{const vis=e=>e.offsetParent!==null||getComputedStyle(e).position==='fixed';
    const small=[...document.querySelectorAll('button,a[href],input,select')].filter(vis).map(e=>({t:(e.innerText||e.value||e.getAttribute('aria-label')||'').trim().slice(0,28),h:Math.round(e.getBoundingClientRect().height),w:Math.round(e.getBoundingClientRect().width)})).filter(x=>x.h>0&&x.h<36);
    const imgs=[...document.images].filter(i=>vis(i));
    return {label:${JSON.stringify(label)},hash:location.hash,h1:[...document.querySelectorAll('h1')].filter(vis).map(e=>e.innerText.trim().slice(0,50)),
    mainChars:(document.querySelector('main')?.innerText||document.body.innerText).length,
    ox:document.documentElement.scrollWidth-innerWidth,
    brokenImgs:imgs.filter(i=>i.complete&&i.naturalWidth===0).length,imgs:imgs.length,
    smallTargets:small.length,smallSample:small.slice(0,6),
    unlabeled:[...document.querySelectorAll('input,select,textarea')].filter(vis).filter(e=>!e.labels?.length&&!e.getAttribute('aria-label')&&!e.getAttribute('aria-labelledby')&&!e.placeholder).length,
    errors:window.__errors,opened:window.__opened}})()`);
}
let s=await launch(W);
try{
  const routes=['#/','#/tienda','#/catalogo-maestro','#/diagnostico','#/cotizador','#/contacto','#/grupo','#/nosotros','#/guias','#/perfil/jardin-en-casa','#/perfil/vivero-comercial','#/categoria/bolsa-vivero','#/categoria/malla-raschel','#/categoria/acolchados-polysur','#/ruta-que-no-existe'];
  for(const r of routes){await s.ev(`location.hash=${JSON.stringify(r)}`);await s.sleep(450);console.log(JSON.stringify(await audit(s,'web '+r)));}
  for(const q of ['bolsa vivero 10x20 calibre 500','malla sombra 90% 4x100','maceta 25 cm','charola germinacion 200 cavidades','bolsa para basura','sustrato coco','riego por goteo','acolchado blanco negro','rafia','xyzabc123']){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(350);
    console.log('search',q,JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));
  }
  // comanda: agregar desde tienda y revisar drawer
  await s.ev(`location.hash='#/tienda?q=bolsa%20vivero'`);await s.sleep(500);
  console.log('comanda-add',JSON.stringify(await s.ev(`(()=>{const b=[...document.querySelectorAll('button')].find(e=>/comanda/i.test(e.innerText)&&e.offsetParent);if(!b)return 'sin boton';b.click();return b.innerText.trim().slice(0,40)})()`)));
  await s.sleep(600);console.log(JSON.stringify(await audit(s,'web tras agregar comanda')));
}finally{s.close();}
s=await launch(O);
try{
  for(const r of ['#ops','#crm','#erp','#ue','#saas','#gobierno']){
    await s.ev(`location.hash=${JSON.stringify(r)}`);await s.sleep(550);console.log(JSON.stringify(await audit(s,'ops '+r)));
  }
  for(const q of ['sepomex','gobierno morelos','denue jiutepec','bolsa vivero','xyzabc123']){
    console.log('ops-search-campo',q,JSON.stringify(await s.ev(`(()=>{const inp=[...document.querySelectorAll('input[type=search],input[placeholder*=uscar]')].find(e=>e.offsetParent);if(!inp)return 'sin buscador visible en '+location.hash;inp.focus();inp.value=${JSON.stringify(q)};inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}));return inp.placeholder||inp.id})()`)));
    await s.sleep(450);
    console.log('ops-search-result',q,JSON.stringify(await s.ev(`({hash:location.hash,txt:(document.querySelector('main')?.innerText||'').slice(0,120).replace(/\\n/g,' | '),ox:document.documentElement.scrollWidth-innerWidth,errors:window.__errors})`)));
  }
}finally{s.close();}
