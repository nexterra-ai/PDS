import { launch } from '../probe-cdp.mjs';
const W = process.env.P147_URL || 'file:///home/hatch/workspace/polietilenos-del-sur/p147-work/website-index.html';
const qs = [
 // cotizacion formal / RFQ
 'solicitud de cotizacion bolsas','request for quote bags','rfq bags','quotation for bags','quote request bags','cotizacion formal bolsas','presupuesto formal bolsas','propuesta comercial bolsas','licitacion bolsas','concurso de precios bolsas',
 // cobertura / envio nacional
 'envio a todo mexico bolsas','cobertura nacional bolsas','entrega en toda la republica bolsas','envios a toda la republica bolsas','bolsas con envio nacional','shipping nationwide bags','nationwide delivery bags',
 // bolsa evento / regalo
 'bolsa para dulces','bolsa para regalos','bolsa para fiesta','bolsa para cumpleanos','bolsa para boda','bolsa para xv anos','bolsa para bautizo','bolsa para joyeria','bolsa para ropa','bolsa para zapatos','gift bags','party bags','candy bags',
 // malla usos obra / deporte
 'malla para estacionamiento','malla para cancha','malla para construccion','malla para andamio','malla para obra','malla para privacidad','malla para cerco','malla para proteccion','safety net','construction net','privacy screen',
 // costal obra
 'costal para arena','costal para cemento','costal para escombro','costal para tierra','costal para grava','sand bags','sandbags',
 // volumen / granel / MOQ
 'descuento por volumen bolsas','precio por volumen bolsas','compra por volumen bolsas','pedido minimo bolsas','compra minima bolsas','minimum order bags','moq bags','bolsas a granel','venta a granel bolsas','bolsas por kilo','venta por kilo bolsas','bulk discount bags','volume discount bags',
 // charola / semillero EN-ES
 'charola para plantulas','charola para semilleros','charola para esquejes','seed starter kit','seed starting kit','germination kit',
 // maceta planta / lugar extra
 'maceta para suculentas','maceta para hierbas','maceta para aromaticas','maceta para cocina','maceta para ventana','maceta para pasillo','succulent pots','herb pots',
 // solos / estrechos / regresion
 'rfq','licitacion','granel','kilo','dulces','fiesta','cancha','arena','cemento','bolsas','macetas','rafia','malla sombra','bolsas negras','10 bolsas','noventa por ciento','por pieza','clavo','bolsa biodegradable','trash bags','maceta para balcon','constancia de situacion fiscal bolsas','bolsa para farmacia','compostable bags','plazo de pago bolsas','bolsa para mandado','propagation tray','muestra bolsas','cintilla de riego','bolsa camiseta','venta al mayoreo bolsas'
];
let s = await launch(W);
try {
  for (const q of qs) {
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);
    await s.sleep(140);
    console.log(JSON.stringify(q), JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim() || document.body.innerText.slice(0,80)`)));
  }
  await s.ev(`location.hash='#/'`); await s.sleep(400);
  console.log('claudia', JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return {'rfq bags':r('rfq bags'),'bolsa para dulces':r('bolsa para dulces'),'bolsas':r('bolsas').slice(0,3)}})()`)));
  console.log('estado', JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
} finally { s.close(); }
