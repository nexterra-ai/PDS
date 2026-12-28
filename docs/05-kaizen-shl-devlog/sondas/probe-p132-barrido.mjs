// P-132 barrido (27 dic 2026 09:06 CST gate, pending=0, elapsed 7200s):
// angulo nuevo: precio salen/estan, quien/alguien vende, fabrica/
// distribuidor/mayorista, contra entrega/entrega inmediata/hoy mismo,
// paquete/bulto/ciento/millar/docena de producto, por kilo/metro/
// granel, color sin ficha en otros productos, adjetivo antepuesto,
// calibre/medida/litros en palabra, growbag pegado, $$/xfa whatsapp,
// denme/mandenme/pasenme, bolsas de cultivo, rollo de producto.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=[
  'a cuanto salen las bolsas','cuanto salen las bolsas','en cuanto salen las macetas','a cuanto estan las bolsas','cuanto estan las bolsas','me vendes bolsas','me pasas precio de bolsas','precio bolsas porfa','info bolsas xfa','bolsas $$','cuanto $$ bolsas','bolsas $$$',
  'quien vende bolsas','quien tiene bolsas','alguien tiene bolsas','alguien vende rafia','busco quien venda bolsas','donde compro bolsas','proveedor bolsas','distribuidor de bolsas','distribuidora de macetas','fabrica de bolsas','fabricante de bolsas','bolsas de fabrica','bolsas directo de fabrica','mayorista de bolsas','bolsas mayoristas','distribuidor','fabrica','mayorista',
  'bolsas contra entrega','bolsas pago contra entrega','pago al entregar bolsas','bolsas entrega inmediata','entrega inmediata bolsas','bolsas con entrega inmediata','bolsas para entrega inmediata','bolsas hoy mismo','bolsas disponibles hoy','bolsas sin anticipo','bolsas en sucursal','bolsas en bodega','bolsas en tienda','contra entrega','entrega inmediata','sucursal','bodega',
  'un paquete de bolsas','paquete de bolsas','bolsas por paquete','un bulto de bolsas','bulto de bolsas','bolsas por bulto','un ciento de bolsas','ciento de bolsas','un millar de bolsas','una docena de macetas','docena de bolsas','bolsas por caja','una caja de bolsas','paquete','bulto','docena',
  'bolsas por kilo','rafia por kilo','malla por metro','rafia por metro','bolsas a granel','venta por kilo bolsas','bolsas individuales','rollo de malla sombra','rollo de rafia','rollo de vitafilm','granel','kilo','metro',
  'cubeta negra','cubeta blanca','cubeta amarilla','caja negra','caja blanca','caja verde','bote negro','bote blanco','garrafon azul','rafia negra','rafia blanca','rafia verde','malla negra','malla verde','malla sombra negra','charola negra','costal blanco',
  'negras bolsas','blancas bolsas','plasticas bolsas','ecologicas bolsas','bolsitas negras','bolsitas de vivero','macetitas negras','bolsas chiquitas negras','bolsas grandes negras','macetas de plastico negras','bolsas negras de polietileno','bolsas de polietileno negras','bolsas ldpe','bolsas hdpe negras',
  'bolsas calibre quinientos','calibre quinientos bolsas','bolsas de calibre 500','bolsas cal 500','bolsas de diez por veinte','bolsa diez por veinte','bolsas de diez por veinte centimetros','maceta de quince litros','cubeta de diecinueve litros','bolsas de un kilo','rafia de un kilo','malla sombra al 90','malla al noventa','bolsas p/vivero','bolsas vivero 10/20',
  'denme bolsas','mandenme bolsas','pasenme bolsas','traiganme bolsas','vendanme bolsas','se venden bolsas','hay bolsas o no','bolsas si tienen','quiero unas bolsas','bolsas de esas negras','bolsas de cultivo','bolsas de plantacion','maceta de cultivo','growbag','growbags','shadecloth','seedtray','black grow bags','black plastic pots','white pots','green shade cloth','shade cloth 90','wholesale supplier bags','bag manufacturer',
  'bolsa','maceta','rafia','bolsas con envio','bolsas blancas','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['a cuanto salen las bolsas','fabrica de bolsas','bolsas contra entrega','cubeta negra','growbag'].map(q=>[q,r(q).slice(0,3)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
