// P-117 inspect: destino real vs cero honesto de los candidatos del barrido.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['cuanto','cuesta','cuestan','precio','precios','venden','vende','mas','muy grande','muy chica','bolsablanca','bolsatransparente','mallaverde','cubetablanca','botenegro','macetanegra','maceta cuadrada','podado','cosechado','empacado','embalado','estibado','trapeado','abonado','germinado','tierra abonada','tierra negra','tierra de hoja','sustrato','arbol','arboles','bolsa arboles','forestal','1/4','1/4 pulgada','media pulgada','regadera','riego','germinacion','trasplante','fertilizante','poda','cosecha','empaque','tarima','trapeador','cuesta la cubeta','cuanto vale una cubeta','vale','cotizar','cotizacion','comprar','compra'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('catalogo',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>({code:p.code,t:[p.code,p.n,p.med,p.unidad,p.d,p.cat,p.mat,p.color].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'')}));const wb=w=>T.filter(x=>new RegExp('(^|[^a-z0-9])'+w+'([^a-z0-9]|$)').test(x.t)).map(x=>x.code);return {asa:wb('asa'),pp:wb('pp'),plantula:wb('plantula'),arbol:wb('arbol').slice(0,5),arboles:wb('arboles'),fracciones:T.filter(x=>x.t.includes('1/4')||x.t.includes('3/4')).map(x=>x.code),cuadrada:T.filter(x=>x.t.includes('cuadrada')).map(x=>x.code)}})()`)));
}finally{s.close();}
