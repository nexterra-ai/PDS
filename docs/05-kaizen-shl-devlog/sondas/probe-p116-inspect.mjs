import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['5 kilos','5 kg','cinco','1.5','1,5','0.5','0,5','2.5','2,5','1.5 kg','1,5 kg','0.5 litros','redonda','redondo','cuadrada','cuadrado','grande','chica','chico','corta','corto','dos','2 litros','2','veinte','20 litros','regando','riego','sembrando','germinando','germinacion','trasplantando','fertilizando','abonando','acolchando','podando','cosechando','empacando','embalando','estibando','trapeando'];
  for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('nombres',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>({code:p.code,n:p.n,med:p.med,unidad:p.unidad,t:[p.code,p.n,p.d,p.cat,p.mat,p.med,p.color].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'')}));const f=w=>T.filter(x=>x.t.includes(w)).slice(0,6).map(x=>x.code+':'+x.n+'|'+x.med+'|'+x.unidad);return Object.fromEntries(['redond','cuadrad','grande','chica','corta','1.5','1,5','0.5','5 kg','cinco'].map(w=>[w,f(w)]))})()`)));
  console.log('unidades5kg',JSON.stringify(await s.ev(`PRODUCTS.filter(p=>/5\\s*kg/i.test(p.med+' '+p.n+' '+p.unidad)).map(p=>p.code+':'+p.n+'|'+p.med)`)));
}finally{s.close();}
