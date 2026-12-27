import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{for(const q of ['do','cerca','noventa por ciento','90 por ciento','bolsa por ciento','macetas por ciento','que productos venden','productos de bolsa','medida de maceta','calibre de malla','tipo de maceta','quiero bolsas de 10','bolsas de 10','comprar 100 bolsas','dame cubetas','se usa','usa','codigo','unidad','que necesito','recomienda','cuantas','bolsa para trasplantar','bolsa para cosechar','malla para cubrir','bolsas blancas','bolsa blanca']){
await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}}finally{s.close();}
