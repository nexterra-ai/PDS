// P-120 inspect: equivalentes separados de los ceros del barrido.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['soil','mesh','soils','meshes','scissors','valve','valves','watering cans','trash cans','garbage bags','dustpans','nurseries',
  'tijera','manguera','valvula','gotero','escoba','cesta','silla','mesa','tarima','caja','charola','garrafon','tambo',
  'escobita','cestita','sillita','mesita','tarimita','tijerota','valvulota','goterote','cestota','sillota','mesota',
  'fertilizan','podan','cosechan','trasplantan','estiban','abonan','acolchan','riego','siembre','riegue','fertilice','estibe','trasplanten','siembren',
  'germinacion','empaque','fertilizante','poda','cosecha','trasplante','rojo','roja','color rojo'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('menciones',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>[p.code,p.n,p.med,p.unidad,p.d,p.cat,p.mat,p.color].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,''));const c=w=>T.filter(t=>t.includes(w)).length;const words=['rojo','roja','scissors','valve','soil','mesh'];return Object.fromEntries(words.map(w=>[w,c(w)]))})()`)));
  console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['soils','meshes','scissors','tijerita','cajota','sembramos','riegan'].map(q=>[q,r(q).slice(0,3)]))})()`)));
}finally{s.close();}
