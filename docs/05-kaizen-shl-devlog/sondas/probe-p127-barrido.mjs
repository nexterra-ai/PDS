// P-127 barrido (26 dic 2026 23:06 CST gate, pending=0, elapsed 7200s):
// angulo nuevo: plurales de para+infinitivo P-126 (bolsas para
// sembrar), orden invertido (negra bolsa, sombra malla), simbolos y
// abreviaturas (bolsa p/ vivero, c/ tapa, bolsa #10, no. 10, tamano),
// para + destino (bolsa para basura/escombro, caja para mudanza,
// cubeta para pintura), con/incluye/trae tapa, plurales EN de frases
// cerradas (grow bags, seed trays, watering cans, trash bags) y
// preguntas con signos/acentos.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=[
  // plurales de para+infinitivo / frases P-126
  'bolsas para sembrar','bolsas para germinar','cubetas para regar','macetas para plantar','costales para empacar','tierras para sembrar','charolas para sembrar','bolsas para vivero','mallas para sombra','rafias para amarrar',
  // orden invertido
  'negra bolsa','vivero bolsa','sombra malla','plastico bolsa','agua garrafon','germinacion charola','negra maceta','herramientas caja',
  // simbolos / abreviaturas
  'bolsa p/ vivero','bolsa c/ tapa','bolsa s/ tapa','cubeta con tapa','cubeta sin tapa','bote con tapa','incluye tapa','trae tapa','viene con tapa','bolsa #10','bolsa no. 10','bolsa num 10','bolsa numero 10','bolsa tamano 10','bolsa medida 10x20','malla 90 %','bolsa 10 x 20','bolsa 10 x 20 cm','bolsa de 10x20','bolsa de 10 x 20',
  // para + destino
  'bolsa para basura','bolsa para escombro','bolsa para ropa','caja para mudanza','caja para guardar','cubeta para pintura','garrafon para gasolina','maceta para interior','maceta para exterior','malla para invernadero','rafia para tutoreo','fleje para cajas','bolsa para aguacate','bolsa para tomate','bolsa para cafe','maceta para suculentas','maceta para cactus',
  // signos / acentos / mayusculas
  '¿Cuánto cuesta la rafia?','¡bolsas!','BOLSA NEGRA','Bolsa De Vivero','¿tienen malla sombra?','bolsa...','bolsa, negra',
  // plurales EN
  'grow bags','seed trays','watering cans','trash bags','garbage bags','plant pots','plastic bags','storage boxes','water jugs','trash bins','shade nets','poly film','plastic sheeting','polyethylene film','seedling trays','nursery containers','plant containers','bags for plants','pots for flowers','shade netting',
  // verbos sin numero / solos
  'quiero bolsas','necesito bolsas','dame bolsas','vendeme bolsas','tapa','basura','mudanza','pintura','interior','exterior','tutoreo','suculentas','cactus','bolsa','maceta','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['bolsas para sembrar','negra bolsa','bolsa para basura','grow bags','cubeta con tapa'].map(q=>[q,r(q).slice(0,3)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
