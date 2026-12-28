// P-139 barrido (gate 27 dic 2026 23:06 CST, pending=0, elapsed 7200s):
// angulo nuevo: formas de pago/apartado (contra reembolso, deposito,
// anticipo, apartado, liquidar, pago al contado, tarjeta de credito/
// debito, oxxo, spei, transferencia bancaria; cash on delivery, bank
// transfer, payment terms/methods, invoice, warranty, return policy);
// contacto/horario tras producto (a que hora abren/cierran, donde estan
// ubicados, tienen whatsapp, numero de whatsapp, mandame catalogo pdf,
// lista de precios pdf; opening hours, where are you located, whatsapp
// number, send catalog); destino cultivo nuevo (platano, pina, nopal,
// cebolla, papa, zanahoria, brocoli, espinaca, lavanda, romero);
// sinonimos (aspersora de mochila, fumigadora de mochila, tijeras para
// pasto, rastrillo de jardin, horca).
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=[
  'bolsas contra reembolso','pago contra reembolso bolsas','aceptan deposito bolsas','pago con deposito bolsas','bolsas con anticipo','anticipo bolsas','apartado de bolsas','bolsas en apartado','liquidar al entregar bolsas','pago al contado bolsas','bolsas pago en efectivo','aceptan tarjeta de credito bolsas','tarjeta de debito bolsas','pago en oxxo bolsas','pago por spei bolsas','transferencia bancaria bolsas','como puedo pagar bolsas','formas de pago bolsas','metodos de pago bolsas','necesito factura bolsas','me facturan bolsas','bolsas con garantia','garantia de bolsas','devoluciones bolsas','cambios y devoluciones bolsas',
  'cash on delivery bags','bank transfer bags','payment terms bags','payment methods bags','do you accept credit card bags','credit card bags','invoice bags','warranty bags','return policy bags','refund bags',
  'a que hora abren bolsas','horario de atencion bolsas','donde estan ubicados bolsas','ubicacion de la tienda bolsas','tienen whatsapp bolsas','numero de whatsapp bolsas','mandame catalogo bolsas','catalogo pdf bolsas','lista de precios pdf bolsas','opening hours bags','where are you located bags','whatsapp number bags','send me catalog bags','price list pdf bags',
  'macetas para platano','macetas para pina','macetas para nopal','sustrato para cebolla','fertilizante para papa','macetas para zanahoria','macetas para brocoli','tierra para espinaca','macetas para lavanda','macetas para romero','bolsas para platano',
  'aspersora de mochila','fumigadora de mochila','mochila aspersora','tijeras para pasto','rastrillo de jardin','horca','aspersor','tijeras','rastrillo',
  'bolsa','maceta','rafia','malla sombra','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['bolsas contra reembolso','cash on delivery bags','macetas para platano','aspersora de mochila','formas de pago bolsas'].map(q=>[q,r(q).slice(0,3)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
