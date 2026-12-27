// P-126 inspect: solos (stopword vs frase) y equivalentes exactos.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['cuales','cual','recomiendas','recomiendan','recomienda','recomiendame','sirve','sirven','usa','usar','cuando','marca','marcas','productos','producto','tipo','tipos','medida','medidas','calibre','calibres','cosa','otra','mas','codigo','unidad','ciento','millar','docena','menudeo','suelta','sueltas','pieza','piezas','amarrar','cubrir','cosechar','trasplantar','sembrar','germinar','plantar','what','which','have','you','starting','planting','seedlings','plants','bolsa de siembra','bolsa para planta','maceta para planta','caja de plastico','bolsa de plastico','cubeta de plastico','garrafon de agua','costal de rafia','saco de rafia','tierra de hoja','caja para herramientas','cubeta para agua','bolsa vivero','vitafilm','fleje','costal','sustrato','tierra','charola germinacion','seed tray','nursery','plastic','que tipo de malla','tipo de bolsa','medida de bolsa','calibre de bolsa','como regar','como empacar','como trasplantar','que mas tienen','que otra cosa tienen','bolsas que tienen','cuantas bolsas tienen','cuanto cuestan las bolsas','bolsas en cuernavaca','bolsas cerca de mi','10 bolsas','bolsa 10','25 macetas','maceta 25','2 cubetas','100 rafias','quiero 10 bolsas','dame 5 cubetas','bolsas para vivero','macetas de plastico','garrafon para agua','que bolsas hay','cuales macetas hay','para que es la rafia','para que sirve','como se usa','que sirve para sembrar'];
  for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log(JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
}finally{s.close();}
