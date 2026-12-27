// P-115 inspect: destinos unidad sola, germination/cloth, basura negra.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['gr','lt','mt','liters','grams','meters','liter','gram','meter','germination','cloth','cloths','seed trays','trash bags','garbage bags','plastic bags','plant pots','watering cans','shade nets','bolsa basura negra','basura negra','500 gramos','19 litros','100 metros','bolsa litros','maceta litros','cubeta litros','bolsa gramos'];
  for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('unidades',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>({code:p.code,n:p.n,med:p.med,unidad:p.unidad,t:(p.code+' '+p.n+' '+p.med+' '+p.unidad+' '+(p.d||'')).toLowerCase()}));const f=re=>T.filter(x=>re.test(x.t));const g=re=>{const a=f(re);return {n:a.length,ej:a.slice(0,6).map(x=>x.code+'|'+x.med+'|'+x.unidad)}};return {litros:g(/\\d[\\s-]*(l|lt|lts)(?![a-z])/),gramos:g(/\\d[\\s-]*(g|gr|grs)(?![a-z])/),metros:g(/\\d[\\s-]*(m|mt|mts)(?![a-z])/)}})()`)));
  console.log('basura',JSON.stringify(await s.ev(`PRODUCTS.filter(p=>/basura/i.test(p.n+' '+p.d)).map(p=>p.code+':'+p.n+'|'+p.color+'|'+p.med)`)));
  console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search;if(!f)return 'sin';const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name);return Object.fromEntries(['litros','gramos','metros','germination tray','shade cloths','19 litros'].map(q=>[q,r(q).slice(0,3)]))})()`)));
}finally{s.close();}
