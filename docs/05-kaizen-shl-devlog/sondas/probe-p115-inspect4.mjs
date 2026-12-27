import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
 for(const q of ['plant bag','plant bags','bolsa planta','500gramos','19litros','bolsa 500 gramos']){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
}finally{s.close();}
