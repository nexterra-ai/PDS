// P-108 verificacion: URL por env P108_URL (copia o superficie), regresion incluida.
import { launch } from './probe-cdp.mjs';
const W=process.env.P108_URL||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 const qs=['greenhouse','greenhouses','shade','shade cloth','grow bag','grow bags','pot','pots','tray','trays','box','boxes','bag','bags','bucket','buckets','hose','hoses','drip','sprinkler','sprinklers','fertilizer','soil','seed','seeds','nursery','mesh','strap','straps','aspersion','microaspersion','cubrebocas','empacar','podar','regar','sembrar','invernadero','sombra','maceta','charola','caja','bolsa','cubeta','manguera','goteo','aspersor','fertilizante','sustrato','germinacion','vivero','malla','fleje','palet','bandeja','maya','bolsita','casa sombra','clavo','clave','casa','mechudo','pallet','film','saran','abono','bolsa vivero','500 g','2000 ml','noventa por ciento','ochenta por ciento','bolsa10x20','medio','medida','semilla','saco','una bolsa','tierra','macetero','malla sombra 90%','calibre 500','xyzabc123','wrap','net','tina','estaca','letrero'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
 await s.ev(`location.hash='#/'`);await s.sleep(400);
 console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return {'greenhouse':r('greenhouse').slice(0,3),'shade cloth':r('shade cloth').slice(0,3),'grow bag':r('grow bag').slice(0,3),'tray':r('tray').slice(0,3),'bag':r('bag').slice(0,3),'hose':r('hose').slice(0,3),'seed':r('seed').slice(0,3),'mesh':r('mesh').slice(0,3),'cubrebocas':r('cubrebocas').slice(0,3)}})()`)));
 console.log('estado',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
}finally{s.close();}
