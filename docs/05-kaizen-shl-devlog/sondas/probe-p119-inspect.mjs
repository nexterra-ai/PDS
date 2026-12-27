// P-119 inspect: equivalentes separados, fichas destino (plantula/mediana/
// grande/chica/perfil), extras EN/ES antes de decidir firmes.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['transplant','harvest','pruning shears','shears','agricultor','campesino','jardinero','para siembra','de siembra','maceta chiquita','cubeta enorme','bolsa mediana','seedling tray','plantula','mediana','grande','chica','perfil','costal','germinacion','fertilizante','empaque','tarima','poda','cosecha','trasplante'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('fichas',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>({code:p.code,n:p.n,cat:p.cat}));const pick=w=>T.filter(p=>(p.code+' '+p.n+' '+p.cat).toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').includes(w));return {plantula:pick('plantula'),mediana:pick('mediana'),grande:pick('grande'),chica:pick('chica'),perfil:pick('perfil')}})()`),null,1));
  console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return Object.fromEntries(['siembro','fertilizo','empaco','estibo','pruning','seedling','medium','chiquita','bolsota','enorme'].map(q=>[q,r(q).slice(0,3)]))})()`)));
}finally{s.close();}
