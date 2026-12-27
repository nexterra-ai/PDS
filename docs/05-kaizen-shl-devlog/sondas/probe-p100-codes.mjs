import { launch } from './probe-cdp.mjs';
const W=process.env.P100_URL||'file:///home/hatch/workspace/polietilenos-del-sur/p100-work/website-index.html';
let s=await launch(W);
try{
 for(const q of ['0.5 kg','0.5 l','10000 g','25000 g','2000 ml','200 cm','1 kg','1000 ml','100 cm']){
  await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`); await s.sleep(350);
  console.log(q, JSON.stringify(await s.ev(`[...document.querySelectorAll('a[href^="#/producto/"]')].map(a=>a.getAttribute('href').slice(11)).filter((v,i,a)=>a.indexOf(v)===i).slice(0,8)`)));
 }
}finally{s.close();}
