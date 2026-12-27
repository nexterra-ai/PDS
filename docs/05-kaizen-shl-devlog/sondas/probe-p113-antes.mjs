// P-113 antes: conteos base candidatos + boilerplate descripcion.
import { launch } from './probe-cdp.mjs';
const W=process.env.P113_URL||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 const qs=['inch','inches','half inch','19 liter','19 liters','500 grams','10 kilograms','kilogram','90 percent','ninety percent','fifty percent','80 percent','ldpe','hdpe','low density','high density','polietileno de baja densidad','polietileno de alta densidad','bolsa para planta','maceta para planta','fibra de coco','barro','barreta','barretas','precio','precios','cotizar','cotiza','publicado','representativa','confirman','catalogo','litros','19 litros','500 g','10 kg','90%','bolsa vivero','maceta','coco','baja densidad','alta densidad','pulgada','1/2 pulgada','gallon','galon','pound','foot','bolsota','tomate','cubeta de 20 litros','bote de 200 litros'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
 console.log('plantillas-d',JSON.stringify(await s.ev(`(()=>{const c={};PRODUCTS.forEach(p=>{const d=String(p.d||'');const k=d.includes('sin precio publicado')?(d.startsWith('Bolsa para vivero')?'bolsa-template':'generica-template'):'custom';c[k]=(c[k]||0)+1});return c})()`)));
 console.log('claudia-antes',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search;if(!f)return 'sin';const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id);return Object.fromEntries(['inch','ldpe','precio','barro','barreta','ninety percent','bolsa para planta','fibra de coco'].map(q=>[q,r(q).slice(0,3)]))})()`)));
}finally{s.close();}
