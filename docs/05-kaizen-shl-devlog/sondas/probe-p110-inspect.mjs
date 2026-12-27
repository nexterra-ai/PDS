// P-110 inspect: nombres reales detras de anomalias + destinos.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
  const qs=['watering can','tape','valve','contenedor','perlite','compost','peat moss','negra','can','regadera','antimaleza','maleza','ground','cobertura','hilo','cinta','acolchado','malla','escoba','trapeador','recogedor','aspersor','microaspersor','gotero','tubo','conector','hidroponia','coco','perlita','banco','sustrato','costal','rafia','plastico negro','negro','plastico'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(150);
    const r=await s.ev(`(()=>{const c=document.querySelector('.resultcount')?.innerText?.split('·')[0].trim();const names=[...document.querySelectorAll('a[href*="#/producto/"],.pcard h3,.card h3,h3')].slice(0,6).map(e=>e.innerText.trim().slice(0,60));return {c,names}})()`);
    console.log(JSON.stringify(q),JSON.stringify(r));}
  console.log('menciones2',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>[p.code,p.n,p.med,p.unidad,p.d,p.cat].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,''));const c=w=>T.filter(t=>t.includes(w)).length;const words=['regadera','antimaleza','maleza','ground','cobertura','canasta','cesta','contenedor','conten','sustrato','negro','tape','valve','perlite','compost','peat','moss','agrolita','banquito','hidroponic'];return Object.fromEntries(words.map(w=>[w,c(w)]))})()`)));
  await s.ev(`location.hash='#/'`);await s.sleep(400);
  console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['potting soil','coco coir','sprayer','broom','mop','dustpan','netting','hydroponics','connector','pipe','dripper','agrolita','tierra de hoja','costal de rafia','watering can','contenedor'].map(q=>[q,r(q).slice(0,3)]))})()`)));
}finally{s.close();}
