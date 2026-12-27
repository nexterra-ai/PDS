// Gate P-96 (24 dic 2026 19:36 CST): verificar candidatos + barrido extra, solo evidencia.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
let s=await launch(W);
try{
  for(const q of ['macetas','bolsas vivero','mallas sombra','BOLVIV1020','bolviv1020','vivero bolsa','bolsa vivero','maceta 15 litros','maceta 40 litros','malla 90','sombra 90%','charolas','sustratos','fertilizantes','acolchado','rafia negra','bolsa negra','bolsa blanca']){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(300);
    console.log('search',q,JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));
  }
  for(const r of ['#/','#/tienda','#/contacto','#/grupo','#/cotizador']){
    await s.ev(`location.hash=${JSON.stringify(r)}`);await s.sleep(400);
    console.log('audit',r,JSON.stringify(await s.ev(`(()=>{const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);const dup=ids.filter((v,i)=>ids.indexOf(v)!==i);
      const hs=[...document.querySelectorAll('h1,h2,h3,h4')].filter(e=>e.offsetParent).map(e=>+e.tagName[1]);
      let jumps=0;for(let i=1;i<hs.length;i++)if(hs[i]>hs[i-1]+1)jumps++;
      const smallTxt=[...document.querySelectorAll('main *')].filter(e=>e.children.length===0&&e.offsetParent&&e.innerText?.trim().length>20&&parseFloat(getComputedStyle(e).fontSize)<11).length;
      return {dupIds:[...new Set(dup)].slice(0,5),headingJumps:jumps,smallTxt,lang:document.documentElement.lang,
      imgsNoAlt:[...document.images].filter(i=>i.offsetParent&&!i.alt).length}})()`)));
  }
}finally{s.close();}
s=await launch(O);
try{
  await s.ev(`location.hash='#gobierno'`);await s.sleep(600);
  console.log('gob-scope',JSON.stringify(await s.ev(`(()=>{const inp=document.querySelector('#idx-q');const grid=document.querySelector('#idx-grid');
    const before=grid?grid.children.length:-1;
    inp.focus();inp.value='xyzabc123';inp.dispatchEvent(new Event('input',{bubbles:true}));
    return {label:inp.getAttribute('aria-label'),visibleLabel:inp.closest('label')?.innerText?.trim().slice(0,60),
    gridBefore:before,msg:document.querySelector('#idx-msg')?.innerText}})()`)));
  await s.sleep(400);
  console.log('gob-after',JSON.stringify(await s.ev(`({grid:document.querySelector('#idx-grid')?.children.length,msg:document.querySelector('#idx-msg')?.innerText})`)));
  for(const r of ['#ops','#crm','#erp','#ue','#saas','#gobierno']){
    await s.ev(`location.hash=${JSON.stringify(r)}`);await s.sleep(450);
    console.log('ops-audit',r,JSON.stringify(await s.ev(`(()=>{const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);const dup=ids.filter((v,i)=>ids.indexOf(v)!==i);
      return {dupIds:[...new Set(dup)].slice(0,5),smallTxt:[...document.querySelectorAll('main *')].filter(e=>e.children.length===0&&e.offsetParent&&e.innerText?.trim().length>20&&parseFloat(getComputedStyle(e).fontSize)<11).length}})()`)));
  }
}finally{s.close();}
