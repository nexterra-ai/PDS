// P-128 inspect2: plurales/cruces y candidatos restantes.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['cubetas de pintura','cajas de mudanza','garrafones de gasolina','macetas de exterior','bolsas de escombro','bolsas de ropa','cestas de ropa','canasta de plastico','garrafon de plastico','charola de plastico','costal de plastico','tambo de plastico','bote de plastico','cesta de plastico','banco de plastico',
  'surten','surte bolsas','trabaja bolsas','trabajan macetas','distribuidor de bolsas','manejando bolsas','ofreciendo bolsas',
  'las bolsas','los garrafones','tipo de malla','todo tipo de bolsas','de todo tipo','bolsas todo tipo',
  'buenas noches tienen rafia','como estan tienen rafia','como esta tienen rafia','que tal busco bolsas','esta sembrando','estan sembrando',
  'maceta para plantas','macetas para planta','cubetas para agua','cajas para herramientas','garrafones para agua','bolsas para planta','macetas para flores','charolas para germinacion','mallas para sombra','rafias para tutoreo',
  'pots for garden','bags for nursery','bags for garden','pots for nursery','for the','for my',
  'cajas organizadoras','caja organizadora grande','mangueras para jardin','bidones de agua','macetas con drenaje','mallas con ojillos','cubetas con asa','bolsas con asa',
  'de','la','las','para la','para el','una bolsa','un garrafon','unos garrafones','unas bolsas'];
  for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log(JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
}finally{s.close();}
