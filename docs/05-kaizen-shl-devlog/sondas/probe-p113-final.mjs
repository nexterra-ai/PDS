// P-113 verificacion: URL por env P113_URL (copia o superficie), regresion incluida.
import { launch } from './probe-cdp.mjs';
const W=process.env.P113_URL||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 const qs=['inch','inches','half inch','19 liter','19 liters','500 grams','10 kilograms','kilogram','90 percent','ninety percent','fifty percent','80 percent','ldpe','hdpe','low density','high density','polietileno de baja densidad','polietileno de alta densidad','bolsa para planta','maceta para planta','fibra de coco','barro','barreta','barretas','precio','precios','cotizar','cotiza','publicado','representativa','confirman','catalogo','litros','19 litros','500 g','10 kg','90%','bolsa vivero','maceta','coco','baja densidad','alta densidad','pulgada','1/2 pulgada','gallon','galon','pound','foot','bolsota','tomate','cubeta de 20 litros','bote de 200 litros','white','clear','green','red','polyethylene','plastic bag','plant pot','basket','wheelbarrow','trash can','bolsa de siembra','green grass','black','watering can','potting soil','sprayer','tape','shade net','greenhouse','grow bag','bag','hose','seed','mesh','maya','bolsita','casa sombra','clavo','clave','casa','mechudo','pallet','film','saran','abono','2000 ml','noventa por ciento','ochenta por ciento','bolsa10x20','medio','medida','semilla','saco','una bolsa','tierra','macetero','malla sombra 90%','calibre 500','xyzabc123','perforacion','kilo','bolsa','malla sombra'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
 await s.ev(`location.hash='#/'`);await s.sleep(400);
 console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['inch','half inch','ldpe','hdpe','precio','barro','barreta','ninety percent','90 percent','bolsa para planta','maceta para planta','fibra de coco','white','basket'].map(q=>[q,r(q).slice(0,3)]))})()`)));
 console.log('estado',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
}finally{s.close();}
