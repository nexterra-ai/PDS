// P-127 inspect: solos reales vs frase, variantes plurales/destino.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['interior','exterior','tutoreo','suculentas','tapa','pelicula','plastico','numero','tamano','mudanza','pintura','gasolina','escombro','ropa','cactus','aguacate','tomate','cafe','guardar','amarrar','poly','sheeting','containers','flowers','plants',
  'maceta de interior','maceta interior','bolsa interior','rafia tutoreo','hilo para tutoreo','maceta suculentas','bote incluye tapa','bote trae tapa','cubeta tapa','pelicula invernadero','pelicula de invernadero','bolsas de polietileno','bolsa de polietileno','greenhouse plastic','plastic film','poly bags','bolsas para trasplantar','flejes para amarrar','cajas para mudanza','cubetas para pintura','garrafones para gasolina','macetas para exterior','macetas para cactus','macetas para interior','bolsas para escombro','bolsas para ropa','cajas para guardar','bolsa 10','bolsa no 10','numero 10','tamano grande','bolsa tamano grande','maceta tamano grande','bolsa numero','que numero de bolsa','bolsa de numero 10'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
}finally{s.close();}
