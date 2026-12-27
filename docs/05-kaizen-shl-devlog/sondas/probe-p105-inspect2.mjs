// P-105 inspect2: de donde salen 308 de clavo/clave; casa=252.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
  console.log('keys',JSON.stringify(await s.ev(`Object.keys(PRODUCTS[0])`)));
  console.log('clav-tokens',JSON.stringify(await s.ev(`(()=>{const c={};PRODUCTS.forEach(p=>{const t=JSON.stringify(p).toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'');(t.match(/[a-z]*clav[a-z]*/g)||[]).forEach(w=>c[w]=(c[w]||0)+1)});return c})()`)));
  console.log('casa-tokens',JSON.stringify(await s.ev(`(()=>{const c={};PRODUCTS.forEach(p=>{const t=JSON.stringify(p).toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'');(t.match(/[a-z]*cas[a-z]*/g)||[]).forEach(w=>c[w]=(c[w]||0)+1)});return Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,15)})()`)));
  console.log('ejemplo',JSON.stringify(await s.ev(`PRODUCTS[0]`)).slice(0,1200));
}finally{s.close();}
