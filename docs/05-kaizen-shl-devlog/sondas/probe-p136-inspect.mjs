// P-136 inspect: solos/estrechos antes de parchear.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['costo','costo de macetas','costo de rafia','cual es el costo','consigo','conseguir','a la venta','agradecere','quedo atento','saludos cordiales','presupuestame','presupuesto','cost','price','want','looking','need','tomates','chiles','lechuga','hortalizas','verduras','maiz','aguacate','azotea','pergola','patio','terraza','pala','pala de jardin','diablo','carga','basura organica','organica','i need bags','looking for bags','how much are bags','what is the price','do bags cost'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(100);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
}finally{s.close();}
