// P-103 verificacion: URL por env P103_URL (copia o superficie), regresion incluida.
import { launch } from './probe-cdp.mjs';
const W=process.env.P103_URL||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 const qs=['pallet','pallets','film','maceton','macetones','canasta','canastas','llave','llaves','tarima','vitafilm','macetas','cesta','valvula','saran','arpilla','mulch','embalaje','cordel','bidon','abono','playo','bobina','bolsa vivero','500 g','2000 ml','25000 g','noventa por ciento','ochenta por ciento','bolsa10x20','medio','medida','semilla','saco','una bolsa','tierra','macetero','malla sombra 90%','10 por 20','media pulgada','calibre 500','xyzabc123','humus','tinaco','cincho','reja','papel','bomba','agribon'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(200);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
 await s.ev(`location.hash='#/'`);await s.sleep(400);
 console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return {'pallet':r('pallet').slice(0,3),'film':r('film').slice(0,3),'maceton':r('maceton').slice(0,3),'canasta':r('canasta').slice(0,3),'llave':r('llave').slice(0,3)}})()`)));
 console.log('estado',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
}finally{s.close();}
