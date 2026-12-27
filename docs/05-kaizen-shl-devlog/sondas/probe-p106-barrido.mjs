// P-106 barrido (25 dic 2026 11:06 CST gate, pending=0, elapsed 7200s):
// angulo nuevo: maya (grafia MX de malla), diminutivos, typos frecuentes,
// mandado/asa/camiseta, tunel/casa sombra, cavidades, escoba/jerga/franela,
// plastico/polietileno, SKU con espacio/guion, cavidades, botellon.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['maya','maya sombra','malla','bolsita','bolsitas','macetita','cajita','costalito','bibero','bolza','sonbra','maseta','sustracto','mandado','bolsa de mandado','bolsa de super','asa','bolsa de asa','camiseta','tunel','macro tunel','microtunel','casa sombra','shade','cavidades','charola 200','trasplante','botellon','galonera','escoba','recogedor','franela','jerga','selladora','engrapadora','flejar','plastico','plastico negro','hule negro','polietileno','BOLVIV 1020','bolviv-1020','10 x 20 cm','bolsa 10 x 20','morral','tote','shopping','invernadero','charola','goteo','cintilla','manguera ciega','conector inicial','sembradora','vivero','bolsa','sombra','maceta','sustrato','caja','costal','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(150);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('menciones',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>[p.code,p.n,p.med,p.unidad,p.d,p.cat].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,''));const c=w=>T.filter(t=>t.includes(w)).length;const words=['maya','malla','bolsita','macetita','mandado','asa','camiseta','tunel','cavidades','cavidad','trasplante','botellon','escoba','recogedor','franela','jerga','selladora','plastico','polietileno','morral','invernadero','charola','goteo','cintilla','sembradora','trapeador','hule','super','mercado'];return Object.fromEntries(words.map(w=>[w,c(w)]))})()`)));
  console.log('nombres',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>({code:p.code,n:p.n,t:[p.code,p.n,p.d,p.cat].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'')}));const f=w=>T.filter(x=>x.t.includes(w)).slice(0,4).map(x=>x.code+':'+x.n);return Object.fromEntries(['asa','camiseta','tunel','cavidad','escoba','jerga','franela','plastico','polietileno','invernadero','charola','goteo','hule','mandado'].map(w=>[w,f(w)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
