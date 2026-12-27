// P-120 verificacion: URL por env P120_URL (copia o superficie), regresion incluida.
import { launch } from './probe-cdp.mjs';
const W=process.env.P120_URL||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 const qs=['soils','meshes','scissors','tijerita','manguerita','valvulita','goterito','escobita','cestita','sillita','mesita','tarimita','cajota','charolota','manguerota','garrafonote','tambote','tijerota','valvulota','goterote','cestota','sillota','mesota','sembramos','siembran','siembre','siembren','regamos','riegan','riegue','empacamos','empacan','embalamos','embalan','fertilizamos','fertilice','abonan','podamos','podan','cosechamos','cosechan','trasplantamos','trasplantan','trasplanten','estibamos','estiban','estibe','acolchan','acolchamos','fertilizan','soil','mesh','tijera','bags','pots','quinientos gramos','diez por veinte','bolsa plastica','costales','rojo','tres cuartos de pulgada','metros','siembra','pruning','bolsota','cuanto cuesta una cubeta','bolsanegra','9,5','regando','germination','litros','19 litros','500 gramos','ten kilograms','anti uv','pz','barro','white','red','plastic bag','black','watering can','greenhouse','maya','clavo','casa','pallet','saran','abono','2000 ml','noventa por ciento','bolsa10x20','medio','semilla','saco','una bolsa','tierra','macetero','malla sombra 90%','calibre 500','xyzabc123','bolsa','malla sombra','por pieza','bolsa blanca','de la','en'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
 await s.ev(`location.hash='#/'`);await s.sleep(400);
 console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['soils','meshes','scissors','tijerita','cajota','sembramos','riegan','empacamos'].map(q=>[q,r(q).slice(0,3)]))})()`)));
 console.log('estado',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
}finally{s.close();}
