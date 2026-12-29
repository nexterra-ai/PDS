import { launch } from '../probe-cdp.mjs';
const W = process.env.P148_URL || 'file:///home/hatch/workspace/polietilenos-del-sur/p148-work/website-index.html';
const qs = [
 // comercial B2B: marco/alianza/afiliados/maquila
 'contrato marco bolsas','acuerdo comercial bolsas','condiciones comerciales bolsas','terminos de venta bolsas','politicas de venta bolsas','precios vigentes bolsas','precio actualizado bolsas','catalogo actualizado bolsas','alianza comercial bolsas','socio comercial bolsas','red de distribuidores bolsas','programa de afiliados bolsas','dropshipping bolsas','marca blanca bolsas','marca privada bolsas','maquila bolsas','white label bags','private label bags','affiliate program bags','oem bags',
 // servicio / respuesta / garantia
 'atencion personalizada bolsas','respuesta inmediata bolsas','asesoria gratuita bolsas','garantia de satisfaccion bolsas','satisfaccion garantizada bolsas','money back guarantee bags','customer service bags','sales rep bags','account manager bags','loyalty program bags','referral program bags','payment options bags','financing bags','installments bags','returns and exchanges bags',
 // logistica programada
 'entrega programada bolsas','entregas programadas bolsas','envio programado bolsas','ruta de entrega bolsas','recoleccion a domicilio bolsas','logistica inversa bolsas','scheduled delivery bags',
 // bolsa destino nuevo
 'bolsa para mascotas','bolsa para perro','bolsa para gato','bolsa para documentos','bolsa para archivo','bolsa para libros','bolsa para juguetes','bolsa para deporte','bolsa para gimnasio','bolsa para viaje','bolsa para equipaje','bolsa para herramientas','bolsa para pintura','dog waste bags','pet waste bags','grocery bags','produce bags','travel bags','gym bags','reusable shopping bags',
 // malla destino nuevo
 'malla para gallinero','malla para corral','malla para jaula','malla para mascotas','malla para balcon','malla para mosquitos','malla para enredaderas','malla para huerto','malla para plantas',
 // costal / maceta / charola / sustrato destino nuevo
 'costal para fertilizante','costal para semillas','costal para alimento','costal para croquetas','costal para ropa','costal para mudanza',
 'maceta para escritorio','maceta para sala','maceta para comedor','maceta para recamara','maceta para bano','maceta para entrada','maceta para restaurante','maceta para hotel',
 'charola para microgreens','charola para germinados','charola para brotes','charola para forraje','charola para hidroponia',
 'sustrato para hongos','sustrato para setas','sustrato para microgreens','fertilizante para plantas de interior','fertilizante para arboles frutales',
 // solos / estrechos / regresion
 'maquila','dropshipping','mascotas','gallinero','microgreens','bolsas','macetas','rafia','malla sombra','bolsas negras','10 bolsas','noventa por ciento','por pieza','clavo','bolsa biodegradable','trash bags','maceta para balcon','maceta para oficina','rfq bags','bolsa para dulces','malla para cancha','costal para arena','compra por volumen bolsas','charola para esquejes','succulent pots','constancia de situacion fiscal bolsas','bolsa para farmacia','propagation tray','muestra bolsas','cintilla de riego','bolsa camiseta','venta al mayoreo bolsas'
];
let s = await launch(W);
try {
  for (const q of qs) {
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);
    await s.sleep(140);
    console.log(JSON.stringify(q), JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim() || document.body.innerText.slice(0,80)`)));
  }
  await s.ev(`location.hash='#/'`); await s.sleep(400);
  console.log('claudia', JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return {'marca blanca bolsas':r('marca blanca bolsas'),'bolsa para mascotas':r('bolsa para mascotas'),'bolsas':r('bolsas').slice(0,3)}})()`)));
  console.log('estado', JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
} finally { s.close(); }
