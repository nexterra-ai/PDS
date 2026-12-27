// P-113 barrido (25 dic 2026 23:06 CST gate, pending=0, elapsed 7200s):
// angulo nuevo: unidades/medidas EN (inch/gallon/pound), numero en palabra EN,
// material tecnico (LDPE/HDPE/alta-baja densidad), cultivo destino, aumentativos MX,
// frases con para/de canonicas no probadas.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['inch','inches','1 inch','half inch','foot','feet','gallon','gallons','5 gallon','liter','litre','liters','gram','grams','kilogram','pound','pounds','ounce','ninety percent','fifty percent','ten','twenty','ldpe','hdpe','low density','high density','baja densidad','alta densidad','polietileno de baja densidad','bolsa para vivero','bolsa para planta','maceta para planta','malla para sombra','malla raschel','raschel','bolsa para tomate','para tomate','tomate','fresa','aguacate','jitomate','chile','maiz','cafe','bolsota','macetota','cubetota','cajota','costalote','tina','bote de 200 litros','tambo de 200 litros','cubeta de 20 litros','garrafon de 20 litros','precio','comprar','venta de bolsa','bolsa negra para vivero','bolsa de polietileno','maceta de barro','barro','ceramica','fibra de coco','peat moss','perlita','vermiculita','tepojal','tezontle','humus','composta','lombricomposta','pulgada','pulgadas','galon','galones','libra','libras','onza','bolsa','maceta','cubeta','tambo','bote','garrafon','sustrato','coco','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('menciones',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>[p.code,p.n,p.med,p.unidad,p.d,p.cat,p.mat,p.color].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,''));const c=w=>T.filter(t=>t.includes(w)).length;const words=['ldpe','hdpe','densidad','raschel','tomate','jitomate','fresa','aguacate','chile','maiz','cafe','barro','ceramica','peat','perlita','vermiculita','tepojal','tezontle','humus','composta','lombri','galon','pulgada','libra','onza','tina','precio','venta','negra','vivero','planta','sombra','polietileno','coco','sustrato'];return Object.fromEntries(words.map(w=>[w,c(w)]))})()`)));
  console.log('nombres',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>({code:p.code,n:p.n,mat:p.mat,med:p.med,t:[p.code,p.n,p.d,p.cat,p.mat,p.med].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'')}));const f=w=>T.filter(x=>x.t.includes(w)).slice(0,5).map(x=>x.code+':'+x.n+'|'+x.mat+'|'+x.med);return Object.fromEntries(['densidad','raschel','tomate','fresa','barro','peat','composta','galon','pulgada','tina','coco'].map(w=>[w,f(w)]))})()`)));
  console.log('mats',JSON.stringify(await s.ev(`(()=>{const m={};PRODUCTS.forEach(p=>{m[p.mat]=(m[p.mat]||0)+1});return m})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
