// P-102 inspect: nombres reales detras de cada destino candidato
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
  for(const w of ['sombra','costal','goteo','manguera','aspersor','acolchado','rafia','empaque','envase','tubo','garrafa','tambo','cubeta']){
    console.log(w, JSON.stringify(await s.ev(`PRODUCTS.filter(p=>[p.code,p.n,p.d,p.cat].join(' ').toLowerCase().includes(${JSON.stringify(w)})).slice(0,8).map(p=>p.code+' | '+p.n)`)));
  }
  const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
  for(const q of ['sombra','garrafa','tambo','cubeta','aspersora','aspersor']){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(200);
    console.log('search',q,JSON.stringify(await s.ev(cnt)),
      JSON.stringify(await s.ev(`[...document.querySelectorAll('a[href*="#/producto/"]')].slice(0,6).map(a=>a.getAttribute('href'))`)));}
}finally{s.close();}
