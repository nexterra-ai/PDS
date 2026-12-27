// P-129 verificacion: URL por env P129_URL (copia o superficie), regresion incluida.
import { launch } from './probe-cdp.mjs';
const W=process.env.P129_URL||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 const qs=[
 // posesivo tras para / para negocio-venta-hoy
 'bolsa para mi vivero','maceta para mi planta','macetas para mi casa','bolsa para mi planta','bolsas para mi negocio','bolsas para mi tienda','bolsas para mi casa','bolsas para su negocio','bolsas para nuestro vivero','maceta para nuestro vivero','bolsas para negocio','macetas para negocio','rafia para negocio','bolsas para revender','bolsas para venta','bolsas para la venta','bolsas para tienda','bolsas para clientes','bolsas para hoy','bolsas para manana','bolsa para hoy','maceta para manana','bolsas para el negocio','bolsas para un negocio','para mi','mi vivero','mi negocio','maceta para planta','bolsa para planta',
 // posesivos
 'mis bolsas','mis macetas','mis rafias','mis cajas','sus bolsas','sus macetas','sus rafias','nuestras bolsas','nuestras macetas','nuestra rafia','nuestra malla','nuestro vivero','tu rafia','su malla','mis','sus','nuestras',
 // sin + atributo
 'bolsa sin fuelle','bolsas sin fuelle','maceta sin plato','macetas sin plato','caja sin tapa','cajas sin tapa','bote sin tapa','botes sin tapa','cubeta sin asa','cubetas sin asa','bolsa sin asas','malla sin ojillos','mallas sin ojillos','maceta sin drenaje','bolsa sin perforaciones','sin fuelle','sin tapa','sin','bolsa con fuelle','maceta con plato',
 // en oferta/almacen/tienda + existencia intacta + rollo estrecho
 'bolsas en oferta','macetas en oferta','rafia en oferta','bolsas en almacen','macetas en almacen','bolsas en tienda','rafia en tienda','en oferta','en almacen','en tienda','bolsas en existencia','bolsas en stock','bolsa en rollo','rafia en rollo','malla en rollo','bolsas en paquete','bolsas en linea','en linea',
 // por canal
 'bolsas por whatsapp','rafia por whatsapp','cajas por whatsapp','bolsas por mensaje','macetas por mensaje','pedidos por whatsapp','cotizar por whatsapp','por whatsapp','por mensaje','bolsas por telefono','pedidos','cotiza','cotizar',
 // de + material
 'caja de carton','cajas de carton','bolsa de papel','bolsas de papel','maceta de barro','macetas de barro','maceta de ceramica','macetas de ceramica','cubeta de metal','cubetas de metal','garrafon de vidrio','garrafones de vidrio','malla de alambre','mallas de alambre','rafia de plastico','cuerda de rafia','hilo de rafia','bolsa de tela','bolsas de tela','caja de madera','cajas de madera','carton','papel','metal','vidrio','alambre','tela','ceramica','madera','barro',
 // existencia quedan/aun/todavia/acabaron
 'quedan bolsas','quedan rafia','les quedan macetas','aun tienen bolsas','aun tienen macetas','todavia tienen rafia','todavia tienen bolsas','ya no tienen bolsas','ya no tienen rafia','se acabaron las bolsas','se acabaron las macetas','tienen en existencia','hay en stock','quedan','aun','todavia',
 // urgencia
 'necesito bolsas hoy','necesito macetas hoy','bolsas urgentes','macetas urgentes','bolsa urgente','bolsas manana','bolsas lo antes posible','entrega hoy','urge bolsas','es urgente','urgente','urge','hoy','manana','lo antes posible',
 // adjetivos
 'bolsa resistente','bolsas resistentes','rafia resistente','bolsa gruesa','bolsas gruesas','maceta gruesa','bolsa delgada','bolsa reforzada','bolsa transparente','bolsas transparentes','bolsa reutilizable','bolsa desechable','bolsa compostable','bolsas baratas','bolsa barata','bolsas economicas','bolsa economica','bolsa biodegradable','bolsa reciclada','maceta resistente','resistente','gruesa','transparente','biodegradable','reutilizable','desechable','reciclada','baratas','economicas',
 // EN
 'bags in stock','pots in stock','bags in existencia','in stock','bags for sale','pots for sale','for sale','bags on sale','pots on sale','on sale','heavy duty bags','heavy duty pots','clear bags','clear pots','strong bags','strong pots','thick bags','cheapest bags','cheapest pots','reusable bags','reusable pots','disposable bags','best price bags','best price pots','biodegradable bags','wholesale price','heavy duty','clear','strong','thick','cheapest','reusable','disposable',
 // regresion P-128 y anteriores
 'maceta para la planta','cubeta para el agua','manejan bolsas','esas bolsas','todas las bolsas','caja con tapa','bags for my plants','bolsas x pieza','precio x pieza','info de bolsas','bolsas para sembrar','plastico bolsa','caja para mudanza','bote incluye tapa','bags for plants','poly film','cuales bolsas tienen','bolsas de plastico','necesito 100 bolsas','bolsas por pieza','what bags do you have','10 bolsas','noventa por ciento','por pieza','donde puedo comprar bolsas','estoy sembrando','buy bags','a como la rafia','gray','jumbo','water jug','bolsadevivero','hola busco bolsas','planter','bolsanegra','9,5','litros','19 litros','500 gramos','white','black','greenhouse','clavo','casa','abono','bolsa10x20','semilla','saco','una bolsa','tierra','calibre 500','bolsa','maceta','rafia','bote','xyzabc123','de la','en'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
 await s.ev(`location.hash='#/'`);await s.sleep(400);
 console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['bolsas para mi negocio','mis bolsas','bolsa sin fuelle','caja de carton','bags in stock'].map(q=>[q,r(q).slice(0,3)]))})()`)));
 console.log('estado',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
}finally{s.close();}
