import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 const qs=['asa','bolsa de asa','maya','super','sol','mar','red','cal','luz','sal','sur','rio','pie','fin','uva','ajo','ojo','te','bolsa con asa','garrafon','fleje','plastico','hogar','sombra'];
 for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(150);
  console.log(JSON.stringify(q),JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)),
   JSON.stringify(await s.ev(`[...document.querySelectorAll('a[href*="#/producto/"]')].slice(0,3).map(a=>a.getAttribute('href'))`)));}
 console.log('nombres-asa-real',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>({code:p.code,n:p.n,d:p.d||''}));return T.filter(x=>/\\basa\\b|con asa|de asa/i.test(x.n+' '+x.d)).slice(0,10)})()`)));
 console.log('vocab-ita',JSON.stringify(await s.ev(`(()=>{const words=new Set();PRODUCTS.forEach(p=>[p.n,p.d,p.cat].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').split(/[^a-z]+/).forEach(w=>{if(/it[ao]s?$/.test(w)&&w.length>5)words.add(w)}));return [...words].slice(0,40)})()`)));
 console.log('claudia',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return {'maya':r('maya').slice(0,3),'bolsita':r('bolsita').slice(0,3),'asa':r('asa').slice(0,3),'casa sombra':r('casa sombra').slice(0,3),'flejar':r('flejar').slice(0,3),'botellon':r('botellon').slice(0,3),'hule':r('hule').slice(0,3)}})()`)));
}finally{s.close();}
