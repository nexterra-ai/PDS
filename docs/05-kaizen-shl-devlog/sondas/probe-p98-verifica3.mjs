// P-98 verificacion 3: clearf render, numeros en palabra, galon en catalogo.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
  await s.ev(`location.hash='#/tienda'`);await s.sleep(600);
  console.log('clearf-render',JSON.stringify(await s.ev(`(()=>{const b=document.querySelector('.clearf');const cs=getComputedStyle(b);
    const range=document.createRange();range.selectNodeContents(b);const rr=range.getBoundingClientRect();
    return {textIndent:cs.textIndent,overflow:cs.overflow,whiteSpace:cs.whiteSpace,lineHeight:cs.lineHeight,
    rangeW:Math.round(rr.width),rangeH:Math.round(rr.height),scrollW:b.scrollWidth,clientW:b.clientWidth,
    parent:b.parentElement.className,parentH:Math.round(b.parentElement.getBoundingClientRect().height)}})()`)));
  for(const q of ['uno kilo','dos kilos','tres kilos','un litro','una bolsa','dos bolsas','galones','garrafon','garrafón','tambo 200','200 litros']){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(280);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
}finally{s.close();}
