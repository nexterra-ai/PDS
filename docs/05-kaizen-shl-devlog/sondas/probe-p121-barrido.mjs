// P-121 barrido (26 dic 2026 13:06 CST gate, pending=0, elapsed 7200s):
// angulo nuevo: imperativo tu, preterito y futuro perifrastico de verbos
// mapeados, verbos EN (sow/water/fertilize/prune/harvest/transplant/pack/
// stack/mulch + -s/-ed/-ing), intencion busco/tienen/hay/necesito/donde,
// sustantivos -cion, compuestos pegados, forma/tamano restante.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const O='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=[
  // imperativo tu (siembra/poda/cosecha ya son sustantivo)
  'riega','empaca','embala','fertiliza','abona','trasplanta','estiba','acolcha','germina','trapea','fleja','emplaya',
  // preterito yo/ellos
  'sembre','regue','empaque','fertilice','pode','coseche','trasplante','estibe','sembraron','regaron','empacaron','fertilizaron','podaron','cosecharon','trasplantaron','estibaron','abonaron','acolcharon',
  // futuro / perifrastico / proposito
  'voy a sembrar','para sembrar','para regar','para empacar','quiero sembrar','necesito regar','sembraré','regare',
  // verbos EN
  'sow','sows','sowed','seeding','water','waters','watered','fertilize','fertilizes','fertilized','prune','prunes','pruned','harvests','harvested','transplanted','transplants','pack','packs','packed','stack','stacks','stacking','stacked','mulch','mulches','mulching','mulched','grow','grows','growing','plant','plants','planted',
  // intencion conversacional
  'busco una cubeta','busco malla sombra','tienen rafia','tienen bolsas','hay malla sombra','hay cubetas','necesito una cubeta','necesito bolsas','donde venden rafia','donde compro bolsas','me urge una cubeta','ocupo bolsas','ando buscando macetas','quisiera una cubeta','me das una cubeta','vende rafia','venden bolsas',
  // sustantivos -cion y derivados
  'fertilizacion','germinacion','trasplantacion','empacado','embalado','estibado','regado','sembrador','regadera','podadora','cosechadora',
  // compuestos pegados
  'mallasombra','bolsavivero','tierranegra','bolsaforestal','macetacol gante','macetacolgante','charolagerminacion','malla sombra negra',
  // forma/tamano restante
  'mediana','mediano','rectangular','ovalada','ovalado','conica','conico','cuadrada','redonda','larga','largo','corta','corto','ancha','ancho','angosta','angosto',
  // varios
  'porciento','90porciento','noventa porciento','kit','juego de tijeras','par de guantes','envio','envio a domicilio','entrega','mayoreo','menudeo','factura','cotizacion','presupuesto',
  'bolsa','maceta','malla sombra','xyzabc123'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['riega','busco una cubeta','tienen rafia','sow','fertilizacion'].map(q=>[q,r(q).slice(0,3)]))})()`)));
}finally{s.close();}
s=await launch(O);
try{
  console.log('ops',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened,small:[...document.querySelectorAll('a,button,input,select')].filter(e=>e.offsetParent&&e.getBoundingClientRect().height>0&&e.getBoundingClientRect().height<24).length})`)));
}finally{s.close();}
