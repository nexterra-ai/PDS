// P-97 antes/despues (24 dic 2026 20:36 CST gate): targets + texto chico + regresion, headless 390x844.
import { launch } from './probe-cdp.mjs';
const W=process.env.P97_W||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O=process.env.P97_O||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const AUDIT=`(()=>{const vis=e=>e.offsetParent!==null||e.getClientRects().length;
 const tg=[...document.querySelectorAll('a,button,input[type=checkbox]')].filter(vis).map(e=>{const r=e.getBoundingClientRect();
   return {t:(e.innerText||e.value||e.type||'').trim().slice(0,28),h:Math.round(r.height),w:Math.round(r.width),c:e.className&&String(e.className).slice(0,40)}})
   .filter(x=>x.h>0&&x.h<40&&!/Saltar al contenido/.test(x.t));
 const small=[...document.querySelectorAll('main *')].filter(e=>e.children.length===0&&vis(e)&&e.innerText?.trim().length>20&&parseFloat(getComputedStyle(e).fontSize)<11);
 const byFs={}; small.forEach(e=>{const f=getComputedStyle(e).fontSize;byFs[f]=(byFs[f]||0)+1});
 return {ox:document.documentElement.scrollWidth-innerWidth,smallTargets:tg.length,
   sample:tg.slice(0,6),smallTxt:small.length,byFs,
   smallSample:small.slice(0,4).map(e=>({t:e.innerText.trim().slice(0,40),fs:getComputedStyle(e).fontSize,c:String(e.className).slice(0,40)})),
   errors:window.__errors,opened:window.__opened}})()`;
let s=await launch(W);
try{
  for(const r of ['#/','#/tienda','#/catalogo-maestro','#/cotizador','#/contacto','#/grupo']){
    await s.ev(`location.hash=${JSON.stringify(r)}`);await s.sleep(450);
    console.log('web',r,JSON.stringify(await s.ev(AUDIT)));
  }
  for(const q of ['noventa por ciento','bolsa10x20','medio','medida','semilla','macetas']){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(300);
    console.log('search',q,JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));
  }
}finally{s.close();}
s=await launch(O);
try{
  for(const r of ['#ops','#crm','#gobierno']){
    await s.ev(`location.hash=${JSON.stringify(r)}`);await s.sleep(550);
    console.log('ops',r,JSON.stringify(await s.ev(AUDIT)));
  }
  await s.ev(`location.hash='#gobierno'`);await s.sleep(500);
  console.log('gob-label',JSON.stringify(await s.ev(`(()=>{const i=document.querySelector('#idx-q');
    return {visible:i?.closest('label')?.innerText?.trim().slice(0,80),aria:i?.getAttribute('aria-label')}})()`)));
  console.log('gob-filter',JSON.stringify(await s.ev(`(()=>{const i=document.querySelector('#idx-q');
    i.focus();i.value='xyzabc123';i.dispatchEvent(new Event('input',{bubbles:true}));
    return document.querySelector('#idx-msg')?.innerText})()`)));
}finally{s.close();}
