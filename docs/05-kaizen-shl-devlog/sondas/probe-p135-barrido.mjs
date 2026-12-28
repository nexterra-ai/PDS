// P-135 barrido (27 dic 2026 15:06 CST gate, pending=0, elapsed 7200s):
// angulo nuevo: podrian/pueden cotizar, quisiera que me cotizaran,
// interesado en, ando necesitando, disponibilidad/stock/inventario,
// tiempo/plazo de entrega, entregan/mandan a, reparto/entrega a
// domicilio, sucursal; EN do you carry/stock, can i buy, where can i
// buy, buy/order online, available; destino hierbas/aromaticas/rosas/
// citricos/frutales, costal azucar/frijol/arroz, cubeta trapear;
// sinonimos azada/serrucho/flexometro/cinta metrica, semilleros/
// almacigos/plantulas/esquejes, fertirriego, geotextil/manta termica,
// perlita/vermiculita/arena/grava, abono organico/triple 17/urea/npk.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=[
  'me podrian cotizar bolsas','podrian cotizarme macetas','pueden cotizar rafia','me pueden vender bolsas','quisiera que me cotizaran bolsas','quisiera que me vendieran macetas','estoy interesado en bolsas','interesado en macetas','me interesa comprar bolsas','ando necesitando bolsas','ando necesitando macetas',
  'disponibilidad de bolsas','hay disponibilidad de macetas','bolsas disponibles','stock de bolsas','inventario de bolsas','tienen stock de macetas','cuanto tardan en entregar bolsas','tiempo de entrega de bolsas','plazo de entrega macetas','entregan en cuernavaca bolsas','mandan a domicilio bolsas','hacen entregas de bolsas','reparto a domicilio bolsas','entrega a domicilio macetas','bolsas en sucursal','sucursal bolsas',
  'do you carry bags','do you stock pots','can i buy bags','where can i buy bags','buy bags online','order pots online','bags online','available bags','bags available','pots available','online store bags',
  'macetas para hierbas','macetas para aromaticas','macetas para rosas','sustrato para rosas','fertilizante para rosas','fertilizante para citricos','fertilizante para frutales','bolsas para frutales','costales para azucar','costal para frijol','costal para arroz','cubeta para trapear','malla para cochera','malla para estacionamiento',
  'azada','serrucho','flexometro','cinta metrica','semilleros','almacigos','plantulas','esquejes','fertirriego','fertirrigacion','geotextil','manta termica','perlita','vermiculita','arena','grava','abono organico','fertilizante organico','triple 17','urea','npk',
  'bolsa','maceta','rafia','malla sombra','charola','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['me podrian cotizar bolsas','do you carry bags','macetas para hierbas','azada','fertirriego'].map(q=>[q,r(q).slice(0,3)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
