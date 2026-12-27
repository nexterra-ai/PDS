import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['25 cm','25 centimetros','centimetros','100 m','100 metros','metros','kilos','gramos','milimetros','mm','1/4 pulgada','1/4','3/4 pulgada','planta','plantas','trapeador','empaque','tarima','pieza','uv','malla uv','filtro uv','mosquitero','malla mosquitera','biodegradable','reciclado','m2','10 kg','500 g','19 litros','1 litro','2 litros','20 litros','one','ten','five'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('desc-presentacion',JSON.stringify(await s.ev(`(()=>{const f=PRODUCTS.filter(p=>(p.d||'').toLowerCase().includes('presentaci'));return {n:f.length,ej:f.slice(0,3).map(p=>p.code+': '+(p.d||'').slice(0,220))}})()`)));
  console.log('nombres',JSON.stringify(await s.ev(`(()=>{const T=PRODUCTS.map(p=>({code:p.code,n:p.n,med:p.med,unidad:p.unidad,t:[p.code,p.n,p.d,p.cat,p.mat,p.med,p.unidad].join(' ').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'')}));const f=w=>T.filter(x=>x.t.includes(w)).slice(0,6).map(x=>x.code+':'+x.n+'|'+x.med+'|'+x.unidad);return Object.fromEntries(['mosquitero','m2','mm','1/4','pieza'].map(w=>[w,f(w)]))})()`)));
  console.log('unidad',JSON.stringify(await s.ev(`(()=>{const m={};PRODUCTS.forEach(p=>{m[p.unidad]=(m[p.unidad]||0)+1});return m})()`)));
}finally{s.close();}
