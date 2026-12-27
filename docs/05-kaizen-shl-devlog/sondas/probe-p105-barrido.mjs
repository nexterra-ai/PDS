// P-105 barrido (25 dic 2026 09:06 CST gate, pending=0, elapsed 7200s):
// vocabulario MX no cubierto en P-98..P-103: limpieza (mechudo/diurex),
// empaque (zuncho), envase (balde/tambor/garrafa), vivero (turba/tepojal/
// jardinera/canasto/cesto/huacal), riego piezas (cople/grifo/tapon/
// adaptador), herramienta/seguridad. + menciones y nombres destino.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['mechudo','jalador','diurex','masking','zuncho','balde','tambor','garrafa','tina','palangana','turba','peat','tepojal','tezontle','mantillo','hojarasca','aserrin','viruta','paja','jardinera','tiesto','canasto','cesto','huacal','jaba','cople','grifo','tapon','adaptador','reduccion','niple','rosca','conector','union','final','poliducto','tubo','tuberia','aspersor','nebulizador','microaspersion','fertirriego','nutriente','enraizador','gallinero','alambre','grapa','clavo','tornillo','azadon','pala','carretilla','diablito','escalera','cepillo','escobeta','microfibra','cubrebocas','mascarilla','casco','chaleco','faja','etiqueta','marcador','esquinero','emplayar','geomembrana','liner','estanque','planta','arbol','pino','trapeador','cinta','fleje','cubeta','tambo','garrafon','sustrato','macetas','cesta','caja','conexion','valvula','manguera','malla','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(150);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('menciones',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>[p.code,p.n,p.med,p.unidad,p.d,p.cat].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,''));const c=w=>T.filter(t=>t.includes(w)).length;const words=['mechudo','diurex','zuncho','balde','tambor','garrafa','turba','peat','tepojal','tezontle','jardinera','canasto','cesto','huacal','cople','grifo','tapon','adaptador','conector','final','poliducto','aspersor','nutriente','gallinero','alambre','grapa','pala','carretilla','cepillo','microfibra','casco','etiqueta','geomembrana','trapeador','cinta','fleje','cubeta','tambo','garrafon','sustrato','maceta','cesta','caja','conexion','valvula','manguera','malla','perlita','vermiculita','coco'];return Object.fromEntries(words.map(w=>[w,c(w)]))})()`)));
  console.log('nombres',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>({code:p.code,n:p.n,t:[p.code,p.n,p.d,p.cat].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'')}));const f=w=>T.filter(x=>x.t.includes(w)).slice(0,5).map(x=>x.code+':'+x.n);return Object.fromEntries(['trapeador','cinta','fleje','cubeta','tambo','garrafon','sustrato','maceta','cesta','caja','conexion','conector','final','valvula','manguera','peat','perlita'].map(w=>[w,f(w)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
