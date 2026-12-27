// P-125 inspect: equivalentes separados y solos (stopword vs frase).
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['tienda','hora','abren','how','to','malla jardin','bolsa para planta','maceta flores','caja herramientas','cubeta mezcla','cubeta agua','garrafon agua','bolsa plantas','plantas','cultivo','planta'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
}finally{s.close();}
