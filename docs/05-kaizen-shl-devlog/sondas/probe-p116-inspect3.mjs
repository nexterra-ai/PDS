import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 for(const q of ['9.5','9,5','colgante 9.5','etiqueta 9.5','95']){
  await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(130);
  console.log(q,JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
 console.log(JSON.stringify(await s.ev(`PRODUCTS.filter(p=>['ETIT9-5-ETIT13','MACETA-COLGANTE'].includes(p.code)).map(p=>p.code+'|'+p.n+'|'+p.med)`)));
}finally{s.close();}
