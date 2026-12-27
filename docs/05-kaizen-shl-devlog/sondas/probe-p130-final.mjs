// P-130 verificacion: URL por env P130_URL (copia o superficie), regresion incluida.
import { launch } from './probe-cdp.mjs';
const W=process.env.P130_URL||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 const qs=[
 // con envio / recoger / a meses
 'bolsas con envio','macetas con envio','rafia con envio','bolsas con envio gratis','macetas con envio gratis','bolsas envio','bolsas para recoger','macetas para recoger','pasar por bolsas','pasar por macetas','recoger bolsas','bolsas a meses','macetas a meses','envio','envios','envio gratis','recoger','recoger en tienda','meses sin intereses','bolsas a domicilio','bolsas con factura','bolsas cerca de mi','bolsas por mayoreo',
 // en ciudad
 'bolsas en cuernavaca','macetas en cuernavaca','rafia en jiutepec','bolsas en morelos','bolsas en mexico','bolsas en la ciudad','cuernavaca','jiutepec','morelos','donde estan','ubicacion','precio de mayoreo','mayoreo','precio',
 // enclitico apartado
 'apartame bolsas','apartame macetas','apartanos bolsas','reservame bolsas','encargame bolsas','apartame','apartar bolsas','reservar macetas',
 // material adjetivo / ecologica
 'caja plastica','cajas plasticas','bote plastico','caja de plastico','malla metalica','mallas metalicas','bolsa ecologica','bolsas ecologicas','maceta ecologica','bolsas organicas','bolsa organica','bolsa natural','plastica','metalica','ecologica','organica','bolsa plastica','maceta plastica','malla plastica',
 // tipo/estilo/que tengan/que sean/uso rudo
 'macetas tipo','cajas tipo','bolsas estilo','macetas estilo','bolsa tipo','tipo','estilo','bolsas que tengan fuelle','bolsas que tenga fuelle','macetas que tengan plato','bolsa con fuelle','maceta con plato','bolsas que sean negras','bolsas que sea negra','macetas que sean grandes','bolsas de uso rudo','macetas de uso rudo','bolsas uso rudo','uso rudo',
 // typos
 'bolsa de bibero','bolsas de bibero','bolsas bibero','bibero','malla sonbra','sonbra','malla sombra','macetta','macettas','bolsaz','rafya','cubetta','cubettas',
 // color sin ficha
 'bolsa blanca','bolsas blancas','bolsa verde','bolsas verdes','maceta blanca','macetas blancas','bolsas rojas','bolsa roja','bolsas azules','bolsa azul','bolsas amarillas','bolsas grises','bolsas cafes','bolsas rosas','bolsas moradas','bolsas naranjas','bolsa negra','bolsas negras','macetas negras','blanca','blancas','verde','verdes','roja','azul',
 // sinonimos/EN ya resolvian + ceros honestos
 'tiesto','macetero','balde','cubo','arpilla','lona','toldo','grow bags','plant pots','flower pots','seed trays','plastic bags','nursery bags','wholesale bags','bulk bags','delivery','shipping','wholesale','bulk','aceptan tarjeta','pago con tarjeta','factura',
 // regresion P-129 y anteriores
 'bolsas para mi negocio','maceta para mi planta','mis bolsas','sus bolsas','bolsa sin fuelle','maceta sin plato','bolsas en oferta','bolsas por whatsapp','caja de carton','maceta de barro','quedan bolsas','bolsas urgentes','bolsa resistente','bags in stock','heavy duty bags','maceta para la planta','manejan bolsas','esas bolsas','todas las bolsas','caja con tapa','bags for my plants','bolsas x pieza','precio x pieza','info de bolsas','bolsas para sembrar','plastico bolsa','10 bolsas','noventa por ciento','por pieza','bolsanegra','9,5','19 litros','500 gramos','black','greenhouse','clavo','casa','abono','tierra','calibre 500','bolsa','maceta','rafia','bote','caja','malla','cubeta','xyzabc123','de la','en'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
 await s.ev(`location.hash='#/'`);await s.sleep(400);
 console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['bolsas con envio','bolsas en cuernavaca','bolsa de bibero','bolsas blancas','caja plastica'].map(q=>[q,r(q).slice(0,3)]))})()`)));
 console.log('estado',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
}finally{s.close();}
