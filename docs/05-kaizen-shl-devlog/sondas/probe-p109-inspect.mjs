// P-109 inspect: conteos destino + ClaudIA antes.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
 const qs=['riego','basura','emplaye','vitafilm','trasplante','fertilizante','acolchado','germinacion','caja','pelicula','pelicula invernadero','malla sombra','garrafon','rafia','fleje','bolsa plastico','maceta plastico','agua','agricola','plastico','cosecha','germinar','plantula'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
 await s.ev(`location.hash='#/'`);await s.sleep(400);
 console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return {'shade net':r('shade net').slice(0,3),'pallet wrap':r('pallet wrap').slice(0,3),'stretch wrap':r('stretch wrap').slice(0,3),'garbage bag':r('garbage bag').slice(0,3),'irrigation':r('irrigation').slice(0,3),'greenhouse film':r('greenhouse film').slice(0,3),'trasplantar':r('trasplantar').slice(0,3),'fertilizar':r('fertilizar').slice(0,3),'acolchar':r('acolchar').slice(0,3),'cajon':r('cajon').slice(0,3)}})()`)));
}finally{s.close();}
