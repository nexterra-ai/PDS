// P-117 inspect2: equivalentes separados de compuestos y composicion destinos.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['bolsa negra','bolsa blanca','cubeta blanca','bote negro','maceta negra','malla verde','quiero','de la','grande','chica','negra','blanca','bolsa forestal','1/2 pulgada','1/2','vende','cotizacion','mas','muy','sin','bolsa sin perforar','perforada','perforado'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    const codes=await s.ev(`[...document.querySelectorAll('a[href*="#/producto/"]')].slice(0,6).map(a=>a.getAttribute('href'))`);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)),JSON.stringify(codes));}
  console.log('forestal',JSON.stringify(await s.ev(`PRODUCTS.filter(p=>JSON.stringify(p).toLowerCase().includes('forestal')).map(p=>p.code)`)));
}finally{s.close();}
