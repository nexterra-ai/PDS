// P-105 inspect: clavo=308, nombres destino candidatos.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
  for(const q of ['clavo','clavos','emplaye','forestal','tubo','cepillo','aspersor','palangana','cesto','garrafa']){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(250);
    console.log(q,JSON.stringify(await s.ev(`({c:document.querySelector('.resultcount')?.innerText?.split('·')[0].trim(),cards:[...document.querySelectorAll('a')].map(a=>a.innerText.trim().split('\\n')[0]).filter(t=>t.length>3).slice(0,14)})`)));}
  console.log('claudia-clavo',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search;return f?f('clavo',8).map(x=>x.n?.code||x.n?.id||x.n?.name):'sin'})()`)));
  console.log('vocab-clavo',JSON.stringify(await s.ev(`(()=>{try{return typeof pdsVocabES==='function'?Object.keys(pdsVocabES()).filter(w=>w.startsWith('cla')||w.startsWith('cal')).slice(0,40):'sin pdsVocabES global'}catch(e){return String(e)}})()`)));
}finally{s.close();}
