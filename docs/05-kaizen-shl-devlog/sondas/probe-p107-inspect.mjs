import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['palet','tarima','charola','vitafilm','unicel','rafia','tambo','garrafon','navaja','aspersor','poliburbuja','burbuja','hilo','cinta'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(120);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('nombres',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>({code:p.code,n:p.n,t:[p.code,p.n,p.d,p.cat].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'')}));const f=w=>T.filter(x=>x.t.includes(w)).slice(0,6).map(x=>x.code+':'+x.n);return Object.fromEntries(['palet','tarima','vitafilm','unicel','rafia','tambo','garrafon','navaja','aspersor','poliburbuja'].map(w=>[w,f(w)]))})()`)));
}finally{s.close();}
