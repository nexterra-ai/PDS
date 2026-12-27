// P-122 barrido (26 dic 2026 15:06 CST gate, pending=0, elapsed 7200s):
// angulo nuevo: condicional -aria, subjuntivo -ara/-ase, preterito tu
// -aste e imperativo ustedes/usted restantes de los verbos mapeados;
// saludos/cortesia/disponibilidad conversacional; comparativo/
// superlativo ES/EN; diminutivo/aumentativo de lineas restantes;
// sector/uso y material; EN planter/flowerpot/gardening.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=[
  // condicional -aria
  'sembraria','regaria','empacaria','embalaria','fertilizaria','abonaria','podaria','cosecharia','trasplantaria','estibaria','acolcharia','trapearia','germinaria',
  // subjuntivo imperfecto -ara/-ase
  'sembrara','regara','empacara','fertilizara','podara','cosechara','trasplantara','estibara','acolchara','sembrase','regase',
  // preterito tu -aste
  'sembraste','regaste','empacaste','embalaste','fertilizaste','abonaste','podaste','cosechaste','trasplantaste','estibaste','acolchaste','trapeaste','germinaste',
  // imperativo ustedes / usted restante
  'siembren','rieguen','empaquen','fertilicen','poden','cosechen','trasplanten','estiben','acolchen','trapeen','acolche','trapee','germine','embale','abone','riegue',
  // saludos / cortesia / disponibilidad conversacional
  'hola busco bolsas','buenas tardes tienen rafia','buenos dias busco macetas','buenas noches ocupo bolsas','por favor una cubeta','bolsas por favor','gracias busco rafia','disculpe tienen bolsas','me interesa una cubeta','me gustaria una cubeta','me cotizas bolsas','me cotiza una cubeta','pasame el precio de la rafia','dame precio de bolsas','quiero informacion de bolsas','informacion de la malla sombra','bolsas disponibles','cubeta disponible','hay en existencia bolsas','en existencia rafia','bolsas en stock','tienen disponible rafia','disponibilidad de bolsas',
  // comparativo / superlativo ES/EN
  'mayor','menor','grandisima','grandisimo','chiquisima','pequenisima','bigger','biggest','smaller','smallest','larger','largest','maceta mas grande','maceta mayor',
  // diminutivo/aumentativo lineas restantes
  'regaderita','regaderota','aspersorcito','tubito','palita','carretillita','azadoncito','grapita','alambrito','bancote','escobota','garrafoncito','cajoncito','conectorcito','flejito','palota','grapota',
  // sector / uso / material
  'jardineria','horticultura','floricultura','agricultura','agricola','agro','cultivo','cultivos','planta','plantas','para jardin','para campo','metalico','metalica','de metal','acero','aluminio','fierro','hierro','madera','de madera','tela','de tela','florero','tiesto','tiestos',
  // EN restante
  'planter','planters','flowerpot','flowerpots','flower pot','gardening','garden','farm','farming','agriculture','agricultural','horticulture','sown','pruner','grower','garden hose','drip irrigation','mulch film','weed mat',
  'bolsa','maceta','malla sombra','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['sembraria','hola busco bolsas','bolsas disponibles','planter','flowerpot','jardineria','regaderita'].map(q=>[q,r(q).slice(0,3)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
