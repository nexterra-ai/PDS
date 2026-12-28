// P-132 inspect: estrechos de color/plantacion/calibre antes de parchear.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=[];
  for(const p of ['cubeta','caja','bote','garrafon','rafia','charola','costal','malla','bolsa','maceta'])
    for(const c of ['negra','negro','blanca','blanco','verde','roja','rojo','azul','amarilla','amarillo','gris','cafe','rosa','morada','naranja','transparente'])
      qs.push(p+' '+c);
  qs.push('bolsas plasticas','plasticas bolsas','bolsa plastica','plantacion','cultivo','maceta cultivo','bolsa plantacion','charola de cultivo','quinientos','calibre quinientos','quinientos bolsas','white','green','shade cloth green','green malla sombra','malla sombra verde','bolsas de 1 kilo','rafia de 1 kilo','rafia 1 kilo','bolsas 1 kilo','paquete de macetas','bulto de macetas','ciento de macetas','caja de macetas','bolsas por paquete de 100','salen','quien','alguien','proveedor','distribuidora','mayoristas','anticipo','hoy mismo','disponibles','granel bolsas','bolsas granel','individuales','denme','mandenme','grow bag','seed tray','shade cloth','supplier','manufacturer','white bag','white bags','black pots','green pots');
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(80);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
}finally{s.close();}
