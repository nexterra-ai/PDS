// P-119 barrido (26 dic 2026 09:06 CST gate, pending=0, elapsed 7200s):
// angulo nuevo: verbos conjugados y sustantivos de accion ES, gerundios/
// sustantivos EN, adjetivos de tamano variantes (mediana/chiquita/pequena/
// enorme/mini/medium), diminutivo plural, aumentativo, planta/flor,
// tijera, peat moss/turba/composta, seedling/pruning, perforada,
// reforzada/resistente/reutilizable, kit/juego, granel, nonwoven, urea.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['siembro','siembra','plantacion','trasplanto','fertilizo','abono la tierra','podo','cosecho','empaco','estibo','riego','cultivo','planting','sowing','pruning','harvesting','transplanting','fertilizing','packing','seedling','seedlings','sapling','compost','peat moss','peat','turba','composta','perlite','vermiculite','mediana','mediano','medium','chiquita','chiquito','pequena','pequeno','enorme','mini','bolsitas','macetitas','cubetitas','charolitas','bolsota','macetota','cubetota','costalote','planta','plantas','flor','flores','tijera','tijeras','tijera de poda','perforada','perforado','perforaciones','reforzada','reforzado','resistente','reutilizable','desechable','kit','juego','set','a granel','granel','nonwoven','tela no tejida','urea','perfil','canal','germinacion','trasplante','poda','cosecha','empaque','tarima','sustrato','fertilizante','charola','bolsa','maceta','grande','chica','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('menciones',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>[p.code,p.n,p.med,p.unidad,p.d,p.cat,p.mat,p.color].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,''));const c=w=>T.filter(t=>t.includes(w)).length;const words=['siembra','plantacion','tijera','turba','composta','peat','perforad','reforzad','resistente','reutilizable','desechable','kit','juego','granel','nonwoven','urea','mediana','pequena','flor','planta'];return Object.fromEntries(words.map(w=>[w,c(w)]))})()`)));
  console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['siembra','seedling','mediana','bolsitas','planta','tijera de poda'].map(q=>[q,r(q).slice(0,3)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
