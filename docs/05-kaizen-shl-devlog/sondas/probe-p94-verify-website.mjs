import { launch } from './probe-cdp.mjs';
const base='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const queries=[
 // P-94a: número/unidad en palabra
 'noventa por ciento','90%','ochenta por ciento','80%','cincuenta por ciento','50%',
 '500 gramos','500g','25 cms','25cm','25 kilos','25kg','2 pulgadas','1/2 pulgada','1/2',
 'un litro','litros','100 metros','100m',
 // pegados x
 'bolsa10x20','10x20bolsa','bolsa 10x20',
 // medio != medida
 'medio','media','medida','medidas','medio kilo','kilo',
 // vocabulario
 'semilla','semillas','tierra','tierrasustrato','macetero','sustrato',
 // regresión aprobada
 'bolsa','vivero','bolsavivero','mallasombra','90 por ciento','10por20','calibre500','MALLA90','90 %','x','5','xyzabc','por ciento',''
];
const s=await launch(base+'#/tienda'); const {ev,sleep}=s;
try{ await sleep(800);
 for(const q of queries){
  await ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`); await sleep(200);
  const n=(await ev(`document.querySelector('.resultcount')?.innerText||null`))?.split('·')[0].trim();
  const cl=await ev(`window.ClaudIA?window.ClaudIA.search(${JSON.stringify(q)},8).length:null`);
  console.log(JSON.stringify({q,n,claudia:cl}));
 }
 // filtro Material: opciones visibles con placeholder?
 await ev(`location.hash='#/tienda'`); await sleep(400);
 console.log('material',JSON.stringify(await ev(`(()=>{const els=[...document.querySelectorAll('select,option,[class*=filter] option')].map(e=>e.innerText?.trim()).filter(Boolean);return els.filter(t=>/material|confirmar/i.test(t)).slice(0,20)})()`)));
 console.log('bodyPorConfirmar',JSON.stringify(await ev(`(document.body.innerText.match(/Por confirmar/g)||[]).length`)));
 // quickbar móvil: texto y partición
 console.log('quickbar',JSON.stringify(await ev(`[...document.querySelectorAll('a,button')].filter(e=>/7Q/.test(e.innerText||'')).map(e=>({t:e.innerText.trim(),h:e.getBoundingClientRect().height,w:e.getBoundingClientRect().width})).slice(0,6)`)));
 console.log('meta',JSON.stringify({skip:await ev(`!!document.querySelector('#skipLink')`),ox:await ev(`document.documentElement.scrollWidth-innerWidth`),errors:await ev(`window.__errors`),opened:await ev(`window.__opened`),title:await ev(`document.title`)}));
} finally{s.close();}
