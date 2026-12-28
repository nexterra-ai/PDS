// P-138 verificacion: URL por env P138_URL (copia o superficie), regresion incluida.
import { launch } from './probe-cdp.mjs';
const W=process.env.P138_URL||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 const qs=[
 // condiciones B2B ES/EN
 'pedido minimo bolsas','pedido minimo de bolsas','bolsas pedido minimo','pedido','minimo','compra minima bolsas','compra','minima','precio unitario bolsas','bolsas precio unitario','unitario','descuento por volumen bolsas','precio por volumen bolsas','precio por volumen macetas','volumen','bolsas por volumen','precio por volumen','costo de envio bolsas','bolsas costo de envio','costo','envio','envio a domicilio bolsas','domicilio','bolsas a meses sin intereses','meses','intereses','bolsas a meses','pago a credito bolsas','bolsas precio de mayoreo',
 'moq bags','bags moq','moq','minimum order bags','minimum order quantity bags','minimum','unit price bags','bags unit price','unit','bulk pricing bags','bags bulk pricing','wholesale pricing bags','pricing','bulk','wholesale','shipping cost bags','shipping cost pots','shipping cost','shipping','lead time bags','delivery time bags','lead','delivery','do you ship bags','can you deliver bags','ship',
 // disponibilidad marketplace
 'sigue disponible bolsas','aun disponible bolsas','bolsas sigue disponible','sigue','aun','disponible','tienen disponible bolsas','precio xfa bolsas','info xfa bolsas','quiero info bolsas','mandame info de bolsas',
 'is this still available bags','still available bags','still','this','price please bags','info please bags','bags price please','bags info please','please','envio bolsas','bolsas envio',
 // destino cultivo/flores, sinonimos
 'macetas para cafe','macetas para pepino','sustrato para calabaza','fertilizante para sandia','macetas para arandano','macetas para girasoles','macetas para girasol','macetas para margaritas','macetas para geranios','bolsas para cafe','tierra para pepino','cafe','pepino','calabaza','sandia','arandano','girasoles','margaritas','geranios','macetas para aguacate','macetas para suculentas','macetas para orquideas',
 'bote con pedal','bote de pedal','pedal','bote con tapa','bote','jalador de agua','jalador','pistola para manguera','pistola','pistola de riego','manguera','mosquitera','tijeras de poda',
 // regresion P-137 y anteriores
 'por medio de la presente solicito bolsas','de antemano gracias busco bolsas','please quote bags','price for bags','are bags available','macetas para menta','malla para coche','pulverizador','contenedor de basura','costo de bolsas','how much do bags cost','macetas para tomates','malla para azotea','me podrian cotizar bolsas','do you carry bags','macetas para hierbas','hierbas','media sombra','musgo','growbag','bolsas con envio','10 bolsas','noventa por ciento','por pieza','19 litros','500 gramos','clavo','casa','calibre quinientos bolsas','bolsa','maceta','rafia','caja','cubeta','xyzabc123','de la','en'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(90);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
 await s.ev(`location.hash='#/'`);await s.sleep(400);
 console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['moq bags','sigue disponible bolsas','macetas para cafe','bote con pedal','precio unitario bolsas'].map(q=>[q,r(q).slice(0,3)]))})()`)));
 console.log('estado',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
}finally{s.close();}
