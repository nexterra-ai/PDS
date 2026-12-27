// P-120 barrido (26 dic 2026 11:06 CST gate, pending=0, elapsed 7200s):
// angulo nuevo: plurales EN de sinonimos ya mapeados en singular,
// numeros compuestos ES en palabra, medidas habladas (diez por veinte),
// fracciones habladas, genero color/material, SKU partido/con guion,
// puntuacion en consulta, plurales ES en -es, diminutivos/aumentativos
// restantes, formas usted/nosotros de verbos mapeados.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['bags','pots','trays','boxes','buckets','hoses','greenhouses','grow bags','nursery bags','plant pots','seed trays','shade nets','plastic bags','containers','connectors','pipes','emitters','drippers','sprayers','brooms','mops','baskets','stools','chairs','tables','wheelbarrows','shovels','hoes','fertilizers','soils','seeds','meshes','straps','tapes',
  'veinticinco cm','veinticinco centimetros','treinta y cinco','quinientos gramos','doscientos gramos','ciento cincuenta','veinte litros','diecinueve litros','diez kilos','veinticinco kilos',
  'diez por veinte','10 por 20','diez x veinte','diez por veinte cm','bolsa diez por veinte','tres cuartos de pulgada','un cuarto de pulgada','tres octavos','media pulgada','tres cuartos',
  'negra','negro','blanca','blanco','roja','rojo','amarilla','amarillo','verde','azul','transparente','plastica','plastico','metalica','metalico','de plastico','bolsa plastica','maceta plastica',
  'bolviv1020','BOLVIV1020','bol viv 1020','bol-viv-1020','bolsa.','¿bolsa?','bolsa!','"bolsa"','bolsa,','malla-sombra','malla_sombra',
  'costales','garrafones','tambos','tarimas','charolas','cubetas','macetas','bolsas','mallas','rafias','tijeras','valvulas','mangueras','goteros','cajas','cestas','bancos','sillas','mesas','carretillas','palas',
  'tijerita','manguerita','valvulita','goterito','cajota','charolota','manguerota','garrafonote','tambote',
  'sembramos','siembran','regamos','riegan','empacamos','empacan','fertilizamos','podamos','cosechamos','trasplantamos','estibamos',
  'centimetros','milimetros','pulgadas','kilos','gramos','litros','metros','bolsa','maceta','malla sombra','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['bags','pots','quinientos gramos','diez por veinte','bolsa plastica','costales'].map(q=>[q,r(q).slice(0,3)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
