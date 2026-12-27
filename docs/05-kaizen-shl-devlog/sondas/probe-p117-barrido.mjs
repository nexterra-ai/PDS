// P-117 barrido (26 dic 2026 07:06 CST gate, pending=0, elapsed 7200s):
// angulo nuevo: conversacional/intencion, compuestos pegados y con guion,
// porciento junto, SKU partido, con/sin tapa/asa, participios,
// superlativo/barato, plantula/chapin, tierra preparada, plastica,
// galvanizado, pp/pe, cuarto de pulgada, numero ES ante sustantivo.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['tienen bolsas','busco maceta','quiero una cubeta','necesito malla sombra','cuanto cuesta una cubeta','precio de la malla sombra','hay charolas','venden rafia','mallasombra','bolsavivero','macetacuadrada','bolsanegra','malla-sombra','bolsa-vivero','bolsa/vivero','90 porciento','noventa porciento','90% sombra','BOL VIV','BOL-VIV','bolviv','con tapa','sin tapa','con asa','sin asa','cubeta con tapa','bote con tapa','bolsa con asa','regado','sembrado','trasplantado','fertilizado','acolchado','mas grande','mas chica','la mas grande','barato','barata','economico','economica','plantula','plantulas','plantin','plantines','chapin','chapines','tierra preparada','tierra para maceta','para plantas','para arboles','para basura','plastica','plastico','plasticas','galvanizado','galvanizada','pp','pe','cuarto de pulgada','un cuarto de pulgada','tres bolsas','cuatro macetas','bolsa','maceta','cubeta','malla sombra','tapa','asa','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('menciones',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>[p.code,p.n,p.med,p.unidad,p.d,p.cat,p.mat,p.color].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,''));const c=w=>T.filter(t=>t.includes(w)).length;const words=['tapa','asa','plantula','chapin','preparada','galvaniz','barat','economic','regado','sembrado','trasplantado','fertilizado'];return Object.fromEntries(words.map(w=>[w,c(w)]))})()`)));
  console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['quiero una cubeta','mallasombra','90 porciento','con tapa','plantula'].map(q=>[q,r(q).slice(0,3)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
