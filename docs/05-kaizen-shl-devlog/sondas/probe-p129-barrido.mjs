// P-129 barrido (27 dic 2026 05:06 CST gate, pending=0, elapsed 7200s):
// angulo nuevo: posesivo tras para (para mi vivero/planta/negocio),
// posesivos mis/sus/nuestras + producto, sin+atributo, en existencia/
// stock/oferta/rollo/paquete, por whatsapp/mensaje, de+material sin
// ficha (carton/papel/barro/metal/vidrio/alambre), existencia quedan/
// aun/todavia/se acabaron, urgencia hoy/manana/urge, adjetivos
// resistente/gruesa/biodegradable/reutilizable, EN in stock/for sale/
// heavy duty/clear/strong/thick/cheapest/biodegradable/reusable.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=[
  // posesivo tras para / para + negocio-persona
  'bolsa para mi vivero','maceta para mi planta','bolsas para mi negocio','bolsa para tu vivero','maceta para su planta','bolsas para nuestro vivero','bolsas para negocio','bolsas para revender','bolsas para venta','bolsas para la venta','bolsas para tienda','bolsas para clientes','macetas para mi casa','bolsa para mi planta','para mi','mi vivero','mi negocio',
  // posesivos + producto
  'mis bolsas','sus bolsas','nuestras bolsas','mis macetas','tu rafia','su malla','nuestra rafia','mis','sus','nuestras',
  // sin + atributo
  'bolsa sin fuelle','bolsas sin fuelle','maceta sin plato','caja sin tapa','bote sin tapa','cubeta sin asa','bolsa sin asas','malla sin ojillos','maceta sin drenaje','bolsa sin perforaciones','sin fuelle','sin tapa','sin',
  // en existencia / stock / oferta / rollo / paquete / linea
  'bolsas en existencia','macetas en existencia','bolsas en stock','en existencia','en stock','bolsas en oferta','macetas en oferta','en oferta','bolsa en rollo','malla en rollo','rafia en rollo','bolsas en paquete','bolsas en linea','comprar en linea','en linea','bolsas en almacen','bolsas en tienda','en almacen','en tienda',
  // por canal
  'bolsas por whatsapp','pedidos por whatsapp','cotizar por whatsapp','bolsas por mensaje','por whatsapp','por mensaje','por telefono','bolsas por telefono',
  // de + material
  'caja de carton','cajas de carton','bolsa de papel','maceta de barro','macetas de barro','cubeta de metal','garrafon de vidrio','malla de alambre','rafia de plastico','hilo de rafia','cuerda de rafia','bolsa de tela','maceta de ceramica','caja de madera','carton','papel','metal','vidrio','alambre','tela','ceramica','madera',
  // existencia / quedan / aun / todavia / acabaron
  'quedan bolsas','les quedan macetas','aun tienen bolsas','todavia tienen rafia','ya no tienen bolsas','se acabaron las bolsas','tienen en existencia','hay en stock','quedan','aun','todavia',
  // urgencia / temporal
  'bolsas para hoy','bolsas para manana','entrega hoy','necesito bolsas hoy','urge bolsas','bolsas urgentes','es urgente','urgente','urge','hoy','manana','lo antes posible',
  // adjetivos atributo
  'bolsa resistente','bolsas resistentes','bolsa gruesa','bolsas gruesas','bolsa delgada','bolsa reforzada','bolsa transparente','bolsas transparentes','bolsa biodegradable','bolsas biodegradables','bolsa reutilizable','bolsa desechable','bolsa reciclada','bolsa compostable','maceta resistente','bolsas baratas','bolsas economicas','resistente','gruesa','transparente','biodegradable','reutilizable','desechable','reciclada','baratas','economicas',
  // EN
  'bags in stock','pots in stock','in stock','bags for sale','pots for sale','for sale','heavy duty bags','clear bags','strong bags','thick bags','cheapest bags','biodegradable bags','reusable bags','disposable bags','bags on sale','on sale','best price bags','wholesale price','heavy duty','clear','strong','thick','cheapest','reusable','disposable',
  // solos / regresion corta
  'bolsa','maceta','rafia','maceta para la planta','manejan bolsas','esas bolsas','xyzabc123','de la','en'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['bolsa para mi vivero','bolsas en existencia','bolsa sin fuelle','caja de carton','bags in stock'].map(q=>[q,r(q).slice(0,3)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
