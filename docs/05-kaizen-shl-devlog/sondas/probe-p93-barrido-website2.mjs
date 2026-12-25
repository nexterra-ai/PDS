import { launch } from './probe-cdp.mjs';
const base='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const queries=['kilo','medio','medio kilo','gramos','cms','cm','pulgada','pulgadas','pulg','2 pulg','semilla','tierra','ochenta por ciento','noventa por ciento','bolsa10x20','10x20bolsa','malla90x','bolsa10','10bolsa'];
const s=await launch(base+'#/tienda'); const {ev,sleep}=s;
try{ await sleep(800);
 for(const q of queries){
  await ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`); await sleep(220);
  const n=(await ev(`document.querySelector('.resultcount')?.innerText||null`))?.split('·')[0].trim();
  const cl=await ev(`window.ClaudIA.search(${JSON.stringify(q)},8).map(r=>(r.n.code||r.n.id)+':'+(r.n.name||r.n.title||'').slice(0,40))`);
  console.log(JSON.stringify({q,n,claudia:cl}));
 }
 console.log('meta',JSON.stringify({errors:await ev(`window.__errors`),opened:await ev(`window.__opened`)}));
} finally{s.close();}
