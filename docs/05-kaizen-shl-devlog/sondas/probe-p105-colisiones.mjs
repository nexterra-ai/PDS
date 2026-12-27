// P-105 colisiones de raiz: pares a/o/e con significado distinto.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['clavo','clave','bota','bote','plato','plata','pala','palo','gotero','gotera','manga','mango','punto','punta','manta','manto','costa','costo','pasto','pasta','peso','pesa','paso','pasa','casa','caso','puerta','puerto','cargo','carga','cuenta','cuento','tinta','tinto','lista','listo','suelo','suela','cuerda','cuerdo','bolsa','bolso','cesta','cesto','negra','negro','verde','verdes','tubo','tuba','caja','cajo','rollo','rolla','filtro','filtra','pico','pica','mesa','silla','vaso','tela','hilo','grasa','calle'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(130);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('menciones',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>[p.code,p.n,p.med,p.unidad,p.d,p.cat].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,''));const has=(t,w)=>new RegExp('(^|[^a-z])'+w+'s?([^a-z]|$)').test(t);const c=w=>T.filter(t=>has(t,w)).length;const words=['clavo','clave','bota','bote','plato','plata','pala','palo','gotero','gotera','manga','mango','punto','punta','manta','manto','costa','costo','pasto','pasta','peso','pesa','paso','pasa','casa','caso','puerta','puerto','cargo','carga','cuenta','cuento','tinta','tinto','suelo','suela','bolsa','bolso','cesta','cesto','tubo','caja','rollo','filtro','pico','mesa','silla','vaso','tela','hilo','grasa','calle'];return Object.fromEntries(words.map(w=>[w,c(w)]))})()`)));
  console.log('nombres',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>({code:p.code,n:p.n,t:[p.code,p.n,p.d].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'')}));const has=(t,w)=>new RegExp('(^|[^a-z])'+w+'s?([^a-z]|$)').test(t);const f=w=>T.filter(x=>has(x.t,w)).slice(0,4).map(x=>x.code+':'+x.n);return Object.fromEntries(['clavo','bota','bote','plato','pala','palo','gotero','manga','mango','punta','manta','pasto','peso','casa','puerta','carga','tinta','suela','bolsa'].map(w=>[w,f(w)]))})()`)));
}finally{s.close();}
