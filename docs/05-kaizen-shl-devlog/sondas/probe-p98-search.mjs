// P-98 busquedas antes/despues: P98_W=url website. Solo tienda resultcount.
import { launch } from './probe-cdp.mjs';
const W=process.env.P98_W||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const QS=['semillero','semilleros','almacigo','saco','sacos','costal','una bolsa','dos bolsas','bolsas','un kilo','uno kilo','dos kilos','una maceta','tres macetas','capas','tres capas','noventa por ciento','ochenta por ciento','bolsa10x20','medio','medida','semilla','tierra','macetero','500 gramos','25 kilos','malla sombra 90%','charola 200','un litro','medio kilo','bolsa 10x20','macetas'];
let s=await launch(W);
try{for(const q of QS){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(260);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}}
finally{s.close();}
