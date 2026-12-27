// P-101 verificacion: URL por env P101_URL (copia o superficie), regresion incluida.
import { launch } from './probe-cdp.mjs';
const W=process.env.P101_URL||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 const qs=['abono','abonos','fertilizante','playo','stretch','bobina','bobinas','rollo','bolsa vivero','500 g','500 gr','2000 ml','25000 g','noventa por ciento','ochenta por ciento','bolsa10x20','medio','medida','semilla','semillero','saco','una bolsa','tierra','macetero','malla sombra 90%','10 por 20','media pulgada','calibre 500','xyzabc123','carton','hule','guantes','galon'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(230);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
 await s.ev(`location.hash='#/'`);await s.sleep(400);
 console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return {'abono':r('abono').slice(0,3),'playo':r('playo').slice(0,3),'bobina':r('bobina').slice(0,3),'bolsa vivero':r('bolsa vivero').slice(0,3)}})()`)));
 console.log('estado',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
}finally{s.close();}
