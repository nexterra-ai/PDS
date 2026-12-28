// P-138 inspect: solos/estrechos que el parche no debe romper.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 const qs=['minimo','minima','unitario','volumen','intereses','meses','moq','minimum','order','unit','pricing','bulk','wholesale','shipping','lead','delivery','ship','sigue','aun','disponible','still','this','cafe','pepino','calabaza','sandia','arandano','girasoles','margaritas','geranios','aguacate','pedal','jalador','pistola','riego','mosquitera','mosquitero','precio','costo','envio','domicilio','descuento','pedido','compra','bolsas a meses','precio por volumen','shipping cost','bolsas por volumen','macetas para suculentas','macetas para orquideas','bolsas para basura','bote con tapa','bote','tijeras','poda'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(90);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
}finally{s.close();}
