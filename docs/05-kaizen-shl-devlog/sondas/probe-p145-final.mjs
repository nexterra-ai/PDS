import { launch } from '../probe-cdp.mjs';
const W = process.env.P145_URL || 'file:///home/hatch/workspace/polietilenos-del-sur/p145-work/website-index.html';
const qs = [
 // pago / plazo / credito / meses
 'pago en efectivo bolsas','pago a 30 dias bolsas','credito a 30 dias bolsas','plazo de pago bolsas','meses sin intereses bolsas','bolsas a meses sin intereses','pago con cheque bolsas','deposito en ventanilla bolsas','transferencia bancaria bolsas','pago anticipado bolsas','anticipo bolsas','enganche bolsas',
 'payment terms bags','net 30 bags','credit terms bags','lead time bags','delivery time bags','minimum order quantity bags','moq bags',
 // entrega / sucursal / ubicacion con producto
 'entrega a domicilio bolsas','recoleccion en sucursal bolsas','sucursal bolsas','direccion de la tienda bolsas','como llegar bolsas','ubicacion bolsas','tienda fisica bolsas','punto de venta bolsas','recoger en tienda bolsas','envio por paqueteria bolsas',
 // a medida / personalizado / logo
 'bolsas a la medida','medidas especiales bolsas','bolsas con logo impreso','serigrafia bolsas','impresion de logo bolsas','bolsas personalizadas con logo','diseno personalizado bolsas','hecho a medida bolsas',
 'custom size bags','printed logo bags','custom printed bags',
 // bolsa uso destino
 'bolsa para mandado','bolsa para mercado','bolsa para el super','bolsa para residuos','bolsa para desechos','bolsa para basura organica','bolsa para basura inorganica','bolsa para ropa sucia','bolsa para comida','bolsa para alimentos','bolsa de polipropileno','costal de polipropileno','bolsa para temporada de lluvias','bolsa para invierno','maceta para temporada de calor',
 // charola / propagacion EN
 'propagation tray','cell tray','plug tray','flat tray','seedling pots','nursery bags','grower pots','landscape staples','ground staples','shade sail','weed fabric',
 // destino cultivos restantes
 'maceta para jengibre','sustrato para curcuma','bolsa para pitahaya','maceta para lichi','sustrato para tamarindo','bolsa para tejocote','maceta para capulin','sustrato para chayote','bolsa para calabaza','maceta para melon','sustrato para berenjena','bolsa para ejote','maceta para haba','sustrato para chicharo','bolsa para garbanzo','maceta para soya','sustrato para trigo','bolsa para avena','maceta para sorgo','sustrato para arroz','bolsa para algodon','maceta para yuca','sustrato para jicama','bolsa para rabano','maceta para betabel','sustrato para acelga','bolsa para coliflor','maceta para repollo','sustrato para tuna','bolsa para nanche',
 // solos / estrechos / regresion P-144 y anteriores
 'efectivo','credito','sucursal','serigrafia','mandado','residuos','propagation','jengibre','pitahaya','bolsas','macetas','rafia','malla sombra','bolsas negras','10 bolsas','noventa por ciento','por pieza','clavo','casa','calibre quinientos bolsas','growbag','media sombra','musgo','muestra bolsas','pickup bags','cintilla de riego','maceta para nopal','bolsa camiseta','licitacion bolsas','rfc bolsas','bolsa para naranja','ficha tecnica bolsas','contraentrega bolsas','costo de flete bolsas','mecate rafia','pedido minimo bolsas','venta al mayoreo bolsas','cual me conviene bolsas','bolsa de asa','cinta de goteo','maceta de terracota'
];
let s = await launch(W);
try {
  for (const q of qs) {
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);
    await s.sleep(140);
    console.log(JSON.stringify(q), JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim() || document.body.innerText.slice(0,80)`)));
  }
  await s.ev(`location.hash='#/'`); await s.sleep(400);
  console.log('claudia', JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return {'pago a 30 dias bolsas':r('pago a 30 dias bolsas'),'bolsa para mandado':r('bolsa para mandado'),'bolsas':r('bolsas').slice(0,3)}})()`)));
  console.log('estado', JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
} finally { s.close(); }
