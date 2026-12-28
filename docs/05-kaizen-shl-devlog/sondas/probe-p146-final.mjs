import { launch } from '../probe-cdp.mjs';
const W = process.env.P146_URL || 'file:///home/hatch/workspace/polietilenos-del-sur/p146-work/website-index.html';
const qs = [
 // documentos / fiscal / compra B2B
 'constancia de situacion fiscal bolsas','regimen fiscal bolsas','uso de cfdi bolsas','clave sat bolsas','complemento de pago bolsas','nota de credito bolsas','remision bolsas','orden de compra bolsas','requisicion bolsas','alta de proveedor bolsas','factura bolsas','rfc bolsas','purchase order bags','tax id bags',
 // logistica / embarque
 'numero de guia bolsas','guia de rastreo bolsas','tiempo de transito bolsas','entrega parcial bolsas','embarque bolsas','fletera bolsas','surtido bolsas','tracking number bags','shipment bags','freight bags',
 // calidad / certificacion / material
 'certificado de calidad bolsas','ficha de seguridad bolsas','hoja de seguridad bolsas','msds bolsas','grado alimenticio bolsas','contacto con alimentos bolsas','libre de bpa bolsas','bolsa biodegradable','bolsa compostable','bolsa reciclada','plastico reciclado bolsas','food grade bags','bpa free pots','biodegradable bags','compostable bags','recycled plastic bags',
 // bolsa uso alimenticio / cotidiano
 'bolsa para hielo','bolsa para carne','bolsa para pollo','bolsa para pescado','bolsa para pan','bolsa para tortillas','bolsa para fruta','bolsa para verdura','trash bags','garbage bags','can liners','trash bag',
 // tipo de negocio destino
 'bolsa para farmacia','bolsa para papeleria','bolsa para ferreteria','bolsa para carniceria','bolsa para tortilleria','bolsa para panaderia','bolsa para lavanderia','bolsa para tintoreria','bolsa para veterinaria','bolsa para estetica','bolsa para restaurante','bolsa para tienda de abarrotes','bolsa para miscelanea',
 // maceta lugar
 'maceta para interior','maceta para exterior','maceta para balcon','maceta para terraza','maceta para patio','maceta para azotea','maceta para jardin','maceta para oficina','indoor pots','outdoor pots',
 // temporada / evento
 'bolsa para navidad','maceta para navidad','maceta para nochebuena','bolsa para dia de muertos','bolsa para semana santa',
 // solos / estrechos / regresion P-145 y anteriores
 'fiscal','guia','biodegradable','farmacia','interior','navidad','bolsas','macetas','rafia','malla sombra','bolsas negras','10 bolsas','noventa por ciento','por pieza','clavo','casa','calibre quinientos bolsas','growbag','media sombra','musgo','plazo de pago bolsas','meses sin intereses bolsas','bolsa para mandado','bolsas personalizadas con logo','propagation tray','maceta para jengibre','muestra bolsas','pickup bags','cintilla de riego','bolsa camiseta','venta al mayoreo bolsas','bolsa de asa','cinta de goteo'
];
let s = await launch(W);
try {
  for (const q of qs) {
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);
    await s.sleep(140);
    console.log(JSON.stringify(q), JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim() || document.body.innerText.slice(0,80)`)));
  }
  await s.ev(`location.hash='#/'`); await s.sleep(400);
  console.log('claudia', JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return {'orden de compra bolsas':r('orden de compra bolsas'),'bolsa para farmacia':r('bolsa para farmacia'),'bolsas':r('bolsas').slice(0,3)}})()`)));
  console.log('estado', JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
} finally { s.close(); }
