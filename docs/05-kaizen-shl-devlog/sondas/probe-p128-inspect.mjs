// P-128 inspect: equivalentes separados y solos reales a proteger.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['planta','plantas','flores','herramientas','agua','tutoreo','pintura','mudanza','gasolina','exterior','interior','cactus','escombro','ropa','guardar','bidon','cesta','canasta','manguera','jardin','caja','tambo','cubeta','garrafon','malla','sombra','vivero','basura','germinacion','charola',
  'varias','estas','esta','ese','esos','este','estos','esto','eso','algun','alguno','otra','otro','mucho','mucha','muchos','todas','todos','cada','todo','tipo de bolsa','bolsa tipo','malla tipo',
  'maneja','manejamos','distribuye','distribuidor','surte','surtido','ofrece','ofrecemos','comercializa','trabaja','trabajamos',
  'cubeta de plastico','maceta de plastico','caja de plastico','bote de plastico','silla de plastico','mesa de plastico','banco de plastico','cesta de plastico','bolsa de plastico','plastico',
  'caja con tapa','cajas con tapa','cubeta con asa','bolsa con asa','malla con ojillos','maceta con drenaje','drenaje','organizadora','organizador','caja organizadora grande',
  'maceta para planta','maceta para plantas','bolsa para planta','bolsa para plantas','cubeta para agua','caja para herramientas','rafia para tutoreo','garrafon para agua','maceta para flores','charola para germinacion',
  'bags for plants','pots for flowers','pots for plants','garden','nursery','plants','flowers','my','the','for',
  'bolsas por pieza','por pieza','pieza','rafia por kilo','kilo','info bolsas','informacion de bolsas','informacion','mas informacion de rafia',
  'buenos dias','buenas tardes','buenas noches','buena noche','buen dia','que tal','como esta','como estan','por favor','porfa','xfa','oiga','oigan','disculpe','disculpa','perdon','perdone','gracias','muchas gracias'];
  for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log(JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
}finally{s.close();}
