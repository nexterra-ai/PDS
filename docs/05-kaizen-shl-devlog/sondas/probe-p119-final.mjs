// P-119 verificacion: URL por env P119_URL (copia o superficie), regresion incluida.
import { launch } from './probe-cdp.mjs';
const W=process.env.P119_URL||'file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 const qs=['siembra','siembras','siembro','para siembra','fertilizo','empaco','embalo','estibo','sowing','pruning','shears','pruning shears','harvesting','harvest','transplanting','transplant','fertilizing','packing','seedling','seedlings','seedling tray','medium','chiquita','chiquito','pequena','pequeno','enorme','grandota','bolsota','macetota','cubetota','costalote','maceta chiquita','cubeta enorme','bolsa mediana','flor','reforzada','nonwoven','juego','agricultor','planting','sapling','trasplanto','podo','cosecho','bolsitas','plantula','mediana','grande','chica','cuanto cuesta una cubeta','precio de la malla sombra','sembrado','arboles','bolsanegra','macetanegra','9,5','regando','round','germination','litros','19 litros','500 gramos','ten kilograms','anti uv','pz','presentacion','inch','ldpe','barro','white','red','plastic bag','black','watering can','greenhouse','maya','clavo','casa','pallet','saran','abono','2000 ml','noventa por ciento','bolsa10x20','medio','semilla','saco','una bolsa','tierra','macetero','malla sombra 90%','calibre 500','xyzabc123','bolsa','malla sombra','por pieza','bolsa blanca','de la','en'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
 await s.ev(`location.hash='#/'`);await s.sleep(400);
 console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['siembra','siembro','fertilizo','empaco','estibo','pruning','seedling','medium','chiquita','bolsota','enorme','cuanto cuesta una cubeta'].map(q=>[q,r(q).slice(0,3)]))})()`)));
 console.log('estado',JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
}finally{s.close();}
