// P-116 barrido (26 dic 2026 05:06 CST gate, pending=0, elapsed 7200s):
// angulo nuevo: plurales EN, genero/numero ES, numero ES ante unidad,
// abreviaturas solas (cm/mm/kg/ml), por X, docena/bulto/paquete,
// gerundios, adjetivos EN tamano/forma, decimal con coma, medio/un litro.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['bags','pots','trays','boxes','buckets','hoses','seed trays','grow bags','negras','blancos','blancas','verdes','azules','transparentes','bolsas negras','mallas','charolas','cubetas','macetas','diez kilos','cinco kilos','veinte litros','un litro','medio litro','dos litros','cien gramos','mil gramos','quinientos gramos','cm','mm','kg','ml','g','l','m','por rollo','por bulto','por caja','por costal','por paquete','por docena','docena','bulto','paquete','regando','sembrando','germinando','large','small','big','thick','thin','round','square','long','short','heavy','bolsa grande','bolsa chica','1,5 litros','1.5 litros','10 x 20','10 x 20 cm','de 10x20','bolsa de 10x20','bolsa','maceta','charola','caja','cubeta','manguera','negro','verde','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('menciones',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>[p.code,p.n,p.med,p.unidad,p.d,p.cat,p.mat,p.color].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,''));const c=w=>T.filter(t=>t.includes(w)).length;const words=['docena','bulto','paquete','rollo','costal','grande','chica','redonda','cuadrada','larga','corta','grueso','delgado','pesado','ligero'];return Object.fromEntries(words.map(w=>[w,c(w)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
