// P-124 inspect: equivalentes y token que mata cada consulta.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['grande','chica','gris','beige','herramientas','herramienta','pala','carretilla','bote','caja','garrafon','goteo','planta','plant','plants','plastico','plastica','bolsa plastica','cubeta plastica','maceta plastica','bolsadeplastico','casero','casera','hogar','sistema','que','tiene','cual','lista','puede','podria','saber','venta','mayoreo','proveedor','he','han','ha','hemos','extra','jumbo','xl','como','a como','vale','valen','cotizarme','cotizar','jardin','tools','tool','bin','jug','line','pots','seedling','plantula','atomizador','invernadero','riego','bolsa grande','maceta grande','maceta chica','germinacion','empaque','fertilizante','trapeador','poda','cosecha','trasplante','tarima','acolchado'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
}finally{s.close();}
