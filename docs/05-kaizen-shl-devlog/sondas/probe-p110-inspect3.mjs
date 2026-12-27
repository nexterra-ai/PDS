import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 console.log(JSON.stringify(await s.ev(`(()=>{const byCat={};PRODUCTS.forEach(p=>{const c=catBySlug(p.cat);const t=(c.n+' '+LINES[c.l]).toLowerCase();if(t.includes('contenedor'))byCat[p.cat]=(byCat[p.cat]||0)+1});return byCat})()`)));
 console.log('cats',JSON.stringify(await s.ev(`CATS.filter(c=>c.n.toLowerCase().includes('contenedor')).map(c=>c.slug+':'+c.n+':'+c.l)`)));
}finally{s.close();}
