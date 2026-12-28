// P-138 barrido (27 dic 2026 21:06 CST gate, pending=0, elapsed 7200s):
// angulo nuevo: condiciones B2B ES/EN (pedido minimo, compra minima,
// precio unitario, descuento/precio por volumen, meses sin intereses,
// costo de envio; moq, minimum order, unit price, bulk/wholesale
// pricing, shipping cost, lead/delivery time); disponibilidad
// marketplace (sigue/aun disponible, tienen disponible, precio xfa,
// quiero/mandame info; is this still available, price please, info
// please); destino cultivo/flores (aguacate, cafe, pepino, calabaza,
// sandia, arandano, girasoles, margaritas, geranios); mosquitera,
// pistola de riego, tijeras de poda, bote con pedal, jalador.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=[
  'pedido minimo bolsas','compra minima bolsas','precio unitario bolsas','descuento por volumen bolsas','precio por volumen bolsas','bolsas a meses sin intereses','costo de envio bolsas','envio a domicilio bolsas','pago a credito bolsas','bolsas precio de mayoreo',
  'moq bags','minimum order bags','minimum order quantity bags','unit price bags','bulk pricing bags','wholesale pricing bags','shipping cost bags','lead time bags','delivery time bags','do you ship bags','can you deliver bags',
  'sigue disponible bolsas','aun disponible bolsas','tienen disponible bolsas','bolsas sigue disponible','precio xfa bolsas','info xfa bolsas','quiero info bolsas','mandame info de bolsas','pasame info de macetas','mas informacion bolsas',
  'is this still available bags','still available bags','price please bags','info please bags','bags price please',
  'macetas para aguacate','bolsas para aguacate','macetas para cafe','macetas para pepino','sustrato para calabaza','fertilizante para sandia','macetas para arandano','macetas para girasoles','macetas para margaritas','macetas para geranios','tierra para aguacate','bolsas para cafe',
  'mosquitera','malla mosquitera','tela mosquitera','pistola de riego','pistola para manguera','tijeras de poda','bote con pedal','bote de pedal','jalador de agua','jalador','serrucho','pico','azada','barreta',
  'bolsa','maceta','rafia','malla sombra','charola','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['moq bags','sigue disponible bolsas','macetas para aguacate','mosquitera','precio unitario bolsas'].map(q=>[q,r(q).slice(0,3)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
