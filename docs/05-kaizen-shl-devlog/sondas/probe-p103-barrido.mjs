// P-103 barrido (25 dic 2026 07:06 CST gate, pending=0, elapsed 7200s):
// vocabulario MX no cubierto: vivero/sustrato, envase/caja, limpieza/hogar,
// invernadero/riego piezas, empaque film. + menciones reales en catalogo.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['composta','compost','humus','lombricomposta','estiercol','coco','fibra','corteza','plantula','estaca','injerto','contenedor','recipiente','bote','caja','reja','canasta','tarima','pallet','tinaco','tanque','cisterna','manguera','gotero','cinta','hilo','ixtle','cincho','cintillo','funda','manga','pelicula','film','vitafilm','burbuja','unicel','espuma','machete','coa','pico','barreta','escoba','recogedor','trapeador','jerga','franela','detergente','jabon','cloro','desinfectante','bota','sombrero','gorra','overol','bomba','filtro','llave','conexion','codo','adaptador','reductor','tapon','ventilador','extractor','calefactor','termometro','medidor','raschel','antiafido','antitrips','agribon','cubierta','flotante','charola','maceton','bolsa papel','papel','kraft','celofan','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(180);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('menciones',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>[p.code,p.n,p.med,p.unidad,p.d,p.cat].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,''));const c=w=>T.filter(t=>t.includes(w)).length;const words=['composta','humus','estiercol','coco','fibra','corteza','plantula','estaca','contenedor','recipiente','bote','caja','reja','canasta','tarima','pallet','tinaco','tanque','manguera','gotero','cinta','hilo','cincho','funda','manga','pelicula','film','vitafilm','burbuja','unicel','machete','escoba','trapeador','jerga','detergente','jabon','cloro','bomba','filtro','llave','conexion','codo','ventilador','extractor','termometro','raschel','antiafido','agribon','cubierta','charola','maceta','papel','kraft','celofan','envase','garrafon','tambo','cubeta','stretch','emplaye','fleje','rafia','sustrato','germinacion','fertilizante'];return Object.fromEntries(words.map(w=>[w,c(w)]))})()`)));
  // nombres reales detras de destinos candidatos
  console.log('nombres',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>({code:p.code,n:p.n,t:[p.code,p.n,p.d,p.cat].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'')}));const f=w=>T.filter(x=>x.t.includes(w)).slice(0,4).map(x=>x.code+':'+x.n);return Object.fromEntries(['coco','fibra','contenedor','caja','reja','manguera','cinta','film','vitafilm','charola','papel','bomba','filtro','raschel','cubierta'].map(w=>[w,f(w)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  const tabs=await s.ev(`[...new Set([...document.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href')).filter(h=>/^#[a-z]+$/.test(h)))]`);
  console.log('ops-tabs',JSON.stringify(tabs));
  for(const r of tabs){await s.ev(`location.hash=${JSON.stringify(r)}`);await s.sleep(350);
    console.log('ops',r,JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));}
}finally{s.close();}
