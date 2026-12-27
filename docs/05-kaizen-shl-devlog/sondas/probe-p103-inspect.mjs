import { launch } from '/home/hatch/workspace/polietilenos-del-sur/probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 console.log(JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>({code:p.code,n:p.n,t:[p.code,p.n,p.d,p.cat].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'')}));const f=w=>T.filter(x=>x.t.includes(w)).map(x=>x.code+':'+x.n);return Object.fromEntries(['composta','tarima','vitafilm','fleje','caja industrial','pelicula'].map(w=>[w,f(w)]))})()`),null,1));
 for(const q of ['contenedor','macetas','tarima','vitafilm','composta','pelicula']){
  await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(250);
  console.log(q, JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)),
   JSON.stringify(await s.ev(`[...document.querySelectorAll('h3,h2')].slice(0,6).map(e=>e.innerText.trim()).filter(Boolean)`)));}
}finally{s.close();}
