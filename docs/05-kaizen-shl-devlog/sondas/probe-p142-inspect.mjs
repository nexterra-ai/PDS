import { launch } from '../probe-cdp.mjs';
const qs=['revendedor bolsas','vendedor bolsas','re bolsas','paso a recoger bolsas','a recoger bolsas','recoger bolsas','paso bolsas','a bolsas','re recoger bolsas','revendedores bolsas','ser distribuidor bolsas','distribuidor bolsas'];
let s=await launch('file:///home/hatch/workspace/polietilenos-del-sur/p142-work/website-index.html');
try{for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(160);console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}}finally{s.close();}
