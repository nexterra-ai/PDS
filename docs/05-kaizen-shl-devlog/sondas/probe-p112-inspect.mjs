// P-112 inspect: destinos reales detras de candidatos color/material/frases.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['bolsa de plastico','bolsa plastica','bolsa plastico','plastico bolsa','caja industrial','cubeta con tapa','bote de basura','bote basura','basura','bote','alambre','grapa','grapas','zigzag','perfil sujetador','resorte','silla','mesa','tabla','banco','cesta','carretilla','pala','azadon','blanco','transparente','verde','azul','amarillo','rojo','red','polietileno','pelicula','rafia','forestal','bolsa forestal','contenedor forestal','vivero','bolsa vivero'];
  for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('nombres',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>({code:p.code,n:p.n,d:p.d,cat:p.cat,t:[p.code,p.n,p.d,p.cat].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'')}));const f=w=>T.filter(x=>x.t.includes(w)).slice(0,6).map(x=>x.code+':'+x.n+' | '+(x.d||'').slice(0,90));return Object.fromEntries(['caja','bote','alambre','grapa','zigzag','perfil','silla','mesa','tabla','azul','amarillo','rojo','red','polietileno','forestal','carretilla','pala','azadon','cubeta','tapa'].map(w=>[w,f(w)]))})()`),null,1));
  await s.ev(`location.hash='#/'`);await s.sleep(400);
  console.log('claudia-antes',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search;const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name);return Object.fromEntries(['white','clear','green','blue','yellow','red','polyethylene','plastic bag','plant pot','basket','stool','chair','wheelbarrow','shovel','hoe','trash can','bolsa de siembra','bolsa para arbol','caja de plastico','pelicula de polietileno','hilo de rafia','resorte zigzag'].map(q=>[q,r(q).slice(0,3)]))})()`)));
}finally{s.close();}
