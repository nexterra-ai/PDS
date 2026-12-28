// P-134 inspect: solos/estrechos/variantes antes de parchear.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
 const qs=['solicito','informes','informacion sobre','info sobre','sobre','iva','tonelada','publico','reventa','supplies','near me','orquideas','bonsai','suculentas','cactus','cesped','pasto','granizo','helada','ensilar','cafe','maiz','grano','granos','germinadores','propagadores','encuentro','surta','cuentan','deseo','somos','buscamos','buscamos bolsas','somos vivero','somos vivero bolsas','pasen','cotizenme','amablemente','favor','entregar','recibir','incluido','hoy mismo','sell','looking','need',
 'informacion sobre rafia','informacion de bolsas','bolsas envio incluido','envio incluido','macetas envio incluido','macetas para suculentas','suculenta','bolsa para silo','silo','sistema de riego','kit de riego','riego',
 'solicito cotizacion de macetas','solicito rafia','favor de enviar precio de macetas','pasen precio de macetas','cotizenme macetas','informes de macetas','donde encuentro bolsas','cuentan con rafia','me encuentro buscando macetas','deseo adquirir macetas','deseo bolsas','bolsas precio mas iva','macetas con iva','macetas por tonelada','macetas al publico','rafia para reventa','macetas pago al entregar','precio con envio macetas','macetas entrega hoy mismo',
 'do you sell pots','do you sell shade cloth','how much are the pots','how much is the rafia','price of pots','price of shade cloth','i need pots','looking for bags','bags in bulk','rafia in bulk','macetas para cactus','sustrato para bonsai','fertilizante para plantas','malla para granizo','bolsas para ensilaje','costales para granos','germinador','propagador','charola germinadora'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(90);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
}finally{s.close();}
