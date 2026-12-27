// P-107 verificacion: URL por env P107_URL (copia o superficie), regresion incluida.
import { launch } from './probe-cdp.mjs';
const W=process.env.P107_URL||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 const qs=['palet','palets','bandeja','bandejas','adherente','adherentes','poliestireno','barril','barriles','estiba','estibas','esprea','espreas','tarima','charola','vitafilm','unicel','tambo','aspersor','maya','bolsita','casa sombra','botellon','hule','clavo','clave','casa','mechudo','pallet','film','saran','abono','bolsa vivero','bolsa','500 g','2000 ml','noventa por ciento','ochenta por ciento','bolsa10x20','medio','medida','semilla','saco','una bolsa','tierra','macetero','malla sombra 90%','calibre 500','xyzabc123','resistol','silicon','cloro','funda','espuma','cuerda'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(120);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
 await s.ev(`location.hash='#/'`);await s.sleep(400);
 console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return {'palet':r('palet').slice(0,3),'bandeja':r('bandeja').slice(0,3),'adherente':r('adherente').slice(0,3),'poliestireno':r('poliestireno').slice(0,3),'barril':r('barril').slice(0,3),'estiba':r('estiba').slice(0,3),'esprea':r('esprea').slice(0,3)}})()`)));
 console.log('estado',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
}finally{s.close();}
