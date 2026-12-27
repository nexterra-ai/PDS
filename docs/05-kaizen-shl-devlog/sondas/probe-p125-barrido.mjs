// P-125 barrido (26 dic 2026 19:06 CST gate, pending=0, elapsed 7200s):
// angulo nuevo: intencion compra/entrega/pago estilo WhatsApp
// (donde puedo comprar/como pido/hacen envios/aceptan tarjeta/
// facturan/pedido de), perifrasis (estoy/ando sembrando, habia
// sembrado, tengo que regar, hay que, acabar de), encliticos
// (mandame/dime/enviame precio), frases para/de restantes,
// verbos de uso nuevos (cultivar/plantar/amarrar/cubrir/llenar).
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=[
  // compra / pedido
  'donde puedo comprar bolsas','donde consigo rafia','como compro bolsas','como pido rafia','quiero pedir bolsas','quiero hacer un pedido de bolsas','pedido de bolsas','hacer pedido de rafia','quiero ordenar bolsas','orden de bolsas','comprar bolsas','compra de bolsas','adquirir rafia','encargar bolsas','apartar bolsas','reservar rafia','presupuesto de bolsas','presupuestar rafia',
  // entrega / envio / ubicacion / horario
  'hacen envios de bolsas','envian bolsas','envian rafia a domicilio','bolsas a domicilio','entregan bolsas','hacen entregas de rafia','reparten bolsas','envio de bolsas','flete de bolsas','donde estan ubicados','ubicacion de la tienda','direccion de la tienda','horario de la tienda','a que hora abren','telefono de la tienda','sucursal de bolsas',
  // pago / factura
  'aceptan tarjeta','aceptan tarjeta para las bolsas','pago con tarjeta bolsas','pagar bolsas','facturan la rafia','hacen factura de bolsas','bolsas con factura','pago en efectivo bolsas','transferencia para bolsas','credito para bolsas',
  // perifrasis verbales
  'estoy sembrando','ando sembrando','estoy regando','habia sembrado','habia regado','habre sembrado','habria sembrado','haber sembrado','tengo que regar','hay que sembrar','acabo de sembrar','acaba de regar','debo sembrar','puedo sembrar','se puede regar','estuve sembrando','sigo regando','vengo sembrando',
  // encliticos / imperativo con pronombre
  'mandame el precio de la rafia','enviame cotizacion de bolsas','dime el precio de las bolsas','muestrame bolsas','ensename macetas','vendeme rafia','cotizame bolsas','pasame cotizacion de rafia','mandame bolsas','traeme rafia',
  // frases para/de restantes
  'malla para sombra','rafia para empacar','cubeta para agua','garrafon para agua','charola para germinacion','bolsa de vivero','malla de sombra','charola de germinacion','bolsa para plantas','maceta para flores','malla para jardin','bolsa para arboles','cubeta para mezcla','caja para herramientas',
  // verbos de uso nuevos
  'cultivar','cultivo de bolsas','plantar','plantacion','amarrar','atar','sujetar','cubrir','proteger plantas','llenar','mezclar sustrato','preparar tierra','humedecer','drenar','deshierbar','entutorar','fumigar','enraizar','injertar','transportar bolsas','almacenar bolsas',
  // EN compra/entrega restantes
  'buy bags','order bags','how to order','shipping bags','delivery bags','wholesale bags','bulk bags','bags in bulk','price list','catalog','catalogue','brochure',
  'bolsa','maceta','malla sombra','rafia','cubeta','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['donde puedo comprar bolsas','hacen envios de bolsas','estoy sembrando','mandame el precio de la rafia','malla para sombra','buy bags'].map(q=>[q,r(q).slice(0,3)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
