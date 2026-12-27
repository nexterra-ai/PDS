// P-124 verificacion: URL por env P124_URL (copia o superficie), regresion incluida.
import { launch } from './probe-cdp.mjs';
const W=process.env.P124_URL||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 const qs=[
 // imperfecto -aba/-aban/-abamos
 'sembraba','germinaba','regaba','empacaba','embalaba','fertilizaba','abonaba','podaba','cosechaba','trasplantaba','estibaba','acolchaba','trapeaba','sembraban','regaban','empacaban','sembrabamos','regabamos',
 // presente tu faltante
 'empacas','embalas','fertilizas','abonas','trapeas','germinas',
 // futuro nosotros / condicional ustedes-nosotros
 'sembraremos','germinaremos','regaremos','empacaremos','embalaremos','fertilizaremos','abonaremos','podaremos','cosecharemos','trasplantaremos','estibaremos','acolcharemos','trapearemos','sembrarian','regarian','empacarian','sembrariamos','regariamos','sembraran','regaran',
 // perfecto he/has/ha/hemos/han + participio
 'he sembrado','han regado','has empacado','hemos fertilizado','he podado','han cosechado','he trasplantado','han estibado','he acolchado','he trapeado','he germinado','he abonado','he embalado',
 // preguntas de precio / mayoreo / proveedor
 'a como la rafia','a como','que precio tiene la malla sombra','cual es el precio de las bolsas','me puede cotizar bolsas','podria cotizarme una cubeta','quisiera saber el precio de la rafia','lista de precios de bolsas','venta de bolsas','venden bolsas al mayoreo','bolsas al mayoreo','bolsas por mayoreo','mayoreo','proveedor de bolsas','distribuidor de rafia','fabricante de bolsas','tiene','lista','venta','proveedor','como','dias','cotiza',
 // color / tamano
 'gray','grey','gris','jumbo','xl','extra large','extra grande','bolsa jumbo','maceta jumbo','mini','maceta mini','gigante','pink','rosa','morado',
 // EN frases exactas
 'water jug','trash bin','garbage bin','storage box','grow pots','wheel barrow','hand trowel','trowel','spray bottle','garden tools','drip line','seedling pot','potting','watering plants','anfora','tina',
 // compuestos pegados con de + de plastico
 'garrafondeagua','bolsadevivero','malladesombra','macetadeplastico','cubetadeplastico','bolsadeplastico','bolsa de plastico','bolsa plastica','cubeta de plastico','cubeta plastica','maceta de plastico','maceta plastica','caja de plastico','invernadero casero','sistema de riego',
 // regresion P-122 y anteriores
 'sembraria','regaste','hola busco bolsas','bolsas disponibles','planter','flowerpot','jardineria','regaderita','grandisima','siembren','empaca','sembre','voy a sembrar','sow','water','prune','pack','donde venden rafia','ocupo bolsas','fertilizacion','tierranegra','regado','watering can','grow bag','pruning shears','busco una cubeta','tienen rafia','mallasombra','bolsavivero','mediana','sembramos','soils','meshes','scissors','tijerita','cajota','siembra','pruning','bolsota','cuanto cuesta una cubeta','bolsanegra','9,5','regando','germination','litros','19 litros','500 gramos','ten kilograms','anti uv','pz','barro','white','red','plastic bag','black','greenhouse','maya','clavo','casa','pallet','saran','abono','2000 ml','noventa por ciento','bolsa10x20','medio','semilla','saco','una bolsa','tierra','macetero','malla sombra 90%','calibre 500','xyzabc123','bolsa','malla sombra','por pieza','bolsa blanca','de la','en','he','han','ha','herramientas','atomizador','cubo','garrafa','cm','kg','pies'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
 await s.ev(`location.hash='#/'`);await s.sleep(400);
 console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['sembraba','a como la rafia','que precio tiene la malla sombra','bolsas al mayoreo','water jug','spray bottle','bolsadevivero','jumbo','gray'].map(q=>[q,r(q).slice(0,3)]))})()`)));
 console.log('estado',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
}finally{s.close();}
