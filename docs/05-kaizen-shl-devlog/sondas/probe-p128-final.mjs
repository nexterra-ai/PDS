// P-128 verificacion: URL por env P128_URL (copia o superficie), regresion incluida.
import { launch } from './probe-cdp.mjs';
const W=process.env.P128_URL||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 const qs=[
 // articulo tras para + cruces plural
 'maceta para la planta','macetas para las plantas','cubeta para el agua','caja para las herramientas','rafia para el tutoreo','bolsa para una planta','maceta para unas flores','garrafon para el agua','bolsa para el vivero','malla para la sombra','bolsa para la basura','maceta para plantas','rafias para tutoreo','para la','para el',
 // de + destino / de plastico estrecho / organizadora / jardin
 'cubeta de pintura','cubetas de pintura','caja de mudanza','cajas de mudanza','garrafon de gasolina','maceta de exterior','maceta de interior','maceta de cactus','bolsa de escombro','bolsa de ropa','caja de guardar','rafia de tutoreo','bidon de agua','bidones de agua','cesta de ropa','canasta de ropa','manguera para jardin','mangueras para jardin','caja organizadora','cajas organizadoras','caja organizadora grande','caja grande','tambo de plastico','bote de plastico','cesta de plastico','canasta de plastico','garrafon de plastico','charola de plastico','costal de plastico','banco de plastico','bolsa de polietileno',
 // verbos comerciales MX / busca
 'manejan bolsas','maneja rafia','manejamos macetas','manejando bolsas','distribuyen bolsas','surten macetas','surte bolsas','ofrecen bolsas','ofreciendo bolsas','comercializan rafia','trabajan bolsas','trabaja bolsas','busca macetas','buscan bolsas','venden de esas bolsas','tienen de esas bolsas','distribuidor de bolsas','manejan','trabaja','surte',
 // cortesia / vocativo
 'oiga tienen bolsas','perdone busca macetas','buen dia busco bolsas','buena tarde tienen rafia','que tal tienen bolsas','que tal busco bolsas','como estan tienen rafia','como esta tienen rafia','muchas gracias tienen rafia','gracias por las bolsas','porfa una cubeta','xfa bolsas','disculpe tienen rafia','buenas noches tienen rafia','oiga','gracias','buen dia','que tal','como estan',
 // demostrativos / cuantificadores / tipo
 'esas bolsas','esta bolsa','estas macetas','esa rafia','alguna bolsa','algunas macetas','algun tipo de malla','otra bolsa','otras macetas','muchas bolsas','varias macetas','todas las bolsas','cada bolsa','unos garrafones','unas bolsas','esta sembrando','bolsa tipo vivero','malla tipo sombra','bolsas de todo tipo','todo tipo de bolsas','que tipo de bolsa','tipo','varias','estas','todas','cada','todo','muchas','algunas',
 // con + atributo sin ficha / reales intactos
 'caja con tapa','cajas con tapa','cubeta con asa','cubetas con asa','bolsa con asas','bolsas con asa','malla con ojillos','mallas con ojillos','maceta con drenaje','macetas con drenaje','maceta con plato','bote con ruedas','charola con cavidades','bolsa con fuelle','bolsa con perforaciones','cubeta con tapa','tapa','drenaje',
 // EN articulo/posesivo/destino + x=por + info
 'bags for the plants','bags for my plants','pots for my flowers','pots for the garden','bags for the nursery','pots for garden','bags for nursery','bags for garden','pots for nursery','for the','for my','bolsas x pieza','precio x pieza','bolsas x mayoreo','rafia x kilo','bolsa 10 x 20','info de bolsas','mas info de rafia','info bolsas','info',
 // solos reales / ya resolvian
 'casa sombra','manguera de riego','tijera de podar','planta','herramientas','agua','tutoreo','interior','ropa','jardin','plastico','bolsa','maceta','rafia','xyzabc123','de la','en',
 // regresion P-127 y anteriores
 'bolsas para sembrar','plastico bolsa','agua garrafon','bolsa no. 10','bolsa tamano 10','caja para mudanza','cubeta para pintura','bote incluye tapa','bags for plants','poly film','cuales bolsas tienen','para que sirve la rafia','bolsas de plastico','necesito 100 bolsas','bolsas por pieza','what bags do you have','10 bolsas','noventa por ciento','por pieza','donde puedo comprar bolsas','estoy sembrando','cultivar','buy bags','a como la rafia','gray','jumbo','water jug','bolsadevivero','hola busco bolsas','planter','empaca','sow','water','bolsanegra','9,5','litros','19 litros','500 gramos','barro','white','red','black','greenhouse','clavo','casa','abono','bolsa10x20','medio','semilla','saco','una bolsa','tierra','calibre 500','he','han','ha','dias','cotiza','pedido','orden','envio','flete','to'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
 await s.ev(`location.hash='#/'`);await s.sleep(400);
 console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['maceta para la planta','manejan bolsas','esas bolsas','caja con tapa','bags for my plants'].map(q=>[q,r(q).slice(0,3)]))})()`)));
 console.log('estado',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
}finally{s.close();}
