// P-114 barrido (26 dic 2026 01:06 CST gate, pending=0, elapsed 7200s):
// angulo nuevo: numero EN en palabra ante unidad, centimeter/meter/millimeter,
// plurales EN, material polipropileno/UV/biodegradable/reciclado, abreviaturas MX
// kgs/grs/lts/mts/pzas, m2/metros cuadrados, adjetivos EN waterproof/heavy duty.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['ten kilograms','five hundred grams','nineteen liters','twenty liters','one liter','quarter inch','three quarter inch','centimeter','centimeters','25 centimeters','meter','meters','millimeter','millimeters','bags','pots','trays','boxes','buckets','hoses','polypropylene','polipropileno','pp','uv','anti uv','anti-uv','estabilizado','biodegradable','compostable','reciclado','recycled','virgen','virgin','antiinsecto','anti insectos','mosquitero','insect net','antihelada','antigranizo','kgs','10 kgs','grs','500 grs','lts','19 lts','mts','pzas','pz','uds','m2','metros cuadrados','metro cuadrado','square meter','waterproof','impermeable','heavy duty','reinforced','reforzado','grueso','delgado','resistente','durable','plantar','fumigar','barrer','trapear','embalar','estibar','presentacion','se vende','por pieza','por kilo','mayoreo','menudeo','envio','entrega','garantia','bolsa','maceta','kilo','litros','pulgada','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('menciones',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>[p.code,p.n,p.med,p.unidad,p.d,p.cat,p.mat,p.color].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,''));const c=w=>T.filter(t=>t.includes(w)).length;const words=['polipropileno','polypropylene',' uv','uv ','biodegradable','compostable','reciclado','virgen','insecto','mosquitero','helada','granizo','impermeable','reforzado','grueso','delgado','resistente','plantar','fumig','barrer','trapear','embal','estib','presentacion','se vende','pieza','mayoreo','menudeo','envio','entrega','garantia','cuadrado','m2','centimetro','milimetro','metro'];return Object.fromEntries(words.map(w=>[w,c(w)]))})()`)));
  console.log('nombres',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>({code:p.code,n:p.n,mat:p.mat,med:p.med,t:[p.code,p.n,p.d,p.cat,p.mat,p.med].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'')}));const f=w=>T.filter(x=>x.t.includes(w)).slice(0,5).map(x=>x.code+':'+x.n+'|'+x.mat+'|'+x.med);return Object.fromEntries(['polipropileno','uv','biodegradable','reciclado','insecto','impermeable','reforzado','resistente','pieza','cuadrado','centimetro'].map(w=>[w,f(w)]))})()`)));
  console.log('mats',JSON.stringify(await s.ev(`(()=>{const m={};PRODUCTS.forEach(p=>{m[p.mat]=(m[p.mat]||0)+1});return m})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
