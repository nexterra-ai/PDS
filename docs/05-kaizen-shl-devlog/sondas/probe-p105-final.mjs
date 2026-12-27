// P-105 verificacion: URL por env P105_URL (copia o superficie), regresion incluida.
import { launch } from './probe-cdp.mjs';
const W=process.env.P105_URL||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 const qs=['clavo','clavos','clave','bota','botas','bote','plato','plata','pala','palo','gotero','gotera','mango','manga','casa','caso','suelo','suela','carga','cargo','galeria','oculta','ficha','com','mx','polysur','bolevon','mechudo','mechudos','zuncho','balde','tambor','canasto','grifo','cople','emplayar','trapeador','fleje','cubeta','tambo','cesta','valvula','conector','emplaye','hogar','pallet','film','maceton','canasta','llave','saran','arpilla','mulch','embalaje','cordel','bidon','abono','playo','bobina','bolsa vivero','bolsa','negra','negro','500 g','2000 ml','25000 g','noventa por ciento','ochenta por ciento','bolsa10x20','medio','medida','semilla','saco','una bolsa','tierra','macetero','malla sombra 90%','10 por 20','media pulgada','calibre 500','xyzabc123','humus','tinaco','cincho','reja','papel','bomba','agribon'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(150);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
 await s.ev(`location.hash='#/'`);await s.sleep(400);
 console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return {'clavo':r('clavo').slice(0,3),'mechudo':r('mechudo').slice(0,3),'zuncho':r('zuncho').slice(0,3),'balde':r('balde').slice(0,3),'casa':r('casa').slice(0,3)}})()`)));
 console.log('estado',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
}finally{s.close();}
