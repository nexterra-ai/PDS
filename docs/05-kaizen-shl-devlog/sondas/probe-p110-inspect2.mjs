// P-110 inspect2: fichas reales en .pcard para anomalias.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
  for(const q of ['contenedor','watering can','can','tape','valve','regadera','negra','maleza']){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(200);
    console.log(JSON.stringify(q),JSON.stringify(await s.ev(`(()=>({c:document.querySelector('.resultcount')?.innerText?.split('·')[0].trim(),cards:[...document.querySelectorAll('.pcard')].slice(0,5).map(e=>e.innerText.replace(/\\s+/g,' ').slice(0,90))}))()`)));}
  console.log('contenedor-nombres',JSON.stringify(await s.ev(`PRODUCTS.filter(p=>[p.code,p.n,p.d,p.cat].join(' ').toLowerCase().includes('contenedor')).map(p=>p.code+':'+p.n)`)));
  console.log('regadera-nombres',JSON.stringify(await s.ev(`PRODUCTS.filter(p=>[p.code,p.n,p.d,p.cat].join(' ').toLowerCase().includes('regadera')).map(p=>p.code+':'+p.n)`)));
  console.log('maleza-nombres',JSON.stringify(await s.ev(`PRODUCTS.filter(p=>[p.code,p.n,p.d,p.cat].join(' ').toLowerCase().includes('maleza')).map(p=>p.code+':'+p.n)`)));
}finally{s.close();}
