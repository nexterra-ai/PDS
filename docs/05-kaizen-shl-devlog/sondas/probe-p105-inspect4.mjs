// P-105 inspect4: tokens internos fuente en buscador.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  for(const q of ['galeria','oculta','ficha','productos','clave','clavo','com','mx','polysur','bolevon','notrofoska','casa','caso','mechudo','zuncho','balde','tambor','canasto','grifo','cople','jardinera','emplayar','escobeta']){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(150);
    console.log(q,JSON.stringify(await s.ev(cnt)));}
  console.log('fuente-valores',JSON.stringify(await s.ev(`(()=>{const c={};PRODUCTS.forEach(p=>{const f=String(p.fuente||'').replace(/clave \\S+/,'clave CODE');c[f]=(c[f]||0)+1});return c})()`)));
}finally{s.close();}
