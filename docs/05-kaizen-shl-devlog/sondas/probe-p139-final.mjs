// P-139 verificacion: URL por env P139_URL (copia o superficie), regresion incluida.
import { launch } from './probe-cdp.mjs';
const W=process.env.P139_URL||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 const qs=[
 // pago/apartado ES
 'bolsas contra reembolso','pago contra reembolso bolsas','contra reembolso bolsas','reembolso','aceptan deposito bolsas','pago con deposito bolsas','deposito bolsas','bolsas deposito','deposito','bolsas con anticipo','anticipo bolsas','anticipo','apartado de bolsas','bolsas en apartado','apartado','liquidar al entregar bolsas','liquidar','pago al contado bolsas','macetas pago al contado','contado','tarjeta de debito bolsas','debito','pago en oxxo bolsas','oxxo','pago por spei bolsas','spei','transferencia bancaria bolsas','bancaria','formas de pago bolsas','rafia formas de pago','formas','metodos de pago bolsas','metodos','garantia de bolsas','garantia','devoluciones bolsas','cambios y devoluciones bolsas','devoluciones',
 'bolsas pago en efectivo','aceptan tarjeta de credito bolsas','como puedo pagar bolsas','necesito factura bolsas','me facturan bolsas','bolsas con garantia','efectivo','credito','factura',
 // pago EN
 'cash on delivery bags','pots cash on delivery','cash','bank transfer bags','bank','payment terms bags','terms','payment methods bags','methods','payment','do you accept credit card bags','credit card bags','credit','invoice bags','pots invoice','bags invoice','invoice','warranty bags','warranty','return policy bags','return','policy','refund bags','refund',
 // contacto/horario
 'a que hora abren bolsas','horario de atencion bolsas','horario','atencion','donde estan ubicados bolsas','ubicacion de la tienda bolsas','ubicacion','tienen whatsapp bolsas','numero de whatsapp bolsas','whatsapp bolsas','bolsas whatsapp','whatsapp','numero','mandame catalogo bolsas','catalogo pdf bolsas','lista de precios pdf bolsas','bolsas pdf','catalogo','pdf',
 'opening hours bags','opening','hours','where are you located bags','located','whatsapp number bags','send me catalog bags','send catalog bags','price list pdf bags','send',
 // destino cultivo nuevo
 'macetas para platano','macetas para pina','macetas para nopal','sustrato para cebolla','fertilizante para papa','macetas para zanahoria','macetas para brocoli','tierra para espinaca','macetas para lavanda','macetas para romero','bolsas para platano','sustrato para nopal','bolsas para nopal','platano','pina','nopal','cebolla','papa','zanahoria','brocoli','espinaca','lavanda','romero','macetas para cafe','macetas para aguacate',
 // sinonimos
 'aspersora de mochila','fumigadora de mochila','mochila aspersora','aspersora','fumigadora','mochila','indian','tijeras para pasto','tijeras de pasto','tijera para pasto','pasto','tijeras','rastrillo de jardin','rastrillo','horca',
 // regresion P-138 y anteriores
 'pedido minimo bolsas','moq bags','sigue disponible bolsas','is this still available bags','bote con pedal','please quote bags','price for bags','macetas para menta','malla para coche','pulverizador','costo de bolsas','how much do bags cost','macetas para tomates','media sombra','musgo','growbag','10 bolsas','noventa por ciento','por pieza','19 litros','500 gramos','clavo','casa','calibre quinientos bolsas','bolsa','maceta','rafia','caja','cubeta','xyzabc123','de la','en'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(90);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
 await s.ev(`location.hash='#/'`);await s.sleep(400);
 console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['bolsas contra reembolso','cash on delivery bags','macetas para platano','aspersora de mochila','formas de pago bolsas'].map(q=>[q,r(q).slice(0,3)]))})()`)));
 console.log('estado',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
}finally{s.close();}
