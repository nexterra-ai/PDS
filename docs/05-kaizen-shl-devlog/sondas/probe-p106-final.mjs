// P-106 verificacion: URL por env P106_URL (copia o superficie), regresion incluida.
import { launch } from './probe-cdp.mjs';
const W=process.env.P106_URL||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 const qs=['asa','bolsa de asa','mar','pie','rio','te','en','de la','cal','red','sol','sur','sal','maya','mayas','maya sombra','malla','bolsita','bolsitas','macetita','cajita','costalito','cubetita','charolita','mallita','semillita','botecito','casa sombra','casa de sombra','flejar','flejado','botellon','botellones','hule','hules','hule negro','bolsa de hule','perlita','vermiculita','clavo','clave','casa','mechudo','zuncho','pallet','film','saran','abono','bolsa vivero','bolsa','negra','500 g','500g','12 l','2 m','2000 ml','25000 g','noventa por ciento','ochenta por ciento','bolsa10x20','medio','medida','semilla','saco','una bolsa','bolsa para vivero','tierra','macetero','malla sombra 90%','10 por 20','media pulgada','calibre 500','cal 500','kg','cm','bolviv','BOLVIV1020','xyzabc123','mandado','franela','jerga','tunel','camiseta','morral'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(150);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
 await s.ev(`location.hash='#/'`);await s.sleep(400);
 console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return {'maya':r('maya').slice(0,3),'bolsita':r('bolsita').slice(0,3),'casa sombra':r('casa sombra').slice(0,3),'botellon':r('botellon').slice(0,3),'hule':r('hule').slice(0,3),'asa':r('asa').slice(0,3)}})()`)));
 console.log('estado',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
}finally{s.close();}
