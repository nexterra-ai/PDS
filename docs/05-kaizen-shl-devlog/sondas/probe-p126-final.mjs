// P-126 verificacion: URL por env P126_URL (copia o superficie), regresion incluida.
import { launch } from './probe-cdp.mjs';
const W=process.env.P126_URL||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 const qs=[
 // preguntas catalogo/uso
 'cuales bolsas tienen','cuales macetas hay','que tipo de bolsas tienen','que tipos de malla hay','que medida de bolsas tienen','que medidas hay de macetas','que calibre de bolsa hay','que calibres tienen','tipo de bolsa','medida de maceta','calibre de malla','que marcas de bolsas tienen','que productos tienen','que productos venden','para que sirve la rafia','para que sirve la malla sombra','para que son las bolsas','como se usa la rafia','como se siembra en bolsa','como sembrar','como regar','como empacar','como trasplantar','cuando sembrar','que bolsa sirve para vivero','cual bolsa me recomiendas','cual maceta me recomiendan','recomiendame una maceta','que sirve para sembrar','cuantas bolsas tienen','bolsas cerca de mi','que bolsas tienen','que macetas hay','hay bolsas','para que es la rafia','que venden','que mas tienen',
 // plurales de frases cerradas
 'bolsas para plantas','bolsas para planta','bolsas de siembra','macetas para plantas','macetas para flores','cajas de plastico','bolsas de plastico','cubetas de plastico','macetas de plastico','garrafones de agua','costales de rafia','sacos de rafia','tierras de hoja','cajas para herramientas','cubetas para agua','bolsas para arboles','bolsas negras','mallas de sombra','bolsas blancas','bolsa blanca',
 // para + infinitivo
 'bolsa para sembrar','bolsa para germinar','rafia para amarrar','fleje para amarrar','vitafilm para emplayar','cubeta para regar','costal para empacar','maceta para plantar','tierra para sembrar','sustrato para sembrar','charola para sembrar','bolsa para empacar','malla para cubrir','bolsa para cosechar','bolsa para trasplantar',
 // cantidad / por unidad / codigo
 'necesito 100 bolsas','quiero 50 macetas','quiero 10 bolsas','dame 5 cubetas','comprar 100 bolsas','100 piezas de bolsa','bolsas por pieza','precio por pieza de bolsa','bolsas por unidad','bolsas por ciento','bolsas por millar','bolsas por docena','una docena de bolsas','bolsas sueltas','bolsa suelta','bolsas al menudeo','codigo de bolsa','bolsa codigo 1020','10 bolsas','bolsa 10','quiero bolsas de 10','noventa por ciento','90 por ciento','malla sombra 90%',
 // EN
 'seed starting tray','planting bags','nursery pots','plastic pots','black pots','what bags do you have','which pots','bags for seedlings','pots for plants','drip irrigation',
 // solos reales intactos
 'tipo','medida','calibre','productos','codigo','unidad','pieza','usa','como','do','bolsa','maceta','malla sombra','rafia','cubeta','xyzabc123',
 // regresion P-125 y anteriores
 'donde puedo comprar bolsas','hacen envios de bolsas','aceptan tarjeta para las bolsas','estoy sembrando','mandame el precio de la rafia','cubeta para agua','bolsa para plantas','cultivar','plantar','buy bags','bolsas al mayoreo','a como la rafia','sembraba','he sembrado','gray','jumbo','water jug','bolsadevivero','bolsa de plastico','hola busco bolsas','planter','jardineria','empaca','sow','water','donde venden rafia','watering can','grow bag','mallasombra','bolsanegra','9,5','regando','litros','19 litros','500 gramos','barro','white','red','plastic bag','black','greenhouse','clavo','casa','abono','bolsa10x20','medio','semilla','saco','una bolsa','tierra','macetero','calibre 500','por pieza','de la','en','he','han','ha','herramientas','cubo','garrafa','cm','kg','pies','dias','cotiza','tiene','lista','venta','proveedor','sin','pedido','orden','envio','flete','to'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
 await s.ev(`location.hash='#/'`);await s.sleep(400);
 console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['cuales bolsas tienen','para que sirve la rafia','bolsas de plastico','bolsa para sembrar','necesito 100 bolsas','bolsas por pieza','what bags do you have'].map(q=>[q,r(q).slice(0,3)]))})()`)));
 console.log('estado',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
}finally{s.close();}
