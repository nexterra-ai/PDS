// P-129 inspect: variantes plurales/cruces y solos de las familias firmes.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['bote','pedidos','pedido','cotizar','cotiza','bolsa para planta','bolsa para plantas','maceta para planta','maceta para plantas','macetas para negocio','rafia para negocio','bolsas para mi tienda','bolsas para mi casa','maceta para nuestro vivero','bolsas para su negocio','mis rafias','sus macetas','sus rafias','nuestras macetas','nuestro vivero','nuestra malla','mis cajas','macetas sin plato','cajas sin tapa','botes sin tapa','cubetas sin asa','mallas sin ojillos','rafia en oferta','macetas en almacen','rafia en tienda','rafia por whatsapp','macetas por mensaje','cajas por whatsapp','bolsas de papel','macetas de ceramica','cubetas de metal','mallas de alambre','bolsas de tela','cajas de madera','garrafones de vidrio','quedan rafia','aun tienen macetas','todavia tienen bolsas','se acabaron las macetas','ya no tienen rafia','bolsas manana','macetas urgentes','bolsa urgente','necesito macetas hoy','bolsas lo antes posible','maceta gruesa','rafia resistente','bolsa economica','bolsa barata','clear pots','strong pots','pots on sale','heavy duty pots','cheapest pots','reusable pots','best price pots','bags in existencia','tienen bolsas en existencia','hay bolsas en stock','bolsa para hoy','maceta para manana','bolsas para el negocio','bolsas para un negocio'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
}finally{s.close();}
