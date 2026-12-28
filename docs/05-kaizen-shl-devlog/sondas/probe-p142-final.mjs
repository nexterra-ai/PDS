import { launch } from '../probe-cdp.mjs';
const W = process.env.P142_URL || 'file:///home/hatch/workspace/polietilenos-del-sur/p142-work/website-index.html';
const qs = [
 // muestra / sample
 'muestra bolsas','muestras bolsas','muestra gratis bolsas','bolsas muestra','bolsas de muestra','sample bags','free sample bags','bags sample','quiero una muestra de bolsas','mandan muestras bolsas',
 // revendedor / distribuidor / punto de venta / sucursales
 'revendedor bolsas','distribuidor bolsas','distribuidor autorizado bolsas','punto de venta bolsas','sucursales bolsas','bolsas revendedor','bolsas distribuidor','quiero ser distribuidor bolsas','venta a revendedores bolsas','precio revendedor bolsas','wholesale distributor bags','reseller bags','dealer bags',
 // recogida / pickup
 'recogida en tienda bolsas','recoger en tienda bolsas','bolsas recogida','pickup bags','store pickup bags','click and collect bags','bolsas pickup','recogida bolsas','paso a recoger bolsas',
 // cupon / promo code
 'cupon bolsas','cupon de descuento bolsas','codigo de descuento bolsas','promo code bags','coupon bags','bolsas cupon','tienen cupon bolsas',
 // garantia / devolucion / cambios
 'garantia bolsas','devolucion bolsas','cambios bolsas','bolsas con garantia','politica de devolucion bolsas','aceptan devoluciones bolsas','warranty bags','returns bags','return policy bags','bolsas garantia',
 // destino cultivos nuevos
 'maceta para aguacate','sustrato para aguacate','bolsa para aguacate','maceta para mango','sustrato para papaya','fertilizante para limon','bolsa para naranja','maceta para toronja','sustrato para sandia','bolsa para melon','maceta para calabaza','sustrato para zanahoria','bolsa para cebolla','maceta para ajo','sustrato para papa','bolsa para camote','maceta para betabel','sustrato para rabano','bolsa para espinaca','maceta para acelga','sustrato para col','bolsa para brocoli','maceta para coliflor','fertilizante para elote','bolsa para frijol','maceta para girasol','sustrato para clavel','bolsa para crisantemo','maceta para gerbera','sustrato para tulipan','aguacate','mango','papaya','limon','sandia','zanahoria','cebolla','girasol',
 // sinonimos riego / producto
 'cintilla de riego','cinta de riego','gotero','goteros para riego','aspersor','aspersores','nebulizador','regadera','valvula','conector de riego','filtro de riego','bomba de agua','manguera de riego','tubo de riego','drip tape','drip emitters','sprinkler','watering can',
 // extras / plurales / residuales
 'macetas para aguacate','bolsas para aguacate','muestra macetas','sample pots','pickup macetas','cupon macetas','garantia macetas','revendedor macetas',
 // solos / estrechos / regresion
 'muestra','sample','revendedor','distribuidor','pickup','cupon','coupon','garantia','devolucion','cambios','warranty','returns','cintilla','gotero','aspersor','regadera','valvula','manguera','bolsas','macetas','rafia','malla sombra','bolsas negras','10 bolsas','noventa por ciento','por pieza','clavo','casa','calibre quinientos bolsas','growbag','media sombra','musgo','ficha tecnica bolsas','free shipping bags','contraentrega bolsas','maceta para jitomate','costo de flete bolsas','bolsas sobre pedido','mecate rafia','contra reembolso bolsas','pedido minimo bolsas'
];
let s = await launch(W);
try {
  for (const q of qs) {
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);
    await s.sleep(160);
    console.log(JSON.stringify(q), JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim() || document.body.innerText.slice(0,80)`)));
  }
  await s.ev(`location.hash='#/'`); await s.sleep(400);
  console.log('claudia', JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return {'muestra bolsas':r('muestra bolsas'),'pickup bags':r('pickup bags'),'maceta para aguacate':r('maceta para aguacate'),'bolsas':r('bolsas').slice(0,3)}})()`)));
  console.log('estado', JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
} finally { s.close(); }
