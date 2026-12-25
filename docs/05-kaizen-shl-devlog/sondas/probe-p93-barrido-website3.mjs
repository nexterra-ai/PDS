import { launch } from './probe-cdp.mjs';
const base='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const queries=['medio','media','medida','medidas','medio ambiente','1/2','5/8','grapa 1/2','maceta 2','litro','litros','1 litro','metro','metros','rollo 100 metros','100 m','100m'];
const s=await launch(base+'#/tienda'); const {ev,sleep}=s;
try{ await sleep(800);
 for(const q of queries){
  await ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`); await sleep(220);
  const n=(await ev(`document.querySelector('.resultcount')?.innerText||null`))?.split('·')[0].trim();
  const codes=await ev(`[...document.querySelectorAll('.pcard')].slice(0,3).map(c=>c.getAttribute('data-goto'))`);
  console.log(JSON.stringify({q,n,codes}));
 }
 console.log('meta',JSON.stringify({errors:await ev(`window.__errors`),opened:await ev(`window.__opened`)}));
} finally{s.close();}
