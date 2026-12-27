// P-98 verificacion de candidatos: contraste (cadena ancestros), clearf, busquedas, tabs ops.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
let s=await launch(W);
try{
  await s.ev(`location.hash='#/tienda'`);await s.sleep(600);
  console.log('clearf',JSON.stringify(await s.ev(`(()=>{const b=document.querySelector('.clearf');return b?{html:b.outerHTML.slice(0,220),visible:!!b.offsetParent}:null})()`)));
  console.log('contrast-chain',JSON.stringify(await s.ev(`(()=>{const els=[...document.querySelectorAll('main *')].filter(e=>e.children.length===0&&e.innerText?.trim().startsWith('Malla Sombra Monofilamento')&&getComputedStyle(e).fontSize==='11.52px');
    const e=els[0];if(!e)return null;const chain=[];let n=e;while(n&&chain.length<7){const cs=getComputedStyle(n);
    chain.push({tag:n.tagName,c:String(n.className).slice(0,34),color:cs.color,bg:cs.backgroundColor,bgImg:cs.backgroundImage.slice(0,60)});n=n.parentElement}return chain})()`)));
  await s.ev(`location.hash='#/'`);await s.sleep(600);
  console.log('gq-chain',JSON.stringify(await s.ev(`(()=>{const e=document.querySelector('.gq-t');if(!e)return null;const chain=[];let n=e;
    while(n&&chain.length<6){const cs=getComputedStyle(n);chain.push({tag:n.tagName,c:String(n.className).slice(0,34),color:cs.color,bg:cs.backgroundColor,bgImg:cs.backgroundImage.slice(0,60)});n=n.parentElement}return chain})()`)));
  for(const q of ['1kg','1000g','1000 g','kilo','un kilo','semilleros','charola germinacion','tierra','1 litro','2 litros','20 litros']){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(300);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops-nav',JSON.stringify(await s.ev(`[...document.querySelectorAll('nav button,nav a,[role=tab]')].map(e=>(e.innerText||'').trim().slice(0,24)).filter(Boolean)`)));
  const AUDIT=`(()=>{const vis=e=>e.offsetParent!==null||e.getClientRects().length;const txt=document.body.innerText;
   const noName=[...document.querySelectorAll('a,button')].filter(vis).filter(e=>!(e.innerText||'').trim()&&!e.getAttribute('aria-label')&&!e.title).length;
   const noLabel=[...document.querySelectorAll('input,select,textarea')].filter(vis).filter(e=>e.type!=='hidden'&&!e.getAttribute('aria-label')&&!e.labels?.length&&!e.closest('label')).length;
   return {ox:document.documentElement.scrollWidth-innerWidth,noName,noLabel,
    bad:['NaN','undefined','[object','Infinity','2099'].filter(x=>txt.includes(x)),
    broken:[...document.images].filter(i=>vis(i)&&i.complete&&i.naturalWidth===0).length,errors:window.__errors}})()`;
  for(const r of ['#ops','#crm','#gobierno','#erp','#ue','#saas','#directorio','#funnel']){
    await s.ev(`location.hash=${JSON.stringify(r)}`);await s.sleep(500);
    console.log('ops',r,JSON.stringify(await s.ev(AUDIT)),JSON.stringify(await s.ev(`document.querySelector('h1,h2')?.innerText?.slice(0,40)`)));}
}finally{s.close();}
