// P-98 barrido (24 dic 2026 22:36 CST gate, pending=2, elapsed 7200s): angulos nuevos
// contraste, nombres accesibles, NaN/undefined visibles, busquedas borde, desktop 1280.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const AUDIT=`(()=>{const vis=e=>e.offsetParent!==null||e.getClientRects().length;
 const lum=c=>{const m=c.match(/[\\d.]+/g);if(!m)return null;let[r,g,b,a]=m.map(Number);if(a===0)return null;
  const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b)};
 const bgOf=e=>{let n=e;while(n){const c=getComputedStyle(n).backgroundColor;if(c&&!/rgba\\(0, 0, 0, 0\\)|transparent/.test(c))return c;n=n.parentElement}return 'rgb(255,255,255)'};
 const lowC=[];[...document.querySelectorAll('main *,header *,footer *')].filter(e=>e.children.length===0&&vis(e)&&e.innerText?.trim().length>15).forEach(e=>{
  const cs=getComputedStyle(e),L1=lum(cs.color),L2=lum(bgOf(e));if(L1==null||L2==null)return;
  const ratio=(Math.max(L1,L2)+0.05)/(Math.min(L1,L2)+0.05);const big=parseFloat(cs.fontSize)>=24||(parseFloat(cs.fontSize)>=18.66&&+cs.fontWeight>=700);
  if(ratio<(big?3:4.5))lowC.push({t:e.innerText.trim().slice(0,32),r:+ratio.toFixed(2),fs:cs.fontSize,c:String(e.className).slice(0,30)})});
 const noName=[...document.querySelectorAll('a,button')].filter(vis).filter(e=>!(e.innerText||'').trim()&&!e.getAttribute('aria-label')&&!e.title&&!e.querySelector('img[alt]:not([alt=""])'))
  .map(e=>({tag:e.tagName,c:String(e.className).slice(0,30),href:(e.getAttribute('href')||'').slice(0,40)}));
 const noLabel=[...document.querySelectorAll('input,select,textarea')].filter(vis).filter(e=>e.type!=='hidden'&&!e.getAttribute('aria-label')&&!e.labels?.length&&!e.closest('label'))
  .map(e=>({type:e.type||e.tagName,ph:(e.placeholder||'').slice(0,30),id:e.id}));
 const txt=document.body.innerText;
 const bad=['NaN','undefined','[object','Infinity','null null','2099','-0%','%null'].filter(s=>txt.includes(s));
 const hs=[...document.querySelectorAll('h1,h2,h3,h4')].filter(vis).map(e=>+e.tagName[1]);
 let skip=0;for(let i=1;i<hs.length;i++)if(hs[i]>hs[i-1]+1)skip++;
 const ids={};[...document.querySelectorAll('[id]')].forEach(e=>ids[e.id]=(ids[e.id]||0)+1);
 return {ox:document.documentElement.scrollWidth-innerWidth,h1:document.querySelectorAll('h1').length,
  title:document.title.slice(0,50),lowContrast:lowC.length,lowSample:lowC.slice(0,5),
  noName:noName.length,noNameSample:noName.slice(0,4),noLabel:noLabel.length,noLabelSample:noLabel.slice(0,4),
  badText:bad,headingSkips:skip,dupIds:Object.entries(ids).filter(([,n])=>n>1).map(([k])=>k).slice(0,5),
  brokenImgs:[...document.images].filter(i=>vis(i)&&i.complete&&i.naturalWidth===0).length,
  errors:window.__errors}})()`;
let s=await launch(W);
try{
  const routes=await s.ev(`[...new Set([...document.querySelectorAll('a[href^="#/"]')].map(a=>a.getAttribute('href').split('?')[0]))]`);
  console.log('web routes',JSON.stringify(routes));
  for(const r of routes){await s.ev(`location.hash=${JSON.stringify(r)}`);await s.sleep(420);
    console.log('web',r,JSON.stringify(await s.ev(AUDIT)));}
  for(const q of ['10 x 20','10×20','500 gr','1 kg','charolas','macetaa','rollo','riego por goteo','malla 90','sustrato coco','bolsa negra','tierra negra','semillero','invernadero']){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(300);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
  await s.send('Emulation.setDeviceMetricsOverride',{width:1280,height:800,deviceScaleFactor:1,mobile:false});
  for(const r of ['#/','#/tienda','#/cotizador']){await s.ev(`location.hash=${JSON.stringify(r)}`);await s.sleep(450);
    console.log('web-desktop',r,JSON.stringify(await s.ev(AUDIT)));}
}finally{s.close();}
s=await launch(O);
try{
  const tabs=await s.ev(`[...new Set([...document.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href')).filter(h=>/^#[a-z]+$/.test(h)))]`);
  console.log('ops tabs',JSON.stringify(tabs));
  for(const r of tabs){await s.ev(`location.hash=${JSON.stringify(r)}`);await s.sleep(500);
    console.log('ops',r,JSON.stringify(await s.ev(AUDIT)));}
  await s.send('Emulation.setDeviceMetricsOverride',{width:1280,height:800,deviceScaleFactor:1,mobile:false});
  for(const r of tabs.slice(0,4)){await s.ev(`location.hash=${JSON.stringify(r)}`);await s.sleep(450);
    console.log('ops-desktop',r,JSON.stringify(await s.ev(AUDIT)));}
}finally{s.close();}
