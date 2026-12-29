import { launch } from '../probe-cdp.mjs';
const W = process.env.P150_URL || 'file:///home/hatch/workspace/polietilenos-del-sur/p150-work/website-index.html';
const qs = [
 // B2B comercial nuevo
 'orden de compra bolsas','purchase order bags','propuesta comercial bolsas','terminos y condiciones bolsas','condiciones de venta bolsas','sales terms bags','terms and conditions bags','politica de devolucion bolsas','devolucion bolsas','cambios y devoluciones bolsas','garantia extendida bolsas','servicio postventa bolsas','after sales bags','soporte tecnico bolsas','technical support bags','capacitacion bolsas','asesoria tecnica bolsas','visita tecnica bolsas','muestra gratuita bolsas','free sample bags','catalogo impreso bolsas','ficha de seguridad bolsas','safety data sheet bags','hoja de seguridad bolsas','certificado de calidad bolsas','certificate of analysis bags','coa bags',
 // bolsa destino / tipo nuevo
 'bolsa para supermercado','bolsa para mandado','bolsa para mercado','bolsa para tianguis','bolsa para farmacia','bolsa para papeleria','bolsa para ferreteria','bolsa con cierre','bolsa hermetica','bolsa al vacio','bolsa sellada','bolsa ziploc','zip lock bags','vacuum bags','drawstring bags','tote bags','market bags','shopping bags','bolsa para basura organica','bolsa para residuos','bolsa para escombro',
 // malla tipo/destino nuevo
 'malla ciclonica','malla electrosoldada','malla hexagonal','malla para construccion','malla para obra','malla para andamio','malla para proteccion','malla para seguridad','malla para futbol','malla para tenis','malla para padel','chain link fence','wire mesh','hexagonal mesh','safety net','construction net',
 // costal/caja/bote/garrafon destino nuevo
 'costal para cemento','costal para cal','costal para grava','costal para tierra','costal para escombro','caja para paqueteria','caja para envio','caja para transporte','caja para zapatos','shipping box','cardboard box','bote para pintura','bote para aceite','bote para quimicos','bote para solvente','garrafon para quimicos','garrafon para cloro','garrafon para detergente','cubeta para hielo','cubeta para limpieza','contenedor para residuos','contenedor para quimicos','waste container','chemical container',
 // maceta/charola/fertilizante/sustrato destino nuevo
 'maceta para suculentas','maceta para cactus','maceta para orquideas','maceta para hierbas','maceta para bonsai','maceta para aromaticas','charola para huevos','charola para fruta','charola para verdura','charola para pan','egg tray','fertilizante para hortalizas','fertilizante para verduras','fertilizante para palmas','fertilizante para agave','fertilizante para limon','sustrato para semillero','sustrato para germinacion','sustrato para hierbas',
 // empaque/rafia/fleje nuevo
 'rafia para manualidades','rafia para tejido','rafia para empacar','fleje para carga','fleje para empaque','bubble wrap','packing tape','duct tape','masking tape','shrink wrap','cinta de empaque','cinta adhesiva','pelicula estirable','playo para tarimas',
 // solos / estrechos / regresion
 'supermercado','mandado','ciclonica','cemento','huevos','suculentas','orden','propuesta','bolsas','macetas','rafia','malla sombra','bolsas negras','10 bolsas','noventa por ciento','por pieza','clavo','bolsa biodegradable','trash bags','dog waste bags','maceta para balcon','malla para vivero','malla para invernadero','costal para maiz','costal para semillas','contrato de suministro bolsas','bolsa para lonche','malla para ventana','costal de yute','fertilizante para orquideas','charola para lechuga','bote para reciclaje','hanging planter','contrato marco bolsas','bolsa para mascotas','rfq bags','muestra bolsas','cintilla de riego','bolsa camiseta'
];
let s = await launch(W);
try {
  for (const q of qs) {
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);
    await s.sleep(140);
    console.log(JSON.stringify(q), JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim() || document.body.innerText.slice(0,80)`)));
  }
  await s.ev(`location.hash='#/'`); await s.sleep(400);
  console.log('claudia', JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return {'orden de compra bolsas':r('orden de compra bolsas'),'bolsa para supermercado':r('bolsa para supermercado'),'bolsas':r('bolsas').slice(0,3)}})()`)));
  console.log('estado', JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
} finally { s.close(); }
