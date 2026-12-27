import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
  for(const q of ['1,5','2,5','15','25','1.5','2.5','0,5','3,5','3.5']){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(150);
    console.log(q,JSON.stringify(await s.ev(`[...document.querySelectorAll('a[href*="#/producto/"],.card a')].slice(0,4).map(a=>a.getAttribute('href'))`)),
      JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));}
  console.log('decimales catalogo',JSON.stringify(await s.ev(`(()=>{const re=/\\d+[.,]\\d+/g;const out=[];PRODUCTS.forEach(p=>{const t=[p.n,p.med,p.d].join(' ');const m=t.match(re);if(m)out.push(p.code+':'+m.join(','))});return out.slice(0,30)})()`)));
}finally{s.close();}
