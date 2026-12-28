import { launch } from '../probe-cdp.mjs';
const W = process.env.P144_URL || 'file:///home/hatch/workspace/polietilenos-del-sur/p144-work/website-index.html';
const qs = [
 // asesoria / eleccion / uso / durabilidad
 'que me recomiendas bolsas','cual me conviene bolsas','cual es mejor bolsas','diferencia entre bolsas','ventajas de bolsas','para que sirve bolsas','como se usa bolsas','que calibre necesito bolsas','cuanto dura bolsas','cuanto aguanta bolsas','cuantos kilos aguanta bolsas','capacidad de carga bolsas','resistencia bolsas','bolsas resistentes','bolsas duraderas',
 'which bags do you recommend','recommend bags','difference between bags','how to use bags','how long do bags last','weight capacity bags','how much weight bags',
 // mayoreo / menudeo / franquicia / existencias
 'venta al mayoreo bolsas','precio de mayoreo bolsas','precio al menudeo bolsas','venta al menudeo bolsas','precio al publico bolsas','franquicia bolsas','exclusividad bolsas','hay en existencia bolsas','existencias bolsas','stock disponible bolsas','disponibilidad inmediata bolsas','en existencia bolsas',
 'wholesale price bags','retail price bags','in stock bags','franchise bags',
 // bolsas por tipo/material/asa (ancla bolsa)
 'bolsa de asa','bolsa con asas','bolsa troquelada','bolsa de boutique','bolsa kraft','bolsa de papel','bolsa biodegradable','bolsa compostable','bolsa reciclada','bolsa transparente','bolsa cristal','bolsa de colores','bolsa camiseta grande','bolsa chaleco grande','bolsa de asa grande','bolsas biodegradables','bolsas de papel','paper bags','biodegradable bags','clear bags','transparent bags',
 // maceta / sustrato sinonimos
 'maceta colgante','maceta cuadrada','maceta redonda','maceta de terracota','maceta de ceramica','maceta autorriego grande','maceta de pared grande','tierra negra','tierra de hoja','composta','abono organico','perlita','vermiculita','fibra de coco','corteza de pino','sustrato de coco','hanging pots','terracotta pots','coconut fiber','perlite',
 // riego / invernadero sinonimos
 'cinta de goteo','linea de goteo','tuberia de riego','tubo pvc riego','conector de cinta','valvula de riego','llave de riego','malla antiinsectos','malla antiafido','plastico de invernadero','plastico para invernadero','pelicula de invernadero','drip line','drip irrigation','greenhouse plastic','insect net',
 // destino plantas restantes
 'maceta para cafe','sustrato para cacao','bolsa para vainilla','maceta para agave','sustrato para romero','bolsa para lavanda','maceta para platano','sustrato para pina','bolsa para cebolla','maceta para papa','sustrato para zanahoria','bolsa para brocoli','maceta para espinaca','sustrato para apio','bolsa para perejil','maceta para kiwi','sustrato para nogal','bolsa para olivo',
 // solos / estrechos / regresion P-143 y anteriores
 'recomiendas','mayoreo','menudeo','franquicia','existencia','asa','kraft','biodegradable','compostable','perlita','bolsas','macetas','rafia','malla sombra','bolsas negras','10 bolsas','noventa por ciento','por pieza','clavo','casa','calibre quinientos bolsas','growbag','media sombra','musgo','muestra bolsas','pickup bags','cintilla de riego','maceta para nopal','bolsa camiseta','licitacion bolsas','rfc bolsas','bolsa para naranja','ficha tecnica bolsas','contraentrega bolsas','costo de flete bolsas','mecate rafia','pedido minimo bolsas'
];
let s = await launch(W);
try {
  for (const q of qs) {
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);
    await s.sleep(140);
    console.log(JSON.stringify(q), JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim() || document.body.innerText.slice(0,80)`)));
  }
  await s.ev(`location.hash='#/'`); await s.sleep(400);
  console.log('claudia', JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return {'venta al mayoreo bolsas':r('venta al mayoreo bolsas'),'bolsa biodegradable':r('bolsa biodegradable'),'bolsas':r('bolsas').slice(0,3)}})()`)));
  console.log('estado', JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
} finally { s.close(); }
