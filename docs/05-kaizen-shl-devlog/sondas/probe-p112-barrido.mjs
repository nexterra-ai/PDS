// P-112 barrido (25 dic 2026 21:06 CST gate, pending=0, elapsed 7200s):
// angulo nuevo: color/material EN+MX, frases de cultivo, estructura invernadero, almacen/herramienta.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['white','clear','transparent','green','red','blue','yellow','polyethylene','polypropylene','plastic bag','plastic bags','plastic pot','plant pot','storage bin','crate','basket','stool','chair','table','shelf','shelving','ladder','wheelbarrow','cart','shovel','rake','hoe','gloves','mask','apron','boots','trash can','garbage can','bucket with lid','rollo de bolsa','bolsa en rollo','bolsa negra','bolsa transparente','bolsa de cultivo','bolsa de siembra','bolsa forestal','bolsa para arbol','bolsa para planta','bolsa para semillero','maceta de plastico','cubeta de plastico','caja de plastico','tarima de plastico','tarima de madera','malla de plastico','pelicula de polietileno','polietileno','polipropileno','hilo de rafia','rafia para amarre','resorte zigzag','zigzag','perfil','canal','alambre galvanizado','grapas para malla','clips para invernadero','carretilla','azadon','mandil','anaquel','repisa','estante','blanco','blanca','transparente','verde','rojo','azul','amarillo','negro','plastico','mayoreo','cotizacion','envio','factura','bolsa','maceta','cubeta','caja','tarima','malla','pelicula','rafia','cesta','banco','silla','mesa','pala','guantes','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('menciones',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>[p.code,p.n,p.med,p.unidad,p.d,p.cat].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,''));const c=w=>T.filter(t=>t.includes(w)).length;const words=['blanc','transparente','verde','rojo','azul','amarillo','negro','negra','polietileno','polipropileno','plastico','rollo','cultivo','siembra','forestal','arbol','planta','semillero','madera','hilo','amarre','resorte','zigzag','perfil','canal','alambre','grapa','clip','carretilla','azadon','mandil','anaquel','repisa','estante','silla','mesa','banco','pala','guante','cesta','tarima','caja','cubeta','maceta','bolsa','malla','pelicula','rafia','mayoreo','cotiz','envio','factura','tapa','con tapa','reja','huacal','jaba','contenedor','envase'];return Object.fromEntries(words.map(w=>[w,c(w)]))})()`)));
  console.log('nombres',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>({code:p.code,n:p.n,t:[p.code,p.n,p.d,p.cat].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'')}));const f=w=>T.filter(x=>x.t.includes(w)).slice(0,4).map(x=>x.code+':'+x.n);return Object.fromEntries(['blanc','transparente','verde','polietileno','rollo','cultivo','perfil','resorte','clip','grapa','cesta','reja','huacal','jaba','envase','contenedor'].map(w=>[w,f(w)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
