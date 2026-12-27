// P-109 verificacion: URL por env P109_URL (copia o superficie), regresion incluida.
import { launch } from './probe-cdp.mjs';
const W=process.env.P109_URL||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 const qs=['shade net','pallet wrap','stretch wrap','garbage bag','trash bag','greenhouse film','garrafon de agua','rafia agricola','fleje plastico','irrigation','watering','trasplantar','fertilizar','abonar','acolchar','cosechar','germinar','sustrato para germinar','cajon','cajones','malla sombra','vitafilm','basura','pelicula invernadero','garrafon','rafia','fleje','riego','trasplante','fertilizante','acolchado','cosecha','germinacion','caja','greenhouse','shade cloth','grow bag','tray','bag','hose','seed','mesh','cubrebocas','palet','bandeja','maya','bolsita','casa sombra','clavo','clave','casa','mechudo','pallet','film','saran','abono','bolsa vivero','500 g','2000 ml','noventa por ciento','ochenta por ciento','bolsa10x20','medio','medida','semilla','saco','una bolsa','tierra','macetero','malla sombra 90%','calibre 500','xyzabc123','drip tape','cinta de goteo','guantes','esqueje'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
 await s.ev(`location.hash='#/'`);await s.sleep(400);
 console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return {'shade net':r('shade net').slice(0,3),'pallet wrap':r('pallet wrap').slice(0,3),'garbage bag':r('garbage bag').slice(0,3),'irrigation':r('irrigation').slice(0,3),'greenhouse film':r('greenhouse film').slice(0,3),'trasplantar':r('trasplantar').slice(0,3),'fertilizar':r('fertilizar').slice(0,3),'acolchar':r('acolchar').slice(0,3),'cajon':r('cajon').slice(0,3)}})()`)));
 console.log('estado',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
}finally{s.close();}
