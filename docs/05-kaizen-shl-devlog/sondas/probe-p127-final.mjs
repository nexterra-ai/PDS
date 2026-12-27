// P-127 verificacion: URL por env P127_URL (copia o superficie), regresion incluida.
import { launch } from './probe-cdp.mjs';
const W=process.env.P127_URL||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 const qs=[
 // plurales para+infinitivo
 'bolsas para sembrar','bolsas para germinar','cubetas para regar','macetas para plantar','costales para empacar','tierras para sembrar','rafias para amarrar','flejes para amarrar','charolas para sembrar','bolsa para sembrar',
 // orden invertido
 'plastico bolsa','plastico bolsas','agua garrafon','herramientas caja','negra bolsa','sombra malla',
 // numero/tamano
 'bolsa no. 10','bolsa num 10','bolsa numero 10','bolsa tamano 10','bolsa de numero 10','que numero de bolsa','tamano grande','bolsa tamano grande','bolsa 10','bolsa #10',
 // para + destino
 'caja para mudanza','cajas para mudanza','caja para guardar','cubeta para pintura','cubetas para pintura','garrafon para gasolina','garrafones para gasolina','maceta para exterior','maceta para interior','maceta para cactus','macetas para cactus','rafia para tutoreo','hilo para tutoreo','fleje para cajas','bolsa para escombro','bolsa para ropa','bolsas para escombro','bolsa para basura','maceta para suculentas','bolsa para aguacate','bolsa para tomate',
 // incluye/trae tapa
 'bote incluye tapa','bote trae tapa','bote viene con tapa','bote con tapa','cubeta con tapa','cubeta sin tapa','incluye tapa',
 // EN
 'bags for plants','pots for flowers','nursery containers','plant containers','polyethylene film','plastic sheeting','poly film','poly bags','plastic film','grow bags','seed trays','watering cans','black pots',
 // solos reales intactos
 'plastico','herramientas','tamano','interior','tutoreo','ropa','containers','poly','tapa','numero','mudanza','pintura','bolsa','maceta','xyzabc123',
 // regresion P-126 y anteriores
 'cuales bolsas tienen','para que sirve la rafia','bolsas de plastico','necesito 100 bolsas','bolsas por pieza','what bags do you have','10 bolsas','noventa por ciento','por pieza','donde puedo comprar bolsas','hacen envios de bolsas','estoy sembrando','mandame el precio de la rafia','cultivar','buy bags','bolsas al mayoreo','a como la rafia','sembraba','gray','jumbo','water jug','bolsadevivero','hola busco bolsas','planter','jardineria','empaca','sow','water','watering can','grow bag','mallasombra','bolsanegra','9,5','regando','litros','19 litros','500 gramos','barro','white','red','black','greenhouse','clavo','casa','abono','bolsa10x20','medio','semilla','saco','una bolsa','tierra','macetero','calibre 500','de la','en','he','han','ha','dias','cotiza','pedido','orden','envio','flete','to'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
 await s.ev(`location.hash='#/'`);await s.sleep(400);
 console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['bolsas para sembrar','plastico bolsa','bolsa para escombro','bags for plants','caja para mudanza'].map(q=>[q,r(q).slice(0,3)]))})()`)));
 console.log('estado',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
}finally{s.close();}
