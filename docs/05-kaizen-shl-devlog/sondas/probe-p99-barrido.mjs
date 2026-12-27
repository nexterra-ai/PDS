// P-99 barrido (25 dic 2026 00:36 CST gate, pending=2, elapsed 7200s): angulos nuevos
// reflow 320px, equivalencias/sinonimos busqueda, hash invalido, query hostil/larga, inputs ops.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  for(const q of ['1 kg','1000 gramos','1000g','1000 g','2 kg','2000 gramos','1 kilo','un kilo','medio kilo','500 gr','500grs','cubeta','cubetas','tambo','caja','cajas','cartón','carton','hule','nylon','nailon','polietileno','plástico','plastico','negra','bolsa negra','invernadero','charola germinación','charola germinacion','semillero','saco','una bolsa','noventa por ciento','bolsa vivero','xyzabc123']){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(260);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  // query hostil / larga / emoji
  for(const q of ['<script>alert(1)</script>','bolsa '.repeat(60),'🌱 bolsa','bolsa"','\\','%','&q=maceta']){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(300);
    console.log('hostil',JSON.stringify(q.slice(0,30)),JSON.stringify(await s.ev(`({c:${cnt},err:window.__errors,ox:document.documentElement.scrollWidth-innerWidth,opened:window.__opened})`)));}
  // hash invalido / producto inexistente
  for(const h of ['#/producto/NOEXISTE123','#/ruta-que-no-existe','#/tienda?q=bolsa&filtro=zzz','#/guia/noexiste']){
    await s.ev(`location.hash=${JSON.stringify(h)}`);await s.sleep(420);
    console.log('hash',h,JSON.stringify(await s.ev(`({h1:document.querySelector('h1')?.innerText?.slice(0,60),len:document.body.innerText.length,err:window.__errors})`)));}
  // reflow 320
  await s.send('Emulation.setDeviceMetricsOverride',{width:320,height:700,deviceScaleFactor:2,mobile:true});
  for(const r of ['#/','#/tienda','#/diagnostico','#/cotizador','#/contacto']){
    await s.ev(`location.hash=${JSON.stringify(r)}`);await s.sleep(450);
    console.log('web320',r,JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,h1:document.querySelector('h1')?.innerText?.slice(0,40),err:window.__errors})`)));}
}finally{s.close();}
s=await launch(O);
try{
  await s.send('Emulation.setDeviceMetricsOverride',{width:320,height:700,deviceScaleFactor:2,mobile:true});
  const tabs=await s.ev(`[...new Set([...document.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href')).filter(h=>/^#[a-z]+$/.test(h)))]`);
  for(const r of tabs){await s.ev(`location.hash=${JSON.stringify(r)}`);await s.sleep(450);
    console.log('ops320',r,JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors})`)));}
  await s.send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:2,mobile:true});
  // inputs numericos: min/step/negativos en calculadoras (solo lectura de atributos + valor extremo sin guardar)
  console.log('ops-numinputs',JSON.stringify(await s.ev(`[...document.querySelectorAll('input[type=number]')].slice(0,40).map(i=>({id:i.id,min:i.min,max:i.max,step:i.step}))`)));
  // hash invalido ops
  await s.ev(`location.hash='#noexiste'`);await s.sleep(450);
  console.log('ops-hash-invalido',JSON.stringify(await s.ev(`({h1:document.querySelector('h1')?.innerText?.slice(0,50),len:document.body.innerText.length,err:window.__errors,hash:location.hash})`)));
}finally{s.close();}
