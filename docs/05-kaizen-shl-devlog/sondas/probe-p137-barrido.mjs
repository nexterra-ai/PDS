// P-137 barrido (27 dic 2026 19:06 CST gate, pending=0, elapsed 7200s):
// angulo nuevo: formal correo (por medio de la presente, de antemano
// gracias, sin mas por el momento, atentamente, estimados, me podrias
// decir, sabes si tienen, disculpe/perdone tienen); EN quote (please
// quote, send me a quote for, price quote, request a quote, how much
// for, price for, cost of, are bags available); destino hierbas de
// cocina/frutales (hierbabuena/menta/albahaca/cilantro/fresas/limon/
// mango/papaya), malla para coche/auto/camioneta; sinonimos atomizador/
// pulverizador, tijeras para podar, manguera de jardin, contenedor de
// basura, caja de almacenamiento, tarima/pallet de plastico, rollo de
// plastico, plastico negro, bolsa de polietileno, costal polipropileno.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=[
  'por medio de la presente solicito bolsas','de antemano gracias busco bolsas','gracias de antemano bolsas','sin mas por el momento bolsas','atentamente bolsas','estimados busco bolsas','estimado equipo bolsas','me podrias decir el precio de las bolsas','me puedes decir precio de bolsas','sabes si tienen bolsas','disculpe tienen bolsas','perdone tienen macetas','buenas tienen bolsas','en espera de su respuesta bolsas','quedo en espera bolsas',
  'please quote bags','send me a quote for bags','quote for bags','price quote bags','request a quote for pots','get a quote bags','how much for bags','price for bags','cost of bags','are bags available','bags available','can you quote bags','could you send me prices for bags',
  'macetas para hierbabuena','macetas para menta','macetas para albahaca','macetas para cilantro','sustrato para fresas','fertilizante para limon','fertilizante para mango','bolsas para papaya','malla para coche','malla sombra para auto','malla para camioneta','sombra para coche',
  'atomizador','pulverizador','tijeras para podar','manguera de jardin','contenedor de basura','caja de almacenamiento','tarima de plastico','pallet de plastico','rollo de plastico','plastico negro','bolsa de polietileno','costal de polipropileno','regadera de plastico','escoba de plastico','bote para basura','guantes de jardin',
  'bolsa','maceta','rafia','malla sombra','charola','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['please quote bags','macetas para menta','atomizador','tarima de plastico','bolsa de polietileno'].map(q=>[q,r(q).slice(0,3)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
