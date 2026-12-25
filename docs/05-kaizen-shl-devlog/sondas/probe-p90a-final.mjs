import { launch } from './probe-cdp.mjs';
const base='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
async function qCase(q){
 const s=await launch(base+'#/tienda?q='+encodeURIComponent(q)); const {ev,sleep}=s;
 try{ await sleep(600);
  return {q,raw:await ev(`document.querySelector('.resultcount')?.innerText||null`),
   codes:await ev(`[...document.querySelectorAll('.pcard')].slice(0,6).map(c=>c.getAttribute('data-goto').slice(11))`),
   skip:await ev(`!!document.querySelector('#skipLink')`),
   ox:await ev(`document.documentElement.scrollWidth-innerWidth`),
   errors:await ev(`window.__errors`),opened:await ev(`window.__opened`)};
 } finally{s.close();}
}
const out=[];
for(const q of ['x','%','y','a','-','!!!','90 %','90%','','   ','bolsa','bolsa %','bolsa x','10 x','x 20','10 x 20','malla sombra 90 %','bolsa vivero','calibre 500','BOLVIV1020']) out.push(await qCase(q));
console.log(JSON.stringify(out,null,1));
const s=await launch(base+'#/tienda'); try{ await s.sleep(1000);
 for(const q of ['x','%','90 %','90%','malla sombra 90 %','malla sombra 90%'])
  console.log('ClaudIA',JSON.stringify(q),JSON.stringify(await s.ev(`window.ClaudIA.search(${JSON.stringify(q)},8).map(r=>r.n.code||r.n.id)`)));
 console.log('reg',JSON.stringify({skip:await s.ev(`!!document.querySelector('#skipLink')`),ox:await s.ev(`document.documentElement.scrollWidth-innerWidth`),err:await s.ev(`window.__errors`),opened:await s.ev(`window.__opened`)}));
} finally{s.close();}
