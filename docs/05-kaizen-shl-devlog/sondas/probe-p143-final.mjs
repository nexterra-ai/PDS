import { launch } from '../probe-cdp.mjs';
const W = process.env.P143_URL || 'file:///home/hatch/workspace/polietilenos-del-sur/p143-work/website-index.html';
const qs = [
 // B2B documentos / alta / compra formal
 'alta de proveedor bolsas','registro de proveedor bolsas','orden de compra bolsas','purchase order bags','requisicion bolsas','constancia fiscal bolsas','rfc bolsas','cfdi bolsas','datos de facturacion bolsas','razon social bolsas','regimen fiscal bolsas','licitacion bolsas','concurso bolsas','invitacion a cotizar bolsas','adjudicacion bolsas','contrato bolsas','convenio bolsas','terminos y condiciones bolsas','aviso de privacidad bolsas','privacy policy bags','terms and conditions bags',
 // atencion / horario / canales
 'atencion al cliente bolsas','servicio al cliente bolsas','soporte bolsas','asesor de ventas bolsas','ejecutivo de ventas bolsas','horario de atencion bolsas','dias habiles bolsas','lunes a viernes bolsas','fin de semana bolsas','abren sabados bolsas','abren domingos bolsas','dias festivos bolsas','pedido por telefono bolsas','llamada bolsas','venta en linea bolsas','tienda en linea bolsas','online store bags','ecommerce bags','carrito de compras bolsas','checkout bags','pagar en linea bolsas',
 // precio / condiciones comerciales
 'descuento por volumen bolsas','precio por volumen bolsas','compra minima bolsas','minimo de compra bolsas','vigencia de cotizacion bolsas','precio fijo bolsas','precio final bolsas','precio total bolsas','importe total bolsas','subtotal bolsas','precio en pesos bolsas','precio en dolares bolsas','usd bolsas','mxn bolsas','tipo de cambio bolsas','primera compra bolsas','nuevo cliente bolsas','cliente frecuente bolsas','programa de lealtad bolsas','membresia bolsas','seguimiento de pedido bolsas','estatus de pedido bolsas','order status bags','confirmacion de pedido bolsas','folio bolsas','reserva bolsas','apartado bolsas',
 // calidad / certificacion / seguridad
 'certificado de calidad bolsas','certificacion bolsas','hoja de seguridad bolsas','msds bolsas','sds bolsas','grado alimenticio bolsas','food grade bags','libre de bpa bolsas','bpa free bags','contenido reciclado bolsas','sustentable bolsas','huella de carbono bolsas','resistente al sol bolsas','rayos uv bolsas','vida util bolsas','durabilidad bolsas','garantia extendida bolsas','iso bolsas',
 // producto: bolsas especiales
 'bolsa camiseta','bolsa tipo camiseta','bolsa chaleco','bolsa de tirantes','bolsa en rollo','rollo de bolsas','bolsas en rollo','bolsa ziploc','bolsa cierre hermetico','bolsa resellable','bolsa al vacio','vacuum bag','bolsa para hielo','bolsa precorte',
 // producto: riego / invernadero / tutoreo
 'manguera plana','manga de riego','layflat','conector inicial','filtro de disco','filtro de malla','venturi','inyector de fertilizante','manometro','regulador de presion','programador de riego','gotero autocompensado','clip de tutoreo','gancho de tutoreo','anillo de tutoreo','perfil zigzag','canal perfil','clips para invernadero',
 // producto: sustrato / fertilizante / maceta
 'peat moss','turba','humus de lombriz','lombricomposta','fertilizante organico','fertilizante foliar','fertilizante granulado','fertilizante soluble','maceta autorriego','maceta de pared','jardin vertical','charola de unicel','vaso desechable','plato desechable','contenedor de alimentos','tupper',
 // destino cultivos / plantas restantes + nopal salvedad
 'maceta para nopal','bolsa para nopal','bolsas para nopal','sustrato para nopal','tierra para nopal','maceta para guayaba','sustrato para granada','bolsa para ciruela','maceta para manzana','sustrato para pera','bolsa para chabacano','maceta para zapote','sustrato para mamey','bolsa para guanabana','maceta para maracuya','sustrato para zarzamora','bolsa para frambuesa','maceta para arandano','sustrato para albahaca','bolsa para cilantro','maceta para epazote','sustrato para hierbabuena','bolsa para menta','maceta para oregano','sustrato para tomillo','bolsa para manzanilla','maceta para anturio','sustrato para nochebuena','bolsa para cempasuchil','maceta para petunia','sustrato para geranio','bolsa para bugambilia','maceta para helecho','sustrato para palma','bolsa para suculenta','maceta para pino','sustrato para encino','bolsa para cedro','maceta para eucalipto','sustrato para mezquite',
 'maceta para nopales','maceta para flor','bolsa azul','bolsas azules','bolsas que sea azul','garrafon por pieza','costal por pieza','sus garrafones','bolsas licitacion','bolsas cfdi','bolsas atencion al cliente','macetas licitacion','bolsas para nopales','macetas para nopal','bolsas para ciruela','macetas para pino','bolsa camiseta grande','filtro disco','perfil para invernadero',
 // solos / estrechos / regresion
 'proveedor','orden','compra','facturacion','licitacion','contrato','atencion','horario','sabado','volumen','pesos','dolares','calidad','seguridad','camiseta','rollo','vacio','turba','humus','nopal','guayaba','cilantro','menta','pino','bolsas','macetas','rafia','malla sombra','bolsas negras','10 bolsas','noventa por ciento','por pieza','clavo','casa','calibre quinientos bolsas','growbag','media sombra','musgo','ficha tecnica bolsas','free shipping bags','contraentrega bolsas','maceta para jitomate','muestra bolsas','pickup bags','cintilla de riego','bolsa para naranja','costo de flete bolsas','bolsas sobre pedido','mecate rafia','contra reembolso bolsas','pedido minimo bolsas'
];
let s = await launch(W);
try {
  for (const q of qs) {
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);
    await s.sleep(140);
    console.log(JSON.stringify(q), JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim() || document.body.innerText.slice(0,80)`)));
  }
  await s.ev(`location.hash='#/'`); await s.sleep(400);
  console.log('claudia', JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return {'orden de compra bolsas':r('orden de compra bolsas'),'maceta para nopal':r('maceta para nopal'),'bolsas':r('bolsas').slice(0,3)}})()`)));
  console.log('estado', JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
} finally { s.close(); }
