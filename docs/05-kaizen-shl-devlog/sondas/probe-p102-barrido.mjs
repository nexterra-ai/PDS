// P-102 barrido (25 dic 2026 05:06 CST gate, pending=0, elapsed 7200s):
// angulos no cubiertos: vocabulario MX riego/envase/empaque/herramienta,
// genero de color, agroquimicos; ops busqueda con/sin acento.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['saran','arpilla','emplaye','cintilla','turba','peat','perlita','vermiculita','bidon','cubeta','tambo','garrafa','botella','frasco','etiqueta','alambre','grapa','tijeras','navaja','pala','azadon','rastrillo','fumigadora','aspersora','herbicida','insecticida','fungicida','plaguicida','enraizador','lona','toldo','agrotextil','mulch','acolchado','plastico','polietileno','basura','camiseta','fleje','selladora','bascula','nebulizador','microaspersor','valvula','tubo','pvc','cordel','red','tela','bolsa negra','bolsa negro','negra','negro','blanca','blanco','transparente','envase','empaque','embalaje','riego','invernadero','huerto','jardin','sustrato','costal','malla sombra','aspersor','goteo','fertilizante','rollo','stretch','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(200);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('menciones',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>[p.code,p.n,p.med,p.unidad,p.d,p.cat].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,''));const c=w=>T.filter(t=>t.includes(w)).length;return Object.fromEntries(['saran','arpilla','emplaye','cintilla','turba','peat','perlita','vermiculita','bidon','cubeta','tambo','garrafa','botella','frasco','etiqueta','alambre','grapa','tijera','navaja','pala','azadon','rastrillo','fumig','aspersor','herbicida','insecticida','fungicida','plaguicida','enraiz','lona','toldo','agrotextil','mulch','acolchado','plastico','polietileno','basura','camiseta','fleje','selladora','bascula','nebuliz','microaspersor','valvula','tubo','pvc','cordel','red','tela','negra','negro','blanca','blanco','transparente','envase','empaque','embalaje','riego','invernadero','huerto','jardin','sombra','malla'].map(w=>[w,c(w)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  // ops: busquedas visibles por pestaña con y sin acento
  const tabs=await s.ev(`[...new Set([...document.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href')).filter(h=>/^#[a-z]+$/.test(h)))]`);
  console.log('ops-tabs',JSON.stringify(tabs));
  for(const r of tabs){await s.ev(`location.hash=${JSON.stringify(r)}`);await s.sleep(400);
    console.log('ops',r,JSON.stringify(await s.ev(`(()=>{const inp=[...document.querySelectorAll('input[type="search"],input:not([type])')].filter(e=>e.offsetParent);return{ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,inputs:inp.map(e=>e.placeholder||e.getAttribute('aria-label')||'').slice(0,4)}})()`)));}
}finally{s.close();}
