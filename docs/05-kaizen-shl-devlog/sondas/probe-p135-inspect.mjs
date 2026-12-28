// P-135 inspect: solos/estrechos antes de parche.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['podrian','pueden','quisiera','interesado','necesitando','inventario','tardan','tiempo','plazo','entregan','mandan','reparto','carry','stock','can i','online','available','hierbas','aromaticas','rosas','citricos','frutales','azucar','frijol','arroz','trapear','trapeador','cochera','estacionamiento','flexometro','metrica','cinta','medicion','esqueje','geotextil','termica','manta','arena','grava','npk','azada','azadon','serrucho','sierra',
  'me podrian cotizar macetas','podrian venderme rafia','pueden venderme bolsas','puede cotizar bolsas','quisiera que me cotizaran macetas','quisiera que me mandaran precio de bolsas','estoy interesado en macetas','interesada en bolsas','ando necesitando rafia','inventario de macetas','tiempo de entrega macetas','plazo de entrega de bolsas','entregan en jiutepec macetas','mandan a cuernavaca bolsas','reparto a domicilio macetas','do you carry pots','do you stock bags','can i buy pots','where can i buy pots','buy pots online','order bags online','pots online','available pots','rafia available','macetas para hierbas aromaticas','sustrato para hierbas','fertilizante para hierbas','bolsas para rosas','costales para frijol','cubetas para trapear','malla sombra para cochera','cinta metrica para medir','esquejes para sembrar','manta termica para invernadero','arena para sustrato','grava para macetas','npk fertilizante','fertilizante npk'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(100);
    console.log(JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
}finally{s.close();}
