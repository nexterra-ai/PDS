// P-132 verificacion: URL por env P132_URL (copia o superficie), regresion incluida.
import { launch } from './probe-cdp.mjs';
const W=process.env.P132_URL||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 const qs=[
 // precio salen / vendes / porfa
 'a cuanto salen las bolsas','cuanto salen las bolsas','en cuanto salen las macetas','cuanto salen','salen','me vendes bolsas','me vendes rafia','me pasas precio de bolsas','precio bolsas porfa','info bolsas xfa','bolsas porfa','macetas xfa','precio bolsas','info bolsas','porfa','a cuanto estan las bolsas','bolsas $$',
 // quien / fabrica / proveedor
 'quien vende bolsas','quien tiene bolsas','alguien tiene bolsas','alguien vende rafia','busco quien venda bolsas','quien','alguien','proveedor bolsas','proveedor de bolsas','distribuidora de macetas','distribuidor de bolsas','fabrica de bolsas','bolsas de fabrica','bolsas directo de fabrica','fabrica','proveedor','bolsas mayoristas','macetas mayoristas','mayorista de bolsas','mayorista',
 // contra entrega / inmediata / hoy / anticipo / bodega
 'bolsas contra entrega','macetas contra entrega','bolsas pago contra entrega','pago al entregar bolsas','contra entrega','bolsas entrega inmediata','entrega inmediata bolsas','bolsas con entrega inmediata','bolsas para entrega inmediata','entrega inmediata','bolsas hoy mismo','macetas hoy mismo','bolsas disponibles hoy','bolsas sin anticipo','bolsas en bodega','bodega','anticipo','bolsas en sucursal','bolsas en tienda',
 // paquete / bulto / ciento / caja de producto
 'un paquete de bolsas','paquete de bolsas','paquete de macetas','bolsas por paquete','un bulto de bolsas','bulto de bolsas','bolsas por bulto','un ciento de bolsas','ciento de bolsas','bolsas por caja','una caja de bolsas','caja de macetas','paquete','bulto','docena','una docena de macetas','un millar de bolsas','caja de carton','caja de herramientas','caja de plastico',
 // granel / individuales / venta por kilo
 'bolsas a granel','macetas a granel','bolsas individuales','venta por kilo bolsas','granel','bolsas por kilo','rafia por kilo','rollo de rafia',
 // color sin ficha otros productos + azul/gris singular
 'cubeta negra','cubetas negras','cubeta blanca','cubeta amarilla','caja negra','caja blanca','caja verde','caja transparente','bote negro','bote blanco','garrafon azul','garrafones azules','rafia negra','rafia blanca','rafia verde','malla negra','malla verde','charola negra','costal blanco','bolsa azul','bolsa gris','maceta azul','maceta gris','bolsa negra','maceta negra','bolsas blancas',
 // antepuesto
 'blancas bolsas','plasticas bolsas','ecologicas bolsas','verdes macetas','negras bolsas','bolsas plasticas',
 // encliticos / o no / si tienen
 'denme bolsas','mandenme bolsas','pasenme bolsas','traiganme bolsas','vendanme bolsas','denme','hay bolsas o no','bolsas si tienen','se venden bolsas',
 // plantacion / cultivo / pegados EN / white / supplier
 'bolsas de plantacion','maceta de cultivo','bolsas de cultivo','charola de cultivo','plantacion','cultivo','growbag','growbags','shadecloth','seedtray','seedtrays','grow bag','seed tray','shade cloth','white pots','white bags','white','black pots','green pots','wholesale supplier bags','bag manufacturer','supplier','manufacturer',
 // calibre orden
 'calibre quinientos bolsas','bolsas calibre quinientos','calibre quinientos','quinientos bolsas',
 // regresion P-130 y anteriores
 'bolsas con envio','bolsas en cuernavaca','apartame bolsas','caja plastica','malla metalica','bolsa de bibero','bolsas que tengan fuelle','bolsas para mi negocio','mis bolsas','bolsa sin fuelle','caja de carton','bags in stock','maceta para la planta','bolsas x pieza','precio x pieza','info de bolsas','10 bolsas','noventa por ciento','por pieza','bolsanegra','9,5','19 litros','500 gramos','black','greenhouse','clavo','casa','abono','tierra','calibre 500','bolsa','maceta','rafia','bote','caja','malla','cubeta','xyzabc123','de la','en'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(90);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
 await s.ev(`location.hash='#/'`);await s.sleep(400);
 console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['a cuanto salen las bolsas','fabrica de bolsas','bolsas contra entrega','cubeta negra','growbag','bolsas mayoristas'].map(q=>[q,r(q).slice(0,3)]))})()`)));
 console.log('estado',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
}finally{s.close();}
