// P-98 verificacion 2: clearf visible?, tierra negra en catalogo?, mas sinonimos/unidades.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
  await s.ev(`location.hash='#/tienda'`);await s.sleep(600);
  console.log('clearf-style',JSON.stringify(await s.ev(`(()=>{const b=document.querySelector('.clearf');const cs=getComputedStyle(b);const r=b.getBoundingClientRect();
    return {innerText:b.innerText,textContent:b.textContent,fs:cs.fontSize,color:cs.color,bg:cs.backgroundColor,w:Math.round(r.width),h:Math.round(r.height),visibility:cs.visibility,opacity:cs.opacity}})()`)));
  for(const q of ['costal','saco','paca','docena','galon','galón','19 litros','cubeta','kit','juego','par','2kg','5kg','25kg','25 kilos','medio kilo','cuarto de kilo','semilla','almacigo','almácigo','germinacion','charola 200','charola 128']){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(280);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
}finally{s.close();}
