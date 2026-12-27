// P-109 barrido (25 dic 2026 17:06 CST gate, pending=0, elapsed 7200s):
// angulo nuevo: frases de oficio MX/EN + verbos/agronomia no probados.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['shade net','seed tray','plant pot','drip tape','pallet wrap','stretch wrap','garbage bag','trash bag','watering','irrigation','greenhouse film','plastic film','cinta de goteo','manguera de riego','bolsa para planta','plastico para invernadero','cubierta invernadero','bolsa de basura','guantes','cubo','cajon','cajones','germinar','trasplantar','trasplante','fertilizar','abonar','acolchar','cosechar','sellar','plantula','plantulas','esqueje','injerto','poda','riego por goteo','charola de germinacion','maceta de plastico','cesta de plastico','tarima de plastico','tambo de plastico','garrafon de agua','rafia agricola','fleje plastico','malla para sombra','sustrato para germinar','bolsa negra','bolsa vivero','invernadero','germinacion','acolchado','empaque','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('menciones',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>[p.code,p.n,p.med,p.unidad,p.d,p.cat].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,''));const c=w=>T.filter(t=>t.includes(w)).length;const words=['basura','guante','cubo','cajon','germinar','trasplant','fertiliz','abonar','acolchar','cosech','sellar','plantula','esqueje','injerto','cinta','goteo','riego','cubierta','pelicula','invernadero','bolsa','maceta','charola','cesta','tarima','tambo','garrafon','rafia','fleje','malla','sombra','sustrato','germinacion','acolchado','empaque','vitafilm','emplaye','stretch','poda','fertilizante','plastico','vivero'];return Object.fromEntries(words.map(w=>[w,c(w)]))})()`)));
  console.log('nombres',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>({code:p.code,n:p.n,t:[p.code,p.n,p.d,p.cat].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'')}));const f=w=>T.filter(x=>x.t.includes(w)).slice(0,4).map(x=>x.code+':'+x.n);return Object.fromEntries(['basura','cinta','cubierta','pelicula','plantula','trasplant','poda','vitafilm','emplaye','germinacion'].map(w=>[w,f(w)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
