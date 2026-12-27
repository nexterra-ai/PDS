// P-121 inspect: equivalentes separados, menciones forma, parciales
// germina/regado, solo intencion, frases intactas, ClaudIA antes.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['empaque','fertilizante','trapeador','germinacion','riego','poda','cosecha','trasplante','tarima','acolchado','sustrato','tierra negra','cubeta','rafia','bolsas','macetas','tijeras',
  'germina','regado','watering can','grow bag','pruning shears','plant','plants','mulch','seed','sowing','pruning','harvest','transplant','packing',
  'donde','ocupo','quisiera','buscando','urge','juego','voy','compro','das','ando',
  'ovalada','conica','larga','ancha','angosta','porciento','entrega','mayoreo','factura','cotizacion','podadora','sembrador','grow','planted','domicilio'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('claudia-antes',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['empaca','fertiliza','sembre','sembraron','voy a sembrar','sow','water','fertilize','prune','pack','stack','donde venden rafia','ocupo bolsas','fertilizacion','tierranegra','germina','regado'].map(q=>[q,r(q).slice(0,3)]))})()`)));
}finally{s.close();}
