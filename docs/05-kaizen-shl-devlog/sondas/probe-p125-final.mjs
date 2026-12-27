// P-125 verificacion: URL por env P125_URL (copia o superficie), regresion incluida.
import { launch } from './probe-cdp.mjs';
const W=process.env.P125_URL||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 const qs=[
 // compra / pedido
 'donde puedo comprar bolsas','donde consigo rafia','como compro bolsas','como pido rafia','quiero pedir bolsas','quiero hacer un pedido de bolsas','pedido de bolsas','hacer pedido de rafia','quiero ordenar bolsas','orden de bolsas','adquirir rafia','encargar bolsas','apartar bolsas','reservar rafia','presupuesto de bolsas','presupuestar rafia','pedido','pido','orden','como',
 // entrega / envio / ubicacion / horario
 'hacen envios de bolsas','envian bolsas','envian rafia a domicilio','bolsas a domicilio','entregan bolsas','hacen entregas de rafia','reparten bolsas','envio de bolsas','flete de bolsas','sucursal de bolsas','envio','envios','flete','donde estan ubicados','ubicacion de la tienda','horario de la tienda','a que hora abren','telefono de la tienda',
 // pago / factura
 'aceptan tarjeta','aceptan tarjeta para las bolsas','pago con tarjeta bolsas','pagar bolsas','facturan la rafia','hacen factura de bolsas','bolsas con factura','pago en efectivo bolsas','transferencia para bolsas','credito para bolsas',
 // perifrasis
 'estoy sembrando','estoy regando','habia sembrado','habia regado','habre sembrado','habria sembrado','haber sembrado','tengo que regar','acabo de sembrar','acaba de regar','debo sembrar','puedo sembrar','estuve sembrando','sigo regando','vengo sembrando','ando sembrando','hay que sembrar','se puede regar',
 // encliticos
 'mandame el precio de la rafia','enviame cotizacion de bolsas','dime el precio de las bolsas','muestrame bolsas','ensename macetas','vendeme rafia','cotizame bolsas','mandame bolsas','traeme rafia','pasame cotizacion de rafia',
 // frases para + verbos uso
 'cubeta para agua','garrafon para agua','bolsa para plantas','bolsa para planta','maceta para flores','cubeta para mezcla','caja para herramientas','caja de herramientas','malla para jardin','cultivar','plantar','cultivo','planta','plantacion','amarrar','cubrir','fumigar',
 // EN compra
 'buy bags','order bags','how to order','shipping bags','delivery bags','wholesale bags','bulk bags','bags in bulk','price list','catalogue','brochure','catalogo','to',
 // regresion P-124 y anteriores
 'sembraba','regaba','empacas','sembraremos','sembrarian','he sembrado','han regado','a como la rafia','a como','que precio tiene la malla sombra','cual es el precio de las bolsas','me puede cotizar bolsas','lista de precios de bolsas','venta de bolsas','bolsas al mayoreo','mayoreo','proveedor de bolsas','gray','jumbo','xl','extra large','mini','water jug','trash bin','storage box','grow pots','garden tools','bolsadevivero','malladesombra','bolsa de plastico','maceta de plastico','invernadero casero','sembraria','hola busco bolsas','bolsas disponibles','planter','jardineria','grandisima','empaca','sow','water','donde venden rafia','ocupo bolsas','watering can','grow bag','busco una cubeta','mallasombra','bolsanegra','9,5','regando','litros','19 litros','500 gramos','barro','white','red','plastic bag','black','greenhouse','clavo','casa','abono','bolsa10x20','medio','semilla','saco','una bolsa','tierra','macetero','malla sombra 90%','calibre 500','xyzabc123','bolsa','malla sombra','por pieza','bolsa blanca','de la','en','he','han','ha','herramientas','cubo','garrafa','cm','kg','pies','dias','cotiza','tiene','lista','venta','proveedor','sin'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
 await s.ev(`location.hash='#/'`);await s.sleep(400);
 console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['donde puedo comprar bolsas','hacen envios de bolsas','estoy sembrando','mandame el precio de la rafia','cubeta para agua','buy bags','cultivar'].map(q=>[q,r(q).slice(0,3)]))})()`)));
 console.log('estado',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
}finally{s.close();}
