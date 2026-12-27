import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 const qs=['500 g','500 gramos','500 gr','500 grs','500gr','1 kg','1000 g','1.5 kg','1500 g','0.5 kg','500 g','2.5 kg','2500 g','3 kg','3000 g','5 kg','5000 g','10 kg','10000 g','25 kg','25000 g','1 l','1 litro','1000 ml','500 ml','0.5 l','2 l','2000 ml','1 m','100 cm','2 m','200 cm','1 pulgada','2.54 cm','carton','caja carton','hule','nylon','rollo hule','plastico negro','bolsa hule'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(240);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`({c:document.querySelector('.resultcount')?.innerText?.split('·')[0].trim(),first:[...document.querySelectorAll('.card .sku, .card code')].slice(0,3).map(e=>e.innerText)})`)));}
 // ClaudIA espejo
 console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search||window.claudiaSearch; return typeof f})()`)));
}finally{s.close();}
