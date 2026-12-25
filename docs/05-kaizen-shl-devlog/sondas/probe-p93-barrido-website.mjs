import { launch } from './probe-cdp.mjs';
const base='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const queries=[
 // número en palabra vs dígito
 'noventa por ciento','90 por ciento','ochenta por ciento','80%','cincuenta por ciento','50%',
 'diez por veinte','10 por 20','bolsa diez','bolsa 10','calibre quinientos','calibre 500','calibre500',
 // vocabulario / sinónimos
 'tierra','sustrato','tierra sustrato','tierrasustrato','abono','fertilizante','semilla','semillas',
 'planta','plantas','riego por goteo','goteo','aspersor','aspersores',
 // acentos / eñe / plurales
 'plástico','plastico','plásticos','macetas','bolsas','mallas','invernaderos','charolas','germinación','germinacion',
 // medidas y unidades
 '25 cm','25cm','25 cms','2 pulgadas','2pulgadas','media pulgada','1/2 pulgada','medio kilo','500 gramos','500g','500 g','25 kg','25kg','25 kilos',
 // pegados / separadores nuevos
 'bolsa-vivero','bolsa/vivero','bolsa_vivero','malla sombra 90','malla90','sombra90','bolsa10x20','bolsa 10x20',
 // regresión aprobada
 'bolsa','vivero','bolsavivero','90%','90 %','10por20','xyzabc','x','5',''
];
const s=await launch(base+'#/tienda'); const {ev,sleep}=s;
try{ await sleep(800);
 for(const q of queries){
  await ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`); await sleep(220);
  const n=(await ev(`document.querySelector('.resultcount')?.innerText||null`))?.split('·')[0].trim();
  const cl=await ev(`window.ClaudIA?window.ClaudIA.search(${JSON.stringify(q)},8).length:null`);
  console.log(JSON.stringify({q,n,claudia:cl}));
 }
 console.log('meta',JSON.stringify({skip:await ev(`!!document.querySelector('#skipLink')`),ox:await ev(`document.documentElement.scrollWidth-innerWidth`),errors:await ev(`window.__errors`),opened:await ev(`window.__opened`)}));
} finally{s.close();}
