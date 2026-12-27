// P-126 barrido (26 dic 2026 21:06 CST gate, pending=0, elapsed 7200s):
// angulo nuevo: preguntas de catalogo/uso estilo WhatsApp (que bolsas
// tienen, cuales macetas hay, para que sirve la rafia, como se usa,
// que tipo/medida/calibre), plurales de frases ya cerradas (leccion
// P-125: el plural rompia bolsa para plantas), para + infinitivo
// (bolsa para sembrar, rafia para amarrar), cantidad/intencion por
// pieza/unidad/ciento y SKU partido.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=[
  // preguntas de catalogo
  'que bolsas tienen','que macetas hay','cuales bolsas tienen','que tipo de bolsas tienen','que tipos de malla hay','que medida de bolsas tienen','que medidas hay de macetas','que calibre de bolsa hay','que calibres tienen','hay bolsas','tienen bolsas','tienen rafia','hay malla sombra','que productos tienen','que venden','que mas venden','que otra cosa venden','que marcas de bolsas tienen',
  // preguntas de uso
  'para que sirve la rafia','para que sirve la malla sombra','para que son las bolsas','como se usa la rafia','como se siembra en bolsa','como sembrar','cuando sembrar','que bolsa sirve para vivero','cual bolsa me recomiendas','cual maceta me recomiendan','que me recomiendas para sembrar','recomiendame una maceta','que necesito para sembrar','que ocupo para un vivero',
  // plurales de frases cerradas
  'bolsas para plantas','bolsas para arboles','bolsas de siembra','bolsas para planta','macetas para plantas','macetas para flores','cajas de plastico','bolsas de plastico','cubetas de plastico','garrafones de agua','costales de rafia','sacos de rafia','bolsas negras','macetas negras','bolsas blancas','mallas de sombra','charolas de germinacion','bolsas de vivero','bolsas forestales','tierras de hoja','cajas para herramientas','cubetas para agua',
  // para + infinitivo
  'bolsa para sembrar','bolsa para germinar','bolsa para trasplantar','charola para sembrar','charola para germinar','rafia para amarrar','fleje para amarrar','fleje para embalar','vitafilm para emplayar','cubeta para regar','malla para cubrir','bolsa para empacar','costal para empacar','maceta para plantar','tierra para sembrar','sustrato para sembrar','bolsa para cosechar',
  // cantidad / por unidad
  'necesito 100 bolsas','quiero 50 macetas','100 piezas de bolsa','bolsas por pieza','precio por pieza de bolsa','bolsas por unidad','bolsas por ciento','bolsas por millar','bolsas por docena','una docena de bolsas','bolsas sueltas','bolsa suelta','venta por pieza','bolsas al menudeo','bolsas menudeo',
  // SKU / codigo
  'BOLVIV1020','bolviv1020','bol viv 1020','1020','codigo de bolsa','bolsa codigo 1020',
  // EN restantes
  'seed starting tray','planting bags','nursery pots','plastic pots','black pots','drip irrigation','what bags do you have','which pots','bags for seedlings','pots for plants',
  'bolsa','maceta','malla sombra','rafia','cubeta','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['que bolsas tienen','para que sirve la rafia','bolsas de plastico','bolsa para sembrar','necesito 100 bolsas','bolsas por pieza'].map(q=>[q,r(q).slice(0,3)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
