// P-130 inspect: variantes y estrechos de las familias en cero del barrido.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=[
  'bolsas con envio','macetas con envio','rafia con envio','bolsas con envio gratis','macetas con envio gratis','envio','envio gratis','bolsas envio','bolsas para recoger','macetas para recoger','pasar por bolsas','pasar por macetas','recoger bolsas','recoger','bolsas a meses','macetas a meses','bolsas con tarjeta','aceptan tarjeta','tarjeta de credito','bolsas en cuernavaca','macetas en cuernavaca','rafia en jiutepec','bolsas en morelos','bolsas en mexico','bolsas en la ciudad','precio de mayoreo','precio','precio de bolsas','apartame bolsas','apartame macetas','apartame','apartanos bolsas','reservame bolsas','encargame bolsas',
  'caja plastica','cajas plasticas','bote plastico','caja de plastico','malla metalica','mallas metalicas','bolsa ecologica','bolsas ecologicas','maceta ecologica','bolsas organicas','bolsa organica','bolsa natural','ecologica','organica',
  'macetas tipo','cajas tipo','bolsas estilo','macetas estilo','bolsa tipo','tipo vivero','bolsas que tengan fuelle','bolsas que tenga fuelle','macetas que tengan plato','bolsas que sean negras','bolsas que sea negra','macetas que sean grandes','maceta grande','bolsas que sean grandes','bolsa grande','bolsas de uso rudo','macetas de uso rudo','uso rudo','bolsas uso rudo',
  'bolsa de bibero','bibero','bolsas bibero','malla sonbra','sonbra','malla sombra','macetta','macettas','bolsaz','rafya','cubetta','cubettas','bolsa bibero',
  'bolsa blanca','bolsas blancas','bolsa verde','bolsas verdes','maceta blanca','macetas blancas','bolsas rojas','bolsa roja','bolsas azules','bolsa azul','bolsas amarillas','bolsa amarilla','bolsas grises','bolsa gris','bolsas cafes','bolsa cafe','bolsas rosas','bolsa rosa','bolsas moradas','bolsas naranjas','blanca','blancas','verde','verdes','roja','azul',
  'lona','lonas','toldo','bolsa','maceta','rafia','caja','malla','cubeta'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log(JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
}finally{s.close();}
