import { launch } from './probe-cdp.mjs';
const base='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const routes=['#/','#/tienda','#/cotizador','#/diagnostico','#/guias','#/contacto','#/mayoreo','#/nosotros','#/catalogo-maestro','#/mapa-del-sitio','#/categoria/bolsa-vivero','#/producto/BOLVIV1020','#/producto/NOEXISTE123','#/ruta-que-no-existe'];
const s=await launch(base+routes[0]); const {ev,sleep}=s;
try{ await sleep(800);
 for(const r of routes){
  await ev(`location.hash=${JSON.stringify(r)}`); await sleep(350);
  console.log(JSON.stringify({r,title:await ev(`document.title`),h1:await ev(`document.querySelector('h1')?.innerText?.slice(0,60)||null`),ox:await ev(`document.documentElement.scrollWidth-innerWidth`),txt:await ev(`document.body.innerText.length`),errors:await ev(`window.__errors`)}));
 }
 console.log('opened',JSON.stringify(await ev(`window.__opened`)));
} finally{s.close();}
