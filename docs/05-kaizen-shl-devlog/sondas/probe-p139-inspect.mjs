import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 const qs=['reembolso','deposito','anticipo','apartado','liquidar','contado','efectivo','debito','oxxo','spei','bancaria','formas','metodos','garantia','devoluciones','cash','bank','payment','terms','methods','credit','invoice','warranty','return','policy','refund','horario','atencion','ubicacion','ubicados','whatsapp','numero','catalogo','pdf','opening','hours','located','send','platano','pina','nopal','cebolla','papa','zanahoria','brocoli','espinaca','lavanda','romero','aspersora','fumigadora','mochila','pasto','horca','indian','aceptan','pago','tarjeta','credito','factura','bolsas pago','pago bolsas','bolsas efectivo','macetas contra reembolso','macetas pago al contado','rafia formas de pago','pots cash on delivery','pots invoice','macetas para platano','sustrato para nopal','bolsas para nopal','tijeras de pasto','tijera para pasto'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(90);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
}finally{s.close();}
