// P-133 barrido (27 dic 2026 11:06 CST gate, pending=0, elapsed 7200s):
// angulo nuevo: cortesia oye/disculpe/una pregunta/que onda, a la venta/
// en promocion/remate/descuento/precio especial/garantia/premium/nuevas/
// usadas/mini/gigantes, a domicilio/servicio a domicilio/hacen entregas,
// en rollo/por rollo, media sombra/tela sombra/plastico invernadero/
// malla mosquitera/ciclonica/gallinero, charola cavidades/celdas/alveolos,
// peat moss/turba/musgo/polvo de coco/abono organico/alimento plantas,
// tijera podadora/serrucho poda/pistola riego/manguera goteo/llave de paso,
// cubeta plastica, bolsas de kraft/manta/yute, oxo, tutores/estacas.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=[
  'oye tienen bolsas','oye busco bolsas','disculpe tienen bolsas','disculpa tienen macetas','perdon tienen bolsas','perdona tienen rafia','una pregunta tienen bolsas','una duda tienen bolsas','que onda con las bolsas','que onda tienen bolsas','me cotizan bolsas','me regalan precio de bolsas','regalame precio de bolsas','bolsas a la venta','macetas a la venta','a la venta','bolsas en promocion','bolsas con descuento','bolsas en descuento','bolsas de oferta','bolsas en remate','remate de bolsas','bolsas en liquidacion','precio especial bolsas','bolsas precio especial','mejor precio bolsas','bolsas con garantia','garantia bolsas','bolsas premium','bolsas de lujo','bolsas nuevas','bolsas usadas','bolsas de segunda mano','bolsas mini','macetas mini','bolsas gigantes','macetas gigantes','bolsas super grandes',
  'bolsas a domicilio','macetas a domicilio','servicio a domicilio bolsas','bolsas servicio a domicilio','hacen entregas de bolsas','entregas de bolsas','reparto de bolsas','bolsas con reparto','envio gratis bolsas','bolsas sin costo de envio','bolsas envio gratis',
  'bolsas en rollo','bolsas por rollo','malla sombra en rollo','malla por rollo','rafia en rollo','rafia por rollo','vitafilm en rollo','rollo de bolsas','bolsas en paquete','macetas en paquete','charola de 200 cavidades','charola 200 cavidades','charola 200 celdas','charola de alveolos','charola alveolos','cavidades','alveolos',
  'media sombra','malla media sombra','tela sombra','tela de sombra','red sombra','plastico para invernadero','plastico invernadero','polietileno para invernadero','cubierta de invernadero','malla mosquitera','tela mosquitera','mosquitero para invernadero','malla ciclonica','malla electrosoldada','malla gallinero','malla para gallinas','alambre gallinero','mosquitero','ciclonica',
  'peat moss','turba','musgo','polvo de coco','sustrato de coco','coco molido','abono organico','fertilizante organico','alimento para plantas','vitamina para plantas','fertilizante para plantas','fertilizante para flores','sustrato para germinacion','tierra para germinacion','humus de lombriz','composta para plantas','turba','musgo',
  'tijera podadora','tijeras podadoras','serrucho de poda','navaja de injerto','pistola de riego','manguera de goteo','cinta de riego','llave de paso','conector de manguera','cubeta plastica','cubetas plasticas','garrafon plastico','charola de plastico','charola de unicel','maceta de vivero','bolsa maceta','vaso de vivero','vasos para planta','bolsas para trasplante','cinta para injerto','tutores para plantas','estacas para plantas','tutor','estacas',
  'bolsas de kraft','bolsas kraft','bolsas de manta','bolsas de yute','bolsas oxo','bolsas oxobiodegradables','bolsas reciclables','bolsas cristal','bolsas de celofan','bolsas para basura','bolsas negras para basura','kraft','yute','manta',
  'bolsa','maceta','rafia','malla sombra','charola','bolsas blancas','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['oye tienen bolsas','bolsas a la venta','media sombra','peat moss','bolsas a domicilio'].map(q=>[q,r(q).slice(0,3)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
