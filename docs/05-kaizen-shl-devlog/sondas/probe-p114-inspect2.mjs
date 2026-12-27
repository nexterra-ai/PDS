import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['cantidad','minima','cantidad minima','perforacion','presentacion por kilo','presentacion por pieza','m²','metro','rollos'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('plantillas',JSON.stringify(await s.ev(`(()=>{const m={};PRODUCTS.forEach(p=>{const d=(p.d||'').replace(/^[^.]+\\. /,'');m[d]=(m[d]||0)+1});return Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,8)})()`),null,1));
  console.log('metro-nombres',JSON.stringify(await s.ev(`PRODUCTS.filter(p=>[p.code,p.n,p.d,p.med,p.unidad].join(' ').toLowerCase().includes('metro')).map(p=>p.code+':'+p.n+'|'+p.med+'|'+p.unidad)`)));
}finally{s.close();}
