// P-130 barrido (27 dic 2026 07:06 CST gate, pending=0, elapsed 7200s):
// angulo nuevo: entrega/domicilio/envio, pago/tarjeta/factura/credito,
// ubicacion/cerca/ciudad, mayoreo/menudeo, apartado/encargo,
// sinonimos tiesto/macetero/balde/cubo/arpilla/lona, adjetivo
// plastica/metalica, tipo/estilo, que tengan/sean, uso rudo/alta
// densidad, typos v/b y s/z, EN grow bags/plant pots/flower pots/
// seed trays/plastic bags/nursery bags/delivery/shipping.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=[
  // entrega / domicilio / envio
  'bolsas a domicilio','macetas a domicilio','rafia a domicilio','entrega a domicilio','entregan a domicilio','bolsas con envio','envio de bolsas','envio gratis','bolsas con envio gratis','hacen envios','envios','domicilio','recoger en tienda','pasar por bolsas','bolsas para recoger',
  // pago / factura / credito
  'bolsas con factura','facturan bolsas','aceptan tarjeta','pago con tarjeta','bolsas a credito','meses sin intereses','bolsas a meses','factura','tarjeta','credito','pago',
  // ubicacion / cerca / ciudad
  'bolsas cerca de mi','bolsas cerca','macetas cerca de mi','bolsas en cuernavaca','bolsas en jiutepec','bolsas en morelos','macetas en cuernavaca','donde estan','ubicacion','direccion','cerca','cuernavaca','jiutepec','morelos',
  // mayoreo / menudeo
  'bolsas por mayoreo','bolsas al mayoreo','venta por mayoreo','precio de mayoreo','bolsas de mayoreo','macetas por mayoreo','bolsas por menudeo','mayoreo','menudeo',
  // apartado / encargo / pedido verbos
  'apartar bolsas','apartame bolsas','reservar macetas','encargar bolsas','pedir bolsas','quiero apartar bolsas','apartado','encargo',
  // sinonimos
  'tiesto','tiestos','macetero','maceteros','balde','baldes','cubo','cubos','arpilla','arpillas','lona','lonas','toldo','sombrilla',
  // adjetivo material
  'bolsa plastica','bolsas plasticas','maceta plastica','caja plastica','cubeta plastica','malla plastica','malla metalica','bolsa ecologica','bolsas ecologicas','bolsa natural','bolsas organicas','plastica','ecologica','metalica',
  // tipo / estilo / que tengan
  'bolsas tipo vivero','bolsa tipo','macetas tipo','bolsas estilo','bolsas que tengan fuelle','macetas que sean grandes','bolsas que sean negras','tipo','estilo',
  // uso rudo / densidad
  'bolsas de uso rudo','bolsa uso rudo','bolsas de alta densidad','bolsas de baja densidad','alta densidad','baja densidad','uso rudo',
  // typos v/b s/z
  'bolsa de bibero','bolsas de bibero','malla sonbra','macetta','bolsaz','rafya','cubetta','bolsa negra','bolsas negras','bolsas blancas','bolsas verdes','macetas negras','bibero','sonbra',
  // EN
  'grow bags','grow bag','plant pots','flower pots','flower pot','seed trays','plastic bags','plastic pots','nursery bags','nursery pots','bags delivery','delivery','shipping','wholesale bags','bulk bags','bulk pots','wholesale','bulk',
  // solos / regresion corta
  'bolsa','maceta','rafia','bolsas para mi negocio','bolsa sin fuelle','caja de carton','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['bolsas a domicilio','bolsas por mayoreo','grow bags','tiesto','bolsa plastica'].map(q=>[q,r(q).slice(0,3)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
