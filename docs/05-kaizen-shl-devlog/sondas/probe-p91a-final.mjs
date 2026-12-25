import { launch } from './probe-cdp.mjs';
const base='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const s=await launch(base+'#/tienda'); const {ev,sleep}=s;
try{ await sleep(800);
 for(const q of ['calibre500','calibre 500','bolsa10','bolsa 10','sombra90','90sombra','sombra 90','500calibre','BOLVIV1020','bolviv1020','MALLA90','malla 90','bolsa vivero','bolsa','10 x 20','90 %','x','5','']){
  await ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`); await sleep(350);
  console.log(JSON.stringify({q,raw:await ev(`document.querySelector('.resultcount')?.innerText||null`),codes:await ev(`[...document.querySelectorAll('.pcard')].slice(0,3).map(c=>c.getAttribute('data-goto').slice(11))`),skip:await ev(`!!document.querySelector('#skipLink')`),ox:await ev(`document.documentElement.scrollWidth-innerWidth`),errors:await ev(`window.__errors`),opened:await ev(`window.__opened`)}));
 }
 for(const q of ['calibre500','bolsa10','BOLVIV1020','MALLA90'])
  console.log('ClaudIA',JSON.stringify(q),JSON.stringify(await ev(`window.ClaudIA.search(${JSON.stringify(q)},8).map(r=>r.n.code||r.n.id)`)));
} finally{s.close();}
