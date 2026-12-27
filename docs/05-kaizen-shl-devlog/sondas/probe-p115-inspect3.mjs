import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
 for(const q of ['16','16 mm','16 milimetros','100','2 m','5 m','2000 gramos','25000 gramos','2 kilos','25 kilos']){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
 console.log(JSON.stringify(await s.ev(`PRODUCTS.filter(p=>['TALACHO-HACHA-2M','TALACHO-HACHA-5M','FERTILIZANTE-FOLIAR-2-KG','POLIMERO-AMARILLO-25KGS','ACIDOS-FULVICOS-25-KG','BOLEVON'].includes(p.code)||/\\d\\s*L\\b/.test(p.med||'')).map(p=>p.code+':'+p.n+'|'+p.med+'|'+p.unidad)`),null,1));
}finally{s.close();}
