// P-124 barrido (26 dic 2026 17:06 CST gate, pending=0, elapsed 7200s):
// angulo nuevo: imperfecto -aba/-aban, presente tu -as, futuro/condicional
// nosotros, perfecto he/han + participio; preguntas de precio MX
// (a como/cuanto vale/que precio tiene/cual es el precio/cotizacion);
// colores EN restantes; mini/jumbo/xl; cubo/garrafa y EN restantes;
// unidades solas cm/mm/kg/pulgadas; mayoreo/venta/proveedor.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=[
  // imperfecto -aba/-aban
  'sembraba','regaba','empacaba','embalaba','fertilizaba','abonaba','podaba','cosechaba','trasplantaba','estibaba','acolchaba','trapeaba','germinaba','sembraban','regaban','empacaban',
  // presente tu -as
  'siembras','riegas','empacas','embalas','fertilizas','abonas','podas','cosechas','trasplantas','estibas','acolchas','trapeas','germinas',
  // futuro / condicional nosotros y ustedes
  'sembraremos','regaremos','empacaremos','fertilizaremos','sembrare','regare','sembrarian','regarian','sembrabamos',
  // perfecto he/han/has + participio
  'he sembrado','han regado','has empacado','hemos fertilizado','he podado','quiero sembrar','para sembrar','para regar','para empacar','para fertilizar','para podar','para cosechar','para trasplantar','para acolchar',
  // preguntas de precio MX
  'a como la rafia','a cuanto la bolsa','cuanto vale una cubeta','cuanto valen las bolsas','que precio tiene la malla sombra','cual es el precio de las bolsas','cotizacion de bolsas','cotizacion','quiero una cotizacion de rafia','me puede cotizar bolsas','podria cotizarme una cubeta','quisiera saber el precio de la rafia','lista de precios de bolsas','precios de bolsas','precio bolsas','venta de bolsas','venden bolsas al mayoreo','bolsas al mayoreo','bolsas por mayoreo','mayoreo','mayorista','proveedor de bolsas','distribuidor de rafia','fabricante de bolsas',
  // colores EN restantes + ES
  'pink','purple','orange','gray','grey','brown','gold','silver','rosa','morado','naranja','gris','cafe','dorado','plateado','beige','turquesa','violeta',
  // mini/jumbo/xl
  'mini','maceta mini','jumbo','bolsa jumbo','xl','extra large','extra grande','gigante','enorme',
  // cubo/garrafa + EN restantes
  'cubo','cubos','garrafa','garrafas','anfora','palangana','tina','tinas','water jug','trash bin','garbage bin','storage box','plastic pots','nursery pot','grow pots','plant containers','drip line','watering hose','garden tools','hand trowel','trowel','wheel barrow','spray bottle','seedling pot','potting','growing','watering plants',
  // unidades solas / abreviaturas
  'cm','mm','kg','bolsa cm','maceta cm','centimetros','milimetros','pulgadas','kilos','onzas','libras','galones','yardas','pies',
  // compuestos pegados / frases
  'garrafondeagua','bolsadevivero','malladesombra','macetadeplastico','cubetadeplastico','sistema de riego','riego por goteo','invernadero casero','bolsa de plastico','cubeta de plastico','maceta de plastico','caja de plastico',
  'bolsa','maceta','malla sombra','rafia','cubeta','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['sembraba','a como la rafia','cuanto vale una cubeta','cotizacion de bolsas','cubo','mini'].map(q=>[q,r(q).slice(0,3)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
