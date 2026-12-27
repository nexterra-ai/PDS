// P-115 barrido (26 dic 2026 03:06 CST gate, pending=0, elapsed 7200s):
// angulo nuevo: genero colores/adjetivos, frases de/para, porciento pegado,
// fracciones ES en palabra, abreviaturas solas, unidades sin numero,
// cristal/natural, asa, comprar/venta, ubicacion, SKU parcial.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['bolsa negra','bolsa negro','negra','blanca','bolsa blanca','roja','amarilla','bolsa transparente','cristal','bolsa cristal','natural','bolsa natural','gruesa','delgada','bolsa gruesa','bolsa de vivero','malla de sombra','charola de germinacion','bolsa de basura','bolsa para basura','bolsa para vivero','malla para sombra','charola para germinacion','para vivero','para invernadero','noventa porciento','90 porciento','90porciento','porciento','tres cuartos de pulgada','tres cuartos','un cuarto de pulgada','cuarto de pulgada','media pulgada','grs','lts','mts','cms','kgs','litros','kilos','gramos','centimetros','metros','milimetros','pulgadas','bolsa con asa','bolsa de asa','asa','comprar','venta','venden','bolsa en venta','cuernavaca','jiutepec','morelos','bolviv','bol viv','seed tray','germination tray','grow bags','shade cloths','plant bags','bolsa negra para basura','negro','blanco','rojo','amarillo','transparente','bolsa','vivero','sombra','germinacion','basura','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('menciones',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>[p.code,p.n,p.med,p.unidad,p.d,p.cat,p.mat,p.color].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,''));const c=w=>T.filter(t=>t.includes(w)).length;const words=['negra','negro','blanca','blanco','roja','rojo','amarilla','amarillo','cristal','natural','gruesa','delgada','asa','comprar','venta','cuernavaca','jiutepec','morelos','porciento','cuarto','litro','kilo','gramo','centimetro','metro','milimetro','pulgada','transparente','verde','azul'];return Object.fromEntries(words.map(w=>[w,c(w)]))})()`)));
  console.log('nombres',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>({code:p.code,n:p.n,color:p.color,med:p.med,t:[p.code,p.n,p.d,p.cat,p.mat,p.med,p.color].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'')}));const f=w=>T.filter(x=>x.t.includes(w)).slice(0,5).map(x=>x.code+':'+x.n+'|'+x.color+'|'+x.med);return Object.fromEntries(['negra','negro','blanco','cristal','natural','asa','venta','transparente','litro','kilo'].map(w=>[w,f(w)]))})()`)));
  console.log('colores',JSON.stringify(await s.ev(`(()=>{const m={};PRODUCTS.forEach(p=>{m[p.color]=(m[p.color]||0)+1});return m})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
