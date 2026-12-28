// P-136 barrido (27 dic 2026 17:06 CST gate, pending=0, elapsed 7200s):
// angulo nuevo: costo/vale/cuestan, donde consigo, se venden, tienen a
// la venta, me gustaria comprar/adquirir, agradecere/quedo atento,
// saludos cordiales, presupuestame, info precio/$$; EN do you have,
// how much do bags cost, what is the price, i want to buy, i am
// looking for, need bags; destino hortalizas/verduras/tomates/chiles/
// lechuga, malla patio/terraza/azotea/pergola, fertilizante hortalizas/
// maiz/aguacate; sinonimos rociador, tijeras de jardin, pala de jardin,
// diablo de carga, bolsas para basura organica.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=[
  'costo de bolsas','cual es el costo de las bolsas','cuanto valen las bolsas','cuanto vale una maceta','cuanto cuestan las macetas','a que precio tienen las bolsas','precio por bolsa','donde consigo bolsas','donde puedo conseguir macetas','se venden bolsas','tienen a la venta bolsas','me gustaria comprar bolsas','quisiera comprar macetas','quisiera adquirir bolsas','agradecere informacion de bolsas','quedo atento bolsas','saludos cordiales busco bolsas','presupuestame bolsas','info precio bolsas','bolsas $$','cuanto $$ bolsas',
  'do you have bags','do you have pots','how much do bags cost','how much does a pot cost','what is the price of bags','i want to buy bags','i am looking for bags','need bags','need pots','bags for sale','pots for sale near me',
  'macetas para tomates','macetas para chiles','macetas para lechuga','sustrato para hortalizas','sustrato para verduras','fertilizante para hortalizas','fertilizante para maiz','fertilizante para aguacate','bolsas para hortalizas','malla para patio','malla para terraza','malla para azotea','malla para pergola','malla sombra para patio',
  'rociador','tijeras de jardin','pala de jardin','diablo de carga','bolsas para basura organica','bolsa para basura','macetas para plantas de interior','macetas de interior','bolsas negras grandes','cubeta de 19 litros','bolsa 10x20 cms','10 x 20 cm bolsa',
  'bolsa','maceta','rafia','malla sombra','charola','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['costo de bolsas','do you have bags','macetas para tomates','malla para patio','rociador'].map(q=>[q,r(q).slice(0,3)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
