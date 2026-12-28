// P-134 barrido (27 dic 2026 13:06 CST gate, pending=0, elapsed 7200s):
// angulo nuevo: formal solicito/favor de, quien vende/donde consigo,
// cuentan con, estoy/ando buscando, adquirir, precio con iva/por kilo,
// venta al publico/reventa, pago al entregar, envio incluido,
// EN do you sell/how much/wholesale pots/supplies, suculentas/
// orquideas/bonsai, antigranizo/antihelada, silo/granos/ensilar,
// plastico negro/en rollo, sistema/kit de riego, germinadores.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=[
  'solicito cotizacion de bolsas','solicito informacion de bolsas','solicito precio de macetas','favor de cotizar bolsas','favor de enviar precio de bolsas','favor de cotizarme rafia','amablemente me cotizan bolsas','pasenme precio de bolsas','pasen precio de bolsas','mandenme cotizacion de bolsas','cotizenme bolsas','informes de bolsas','informacion sobre bolsas','info sobre rafia',
  'quien vende bolsas','quien tiene bolsas','alguien vende bolsas','alguien tiene macetas','donde consigo bolsas','donde encuentro macetas','donde hay bolsas','busco quien venda bolsas','necesito quien me surta bolsas','cuentan con bolsas','cuentan con macetas','tienen en existencia bolsas','hay en existencia bolsas',
  'estoy buscando bolsas','ando buscando macetas','me encuentro buscando bolsas','estoy en busca de bolsas','ando en busca de macetas','deseo adquirir bolsas','quiero adquirir macetas','adquirir bolsas','tengo un vivero necesito bolsas','somos vivero buscamos bolsas','para mi vivero bolsas',
  'bolsas precio con iva','precio con iva bolsas','bolsas mas iva','precio mas iva de bolsas','bolsas por kilo','bolsas por kg','precio por kilo de bolsas','bolsas por tonelada','media tonelada de bolsas','bolsas venta al publico','venta al publico de bolsas','bolsas al publico','bolsas para reventa','macetas para reventa','bolsas pago al entregar','pago al recibir bolsas','bolsas envio incluido','precio con envio bolsas','bolsas con envio incluido','bolsas entrega hoy mismo',
  'do you sell bags','do you have pots','how much are the bags','how much is the shade cloth','price of bags','i need bags','looking for pots','wholesale pots','bulk pots','pots in bulk','grow bags wholesale','shade cloth wholesale','plastic pots wholesale','nursery supplies','garden supplies','greenhouse supplies','irrigation supplies','bags near me','pots for sale near me',
  'macetas para suculentas','macetas para orquideas','macetas para bonsai','sustrato para suculentas','sustrato para orquideas','sustrato para cactus','tierra para suculentas','fertilizante para cesped','fertilizante para pasto','fertilizante para jardin',
  'malla antigranizo','malla anti granizo','tela antigranizo','malla antihelada','malla anti helada','bolsas para ensilar','bolsa para silo','bolsa silo','costales para cafe','costal para maiz','bolsas para granos','bolsas para grano',
  'plastico negro','plastico transparente','rollo de plastico','plastico en rollo','bolsas plasticas','bolsa plastica','maceta plastica','macetas plasticas','sistema de riego','kit de riego','germinadores','propagadores','bandejas de germinacion','riego por goteo',
  'bolsa','maceta','rafia','malla sombra','charola','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['solicito cotizacion de bolsas','quien vende bolsas','do you sell bags','macetas para suculentas','malla antigranizo'].map(q=>[q,r(q).slice(0,3)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
