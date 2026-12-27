// P-99 verificacion: URL por env P99_URL (copia o superficie), regresion incluida.
import { launch } from './probe-cdp.mjs';
const W=process.env.P99_URL||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 const qs=['1 kg','1 kilo','un kilo','1000 g','0.5 kg','500 g','500 gr','500gr','2.5 kg','2500 g','10 kg','10000 g','25 kg','25000 g','1000 ml','1 l','0.5 l','500 ml','2000 ml','2 l','100 cm','1 m','200 cm','2 m','3 kg','1.5 kg','bolsa','bolsa vivero','noventa por ciento','ochenta por ciento','bolsa10x20','medio','medida','semilla','semillero','saco','una bolsa','tierra','macetero','malla sombra 90%','xyzabc123','carton','hule'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(230);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
 await s.ev(`location.hash='#/'`);await s.sleep(400);
 console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return {'1 kg':r('1 kg'),'1000 ml':r('1000 ml'),'bolsa vivero':r('bolsa vivero').slice(0,3)}})()`)));
 console.log('estado',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
}finally{s.close();}
