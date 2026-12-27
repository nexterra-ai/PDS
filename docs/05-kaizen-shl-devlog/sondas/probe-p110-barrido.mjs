// P-110 barrido (25 dic 2026 19:06 CST gate, pending=0, elapsed 7200s):
// angulo nuevo: sustrato/hidroponia/limpieza/hogar EN+MX y frases canonicas no probadas.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['potting soil','ground cover','weed barrier','landscape fabric','coco coir','peat moss','watering can','sprayer','broom','mop','dustpan','tape','twine','netting','compost','perlite','vermiculite','hydroponic','hydroponics','container','jug','bottle','valve','connector','fitting','pipe','tubing','emitter','dripper','mister','fogger','black plastic','plastic sheeting','tierra de hoja','tierra negra','tierra para maceta','fibra de coco','agrolita','composta','enraizador','fungicida','insecticida','plaga','malla antigranizo','granizo','helada','cortaviento','tutor','tutoreo','amarre','alambre','grapa','clip','gancho','recogedor','escoba','fibra','bolsa para basura','costal de rafia','saco de rafia','carpa','silla','mesa','banco','banquito','batea','palangana','jarra','vaso','cuchara','contenedor','hidroponia','riego hidroponico','sustrato de coco','perlita','vermiculita','coco','hoja','negra','basura','rafia','costal','escobas','trapeador','cubeta','gotero','nebulizador','valvula','conector','manguera','tubo','sustrato','fertilizante','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('menciones',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>[p.code,p.n,p.med,p.unidad,p.d,p.cat].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,''));const c=w=>T.filter(t=>t.includes(w)).length;const words=['coco','perlita','vermiculita','composta','enraiz','fungicida','insecticida','plaga','granizo','helada','tutor','alambre','grapa','clip','gancho','recogedor','escoba','fibra','carpa','silla','mesa','banco','batea','palangana','jarra','vaso','cuchara','contenedor','hidropon','gotero','nebuliz','valvula','conector','tubo','basura','rafia','costal','trapeador','cubeta','sustrato','acolchado','malla','hoja','negro','negra','plastico','empaque','cinta','hilo','riego','aspersor','microaspersor','garrafon','bote','caja','cesta'];return Object.fromEntries(words.map(w=>[w,c(w)]))})()`)));
  console.log('nombres',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>({code:p.code,n:p.n,t:[p.code,p.n,p.d,p.cat].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'')}));const f=w=>T.filter(x=>x.t.includes(w)).slice(0,4).map(x=>x.code+':'+x.n);return Object.fromEntries(['coco','perlita','composta','escoba','recogedor','contenedor','hidropon','gotero','tutor','clip','cinta','hilo','acolchado'].map(w=>[w,f(w)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
