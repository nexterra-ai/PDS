// P-133 verificacion: URL por env P133_URL (copia o superficie), regresion incluida.
import { launch } from './probe-cdp.mjs';
const W=process.env.P133_URL||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 const qs=[
 // cortesia / pregunta / que onda / cotizan / regalan precio
 'oye tienen bolsas','oye busco bolsas','oye bolsas','disculpa tienen macetas','perdona tienen rafia','oye','disculpa','perdona','una pregunta tienen bolsas','una duda tienen bolsas','una pregunta','una duda','que onda con las bolsas','que onda tienen bolsas','que onda','me cotizan bolsas','me cotizan macetas','cotizan','me regalan precio de bolsas','regalame precio de bolsas','disculpe tienen bolsas','perdon tienen bolsas',
 // a la venta / promocion / descuento / oferta / remate / liquidacion
 'bolsas a la venta','macetas a la venta','rafia a la venta','a la venta','bolsas en promocion','macetas en promocion','rafia en promocion','promocion','bolsas con descuento','bolsas en descuento','macetas con descuento','descuento','bolsas de oferta','macetas de oferta','bolsas en oferta','bolsas en remate','macetas en remate','remate de bolsas','remate','bolsas en liquidacion','liquidacion',
 // precio especial / mejor precio / garantia
 'precio especial bolsas','bolsas precio especial','precio especial macetas','precio especial','mejor precio bolsas','mejor precio macetas','mejor precio','bolsas con garantia','macetas con garantia','garantia bolsas','garantia macetas','garantia',
 // premium / lujo / nuevas / usadas / segunda mano / mini / gigantes / super grandes
 'bolsas premium','macetas premium','rafia premium','premium','bolsas de lujo','macetas de lujo','lujo','bolsas nuevas','macetas nuevas','nuevas','bolsas usadas','macetas usadas','usadas','bolsas de segunda mano','macetas de segunda mano','bolsas mini','macetas mini','mini','bolsas gigantes','macetas gigantes','gigantes','bolsas super grandes','super grandes','bolsas grandes','macetas grandes',
 // domicilio / reparto / envio gratis / en paquete
 'servicio a domicilio bolsas','bolsas servicio a domicilio','macetas servicio a domicilio','servicio a domicilio','bolsas a domicilio','reparto de bolsas','reparto de macetas','bolsas con reparto','macetas con reparto','reparto','envio gratis bolsas','bolsas envio gratis','bolsas sin costo de envio','envio gratis','bolsas en paquete','macetas en paquete','paquete','bolsas en rollo','rollo de bolsas','bolsas por rollo',
 // charola celdas/alveolos
 'charola 200 celdas','charola de alveolos','charola alveolos','celdas','alveolos','charola 200 cavidades','cavidades','charola',
 // media sombra / tela sombra / mosquitero / ciclonica / gallinero
 'media sombra','malla media sombra','tela sombra','tela de sombra','red sombra','malla sombra','sombra','tela','red','mosquitero para invernadero','mosquitero','malla mosquitera','malla ciclonica','malla electrosoldada','malla gallinero','malla para gallinas','alambre gallinero','malla','alambre','ciclonica','gallinero',
 // sustrato: musgo / coco molido / alimento / vitamina / fertilizante flores
 'musgo','peat moss','turba','coco molido','coco','polvo de coco','alimento para plantas','vitamina para plantas','alimento','vitamina','fertilizante para flores','fertilizante para plantas','fertilizante','abono organico','humus de lombriz','composta para plantas','composta',
 // herramientas/riego: podadora / navaja injerto / pistola / manguera goteo / llave de paso / vaso / trasplante / cinta injerto / tutores
 'tijera podadora','tijeras podadoras','tijeras de poda','poda','navaja de injerto','navaja','injerto','pistola de riego','pistola','riego','aspersor','manguera de goteo','manguera','goteo','llave de paso','llave','valvula','paso','vaso de vivero','vasos para planta','vaso','bolsas para trasplante','bolsas trasplante','macetas para trasplante','trasplante','cinta para injerto','cinta','tutores para plantas','tutor','estacas para plantas','estacas',
 // material sin ficha kraft/manta/yute/reciclables/cristal/celofan + negras basura + polietileno invernadero
 'bolsas de kraft','bolsas kraft','bolsas de manta','bolsas de yute','kraft','manta','yute','bolsas reciclables','bolsas cristal','bolsas de celofan','reciclables','cristal','celofan','bolsas negras para basura','bolsas para basura','basura','bolsas oxo','polietileno para invernadero','polietileno invernadero','pelicula invernadero','plastico para invernadero','polietileno','invernadero',
 // regresion P-132 y anteriores
 'a cuanto salen las bolsas','fabrica de bolsas','bolsas contra entrega','cubeta negra','growbag','bolsas mayoristas','bolsas con envio','bolsas en cuernavaca','apartame bolsas','caja plastica','bolsa de bibero','bolsas para mi negocio','mis bolsas','bolsa sin fuelle','caja de carton','bags in stock','maceta para la planta','bolsas x pieza','precio x pieza','info de bolsas','10 bolsas','noventa por ciento','por pieza','bolsanegra','9,5','19 litros','500 gramos','black','greenhouse','clavo','casa','abono','tierra','calibre 500','calibre quinientos bolsas','bolsa','maceta','rafia','bote','caja','cubeta','xyzabc123','de la','en'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(90);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
 await s.ev(`location.hash='#/'`);await s.sleep(400);
 console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['oye tienen bolsas','bolsas a la venta','media sombra','musgo','bolsas de kraft','llave de paso'].map(q=>[q,r(q).slice(0,3)]))})()`)));
 console.log('estado',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
}finally{s.close();}
