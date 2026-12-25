import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
let s=await launch(W);
try{
 for(const q of ['maceta','maceta 25','25 cm','25cm','maceta 25cm','malla sombra 90%','4x100','malla 4x100','sombra 4','bolsa basura','bolsa para basura 90x120']){
  await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(300);
  console.log('search',q,JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));
 }
 await s.ev(`location.hash='#/tienda?q=bolsa%20vivero'`);await s.sleep(600);
 console.log('botones-comanda',JSON.stringify(await s.ev(`[...document.querySelectorAll('button,a')].filter(e=>/comanda/i.test(e.innerText||'')).slice(0,8).map(e=>({t:e.innerText.trim().slice(0,40),vis:!!e.offsetParent,h:Math.round(e.getBoundingClientRect().height)}))`)));
 console.log('chips34',JSON.stringify(await s.ev(`(()=>{const a=[...document.querySelectorAll('a,button')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<36);const m={};a.forEach(e=>{const k=Math.round(e.getBoundingClientRect().height)+'px '+(e.innerText||'').trim().slice(0,24);m[k]=(m[k]||0)+1});return m})()`)));
}finally{s.close();}
s=await launch(O);
try{
 await s.ev(`location.hash='#gobierno'`);await s.sleep(700);
 const count=async()=>await s.ev(`({cards:document.querySelectorAll('article,.card,[class*=card]').length,rows:document.querySelectorAll('tbody tr').length,visibleTxt:document.body.innerText.length})`);
 console.log('gob-base',JSON.stringify(await count()));
 for(const q of ['sepomex','xyzabc123','']){
  await s.ev(`(()=>{const inp=[...document.querySelectorAll('input')].find(e=>e.offsetParent&&/bolsa, SEPOMEX/.test(e.placeholder||''));inp.focus();inp.value=${JSON.stringify(q)};inp.dispatchEvent(new Event('input',{bubbles:true}));})()`);
  await s.sleep(500);console.log('gob-search',JSON.stringify(q),JSON.stringify(await count()));
 }
 console.log('gob-small',JSON.stringify(await s.ev(`(()=>{const a=[...document.querySelectorAll('a,button')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<36);const m={};a.forEach(e=>{const k=Math.round(e.getBoundingClientRect().height)+'px '+(e.innerText||'').trim().slice(0,20);m[k]=(m[k]||0)+1});return m})()`)));
 await s.ev(`location.hash='#crm'`);await s.sleep(600);
 console.log('crm-small',JSON.stringify(await s.ev(`[...document.querySelectorAll('button,a,input')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<36).map(e=>({tag:e.tagName,type:e.type,t:(e.innerText||e.value||e.getAttribute('aria-label')||'').trim().slice(0,30),h:Math.round(e.getBoundingClientRect().height)}))`)));
}finally{s.close();}
