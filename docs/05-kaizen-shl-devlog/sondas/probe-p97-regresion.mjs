import { launch } from './probe-cdp.mjs';
const W=process.env.P97_W||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O=process.env.P97_O||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const Q=`({ox:document.documentElement.scrollWidth-innerWidth,h1:document.querySelector('h1')?.innerText?.slice(0,50),
 broken:[...document.images].filter(i=>i.complete&&i.naturalWidth===0).length,errors:window.__errors,opened:window.__opened})`;
let s=await launch(W);
try{for(const r of ['#/','#/tienda','#/catalogo-maestro','#/diagnostico','#/cotizador','#/contacto','#/grupo','#/nosotros','#/guias','#/perfil/jardin-en-casa','#/perfil/vivero-comercial','#/categoria/bolsa-vivero','#/categoria/malla-raschel','#/categoria/acolchados-polysur','#/ruta-que-no-existe']){
 await s.ev(`location.hash=${JSON.stringify(r)}`);await s.sleep(400);
 console.log('web',r,JSON.stringify(await s.ev(Q)));}}finally{s.close();}
s=await launch(O);
try{for(const r of ['#ops','#crm','#erp','#ue','#saas','#gobierno']){
 await s.ev(`location.hash=${JSON.stringify(r)}`);await s.sleep(500);
 console.log('ops',r,JSON.stringify(await s.ev(Q)));}}finally{s.close();}
