// P-107 barrido (25 dic 2026 13:06 CST gate, pending=0, elapsed 7200s):
// angulo nuevo: vocab MX empaque/limpieza/riego/sustrato/hogar no probado.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['diurex','cinta canela','cinta transparente','masking','resistol','silicon','silicona','pegamento','cutter','navaja','exacto','tijeras','ixtle','cuerda','lazo','hilo','mosquitero','red','turba','peat moss','fibra de coco','corteza','aserrin','viruta','urea','gallinaza','estiercol','composta','veneno','trampa','burbuja','unicel','poliestireno','espuma','esponja','corrugado','palet','estiba','flejadora','grapa','adherente','porron','barril','cunete','bandeja','funda','sobre','esprea','boquilla','difusor','regadera','tuberia','tubo','cloro','detergente','jabon','pinol','fibra','jalador','vaso','plato','cuchara','servilleta','papel higienico','toalla','cinta','sellador','hule espuma','bolsa','malla','sombra','maceta','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(120);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('menciones',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>[p.code,p.n,p.med,p.unidad,p.d,p.cat].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,''));const c=w=>T.filter(t=>t.includes(w)).length;const words=['diurex','canela','masking','resistol','silicon','pegamento','cutter','navaja','exacto','tijera','ixtle','cuerda','lazo','hilo','mosquitero','turba','peat','coco','corteza','aserrin','viruta','urea','gallinaza','estiercol','composta','veneno','trampa','burbuja','unicel','poliestireno','espuma','esponja','corrugado','palet','estiba','flejadora','grapa','adherente','porron','barril','cunete','bandeja','funda','sobre','esprea','boquilla','difusor','regadera','tuberia','cloro','detergente','jabon','pinol','jalador','vaso','cuchara','servilleta','higienico','toalla','cinta','sellador','fibra','red '];return Object.fromEntries(words.map(w=>[w,c(w)]))})()`)));
  console.log('nombres',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>({code:p.code,n:p.n,t:[p.code,p.n,p.d,p.cat].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'')}));const f=w=>T.filter(x=>x.t.includes(w)).slice(0,4).map(x=>x.code+':'+x.n);return Object.fromEntries(['cinta','silicon','pegamento','tijera','hilo','turba','coco','composta','burbuja','espuma','esponja','bandeja','funda','regadera','cloro','jabon','vaso','toalla','fibra','grapa','adherente'].map(w=>[w,f(w)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
