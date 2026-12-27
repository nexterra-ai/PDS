// P-102 verificacion: URL por env P102_URL (copia o superficie), regresion incluida.
import { launch } from './probe-cdp.mjs';
const W=process.env.P102_URL||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 const qs=['saran','arpilla','arpillas','mulch','embalaje','cordel','cordeles','bidon','bidones','sombra','costal','acolchado','empaque','rafia','garrafon','abono','playo','bobina','bolsa vivero','500 g','2000 ml','25000 g','noventa por ciento','ochenta por ciento','bolsa10x20','medio','medida','semilla','saco','una bolsa','tierra','macetero','malla sombra 90%','10 por 20','media pulgada','calibre 500','xyzabc123','fumigadora','cintilla','herbicida','lona','pvc','camiseta'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(220);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
 await s.ev(`location.hash='#/'`);await s.sleep(400);
 console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return {'saran':r('saran').slice(0,3),'arpilla':r('arpilla').slice(0,3),'mulch':r('mulch').slice(0,3),'bidon':r('bidon').slice(0,3),'bolsa vivero':r('bolsa vivero').slice(0,3)}})()`)));
 console.log('estado',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
}finally{s.close();}
