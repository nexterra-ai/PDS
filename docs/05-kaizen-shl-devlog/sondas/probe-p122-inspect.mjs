// P-122 inspect: equivalentes separados y palabras de intencion solas.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['germinacion','riego','empaque','fertilizante','poda','cosecha','trasplante','tarima','acolchado','trapeador','grande','chica','jardin','maceta','manguera','regadera','aspersor','tubo','pala','carretilla','azadon','grapa','alambre','banco','escoba','garrafon','caja','cajon','conector','fleje','acero','metal','hola','buenas','tardes','dias','noches','favor','gracias','disculpe','interesa','gustaria','cotiza','cotizas','pasame','dame','informacion','disponible','disponibles','existencia','stock','disponibilidad','mayor','menor','garden','cultivo','vivero','invernadero'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  // fichas de mayor / garden / metal para decidir destino
  for(const q of ['mayor','garden','metal','acero']){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(200);
    console.log('cards',q,JSON.stringify(await s.ev(`[...document.querySelectorAll('a[href*="#/producto/"], .card, article')].slice(0,8).map(e=>e.innerText?.split('\\n').slice(0,2).join(' | '))`)));}
}finally{s.close();}
