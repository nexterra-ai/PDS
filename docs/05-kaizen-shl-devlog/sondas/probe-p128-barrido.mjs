// P-128 barrido (27 dic 2026 01:06 CST gate, pending=0, elapsed 7200s):
// angulo nuevo: articulo tras para/de (bolsa para el vivero, maceta
// para la planta), de+destino (cubeta de pintura, caja de mudanza),
// verbos comerciales MX (manejan/distribuyen/surten/ofrecen),
// cortesia/vocativo (oiga, disculpe, buen dia, gracias, porfa),
// demostrativos/cuantificadores (esas bolsas, algunas macetas,
// muchas bolsas), tipo de, con+atributo (caja con tapa, bolsa con
// asas), EN articulo/posesivo (bags for the/my plants), x=por,
// info, casa sombra, manguera de riego, tijera de podar.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=[
  // articulo tras para/de/con
  'bolsa para el vivero','bolsas para el vivero','maceta para la planta','macetas para las plantas','cubeta para el agua','caja para las herramientas','malla para la sombra','rafia para el tutoreo','bolsa para la basura','charola para la germinacion','bolsa para una planta','maceta para unas flores','garrafon para el agua','bolsa del vivero','malla de la sombra',
  // de + destino (P-127 fue para+destino)
  'cubeta de pintura','caja de mudanza','garrafon de gasolina','maceta de exterior','maceta de interior','maceta de cactus','bolsa de escombro','bolsa de ropa','caja de guardar','rafia de tutoreo','bolsa de polietileno','tambo de plastico','bidon de agua','cesta de ropa','canasta de ropa','manguera de riego','manguera para jardin','tijera de podar','tijeras de podar','tijera para podar','caja organizadora','casa sombra','casa de sombra',
  // verbos comerciales MX
  'manejan bolsas','maneja rafia','manejan macetas','distribuyen bolsas','surten macetas','ofrecen bolsas','comercializan rafia','trabajan bolsas','me vende bolsas','me venden rafia','venden de esas bolsas','tienen de esas bolsas','manejan','distribuyen','ofrecen',
  // cortesia / vocativo
  'oiga tienen bolsas','disculpe tienen rafia','perdone busca macetas','buen dia busco bolsas','buena tarde tienen rafia','que tal tienen bolsas','gracias por las bolsas','muchas gracias tienen rafia','porfa una cubeta','xfa bolsas','oiga','disculpe','gracias','buen dia',
  // demostrativos / cuantificadores / tipo
  'esas bolsas','esta bolsa','estas macetas','esa rafia','alguna bolsa','algunas macetas','algun tipo de malla','otra bolsa','otras macetas','muchas bolsas','varias macetas','todas las bolsas','cada bolsa','bolsa tipo vivero','malla tipo sombra','bolsas de todo tipo','que tipo de bolsa','tipo','muchas','algunas','esas',
  // con + atributo
  'caja con tapa','cubeta con asa','bolsa con asas','bolsas con asas','maceta con plato','bote con ruedas','charola con cavidades','bolsa con fuelle','malla con ojillos','bolsa con perforaciones','maceta con drenaje','tapa','asa','asas','plato','ruedas','fuelle','ojillos','cavidades',
  // EN articulo/posesivo + x=por + info
  'bags for the plants','bags for my plants','pots for my flowers','pots for the garden','bags for the nursery','bolsas x pieza','precio x pieza','bolsas x mayoreo','rafia x kilo','info de bolsas','mas info de rafia','info','precio x bolsa',
  // solos / regresion corta
  'bolsa','maceta','rafia','bolsa para vivero','bolsas para sembrar','plastico bolsa','caja para mudanza','cubeta para pintura','bags for plants','xyzabc123','de la','en'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['bolsa para el vivero','manejan bolsas','esas bolsas','caja con tapa','bags for my plants'].map(q=>[q,r(q).slice(0,3)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
