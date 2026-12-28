import { launch } from '../probe-cdp.mjs';
const W = process.env.P141_URL || 'file:///home/hatch/workspace/polietilenos-del-sur/p141-work/website-index.html';
const qs = [
 // ficha tecnica / asesoria / sin compromiso
 'ficha tecnica bolsas','ficha tecnica de bolsas','hoja tecnica bolsas','especificaciones bolsas','especificaciones de bolsas','manual bolsas','instrucciones bolsas','modo de uso bolsas','como usar bolsas','asesoria bolsas','cotizacion sin compromiso bolsas','sin compromiso bolsas','bolsas ficha tecnica','bolsas sin compromiso','technical data sheet bags','spec sheet bags','data sheet bags',
 // envio express / mismo dia / free shipping
 'envio express bolsas','entrega express bolsas','bolsas envio express','entrega el mismo dia bolsas','bolsas mismo dia','entrega en 24 horas bolsas','bolsas 24 horas','bolsas 48 horas','free shipping bags','fast shipping bags','bags free shipping','ready to ship bags','same day delivery bags','express delivery bags',
 // precio neto/final/descuento EN / credito dias
 'precio neto bolsas','precio final bolsas','bolsas precio neto','discount bags','bulk discount bags','wholesale discount bags','credito a 30 dias bolsas','bolsas a credito 30 dias','pago en parcialidades bolsas','factura inmediata bolsas','bolsas factura inmediata','precio con descuento bolsas',
 // sucursal / tienda fisica / direccion / como llegar
 'sucursal bolsas','bolsas en sucursal','tienda fisica bolsas','direccion bolsas','como llegar bolsas','bolsas direccion','donde queda la tienda bolsas','physical store bags','store address bags','directions bags',
 // contraentrega pegado / vale / efectivo variantes
 'bolsas contraentrega','contraentrega bolsas','pago en efectivo bolsas','bolsas pago en efectivo','aceptan vale bolsas',
 // destino cultivos nuevos
 'maceta para jitomate','sustrato para jitomate','bolsa para jitomate','maceta para durazno','sustrato para pera','fertilizante para manzana','bolsa para uva','maceta para higo','sustrato para granada','fertilizante para olivo','bolsa para cereza','maceta para frambuesa','sustrato para zarzamora','bolsa para ejote','maceta para apio','fertilizante para perejil','sustrato para maracuya','bolsa para kiwi','maceta para nogal','jitomate','durazno','uva','higo','olivo',
 // uso residuos/compost/hojas
 'bolsas para hojas','bolsas para compost','bolsas para residuos','bolsas para desechos','bolsas para basura de jardin','maceta para plantas de interior','sustrato para plantas de interior','charola para semillas','bolsas para residuos organicos',
 // sinonimos producto restantes
 'tela mosquitera','mosquitera','malla antiinsectos','malla antiafido','sombra para invernadero','cubierta para invernadero','plastico para invernadero','bolsa para injerto','cinta de injertar','tijeras de jardin','herramientas de jardin','kit de jardin','set de herramientas',
 // extras P-141
 'ficha tecnica','hoja tecnica','manual','instrucciones','asesoria','sin compromiso','data sheet','mismo dia','24 horas','free','fast','ready','final','fisica','llegar','store','contraentrega','pera','manzana','cereza','apio','perejil','kiwi','nogal','hojas','compost','desechos','injerto','injertar','kit','set','cinta','cinta para injerto','bolsa para basura','bolsas para residuos','herramientas','macetas para jitomate','bolsas para jitomate','free shipping pots','ficha tecnica macetas','envio express macetas','precio neto macetas','contraentrega macetas',
 // solos / estrechos / regresion
 'express','ficha','tecnica','especificaciones','asesoria','compromiso','sucursal','direccion','discount','neto','parcialidades','mosquitera','invernadero','bolsas','macetas','rafia','malla sombra','bolsas negras','10 bolsas','noventa por ciento','por pieza','clavo','casa','calibre quinientos bolsas','growbag','media sombra','musgo','costo de flete bolsas','bolsas sobre pedido','mecate rafia','contra reembolso bolsas','pedido minimo bolsas'
];
let s = await launch(W);
try {
  for (const q of qs) {
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);
    await s.sleep(160);
    console.log(JSON.stringify(q), JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim() || document.body.innerText.slice(0,80)`)));
  }
  await s.ev(`location.hash='#/'`); await s.sleep(400);
  console.log('claudia', JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return {'ficha tecnica bolsas':r('ficha tecnica bolsas'),'free shipping bags':r('free shipping bags'),'maceta para jitomate':r('maceta para jitomate'),'bolsas':r('bolsas').slice(0,3)}})()`)));
  console.log('estado', JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
} finally { s.close(); }
