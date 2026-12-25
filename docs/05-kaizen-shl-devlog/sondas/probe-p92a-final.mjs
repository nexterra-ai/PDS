import { launch } from './probe-cdp.mjs';
const base='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const s=await launch(base+'#/tienda'); const {ev,sleep}=s;
try{ await sleep(800);
 for(const q of ['bolsavivero','bolsa vivero','mallasombra','malla sombra','cintaadhesiva','cinta adhesiva','bolsaplastico','bolsa plastico','macetaplastico','maceta plastico','bolsainvernadero','manguerariego','manguera riego','90 por ciento','90porciento','90 porciento','90%','malla sombra 90 por ciento','10por20','10 por 20','bolsa vivero 10por20','bolsa vivero 10 por 20','bolsa','vivero','malla','sombra','calibre','plastico','adhesiva','maceta','cinta','invernadero','xyzabc','por ciento','calibre500','MALLA90','90 %','x','5','']){
  await ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`); await sleep(250);
  console.log(JSON.stringify({q,n:(await ev(`document.querySelector('.resultcount')?.innerText||null`))?.split('·')[0].trim(),codes:await ev(`[...document.querySelectorAll('.pcard')].slice(0,2).map(c=>c.getAttribute('data-goto').slice(11))`),skip:await ev(`!!document.querySelector('#skipLink')`),ox:await ev(`document.documentElement.scrollWidth-innerWidth`),errors:await ev(`window.__errors`),opened:await ev(`window.__opened`)}));
 }
 for(const q of ['10por20','bolsavivero','mallasombra','90 por ciento','90porciento'])
  console.log('ClaudIA',JSON.stringify(q),JSON.stringify(await ev(`window.ClaudIA.search(${JSON.stringify(q)},8).map(r=>r.n.code||r.n.id)`)));
} finally{s.close();}
