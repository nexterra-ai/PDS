// P-105 inspect3: campo con clavefuente / casa.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
  console.log(JSON.stringify(await s.ev(`(()=>{const out=[];PRODUCTS.forEach(p=>{Object.entries(p).forEach(([k,v])=>{const t=String(v).toLowerCase();if(t.includes('clave'))out.push(p.code+'|'+k+'|'+String(v).slice(0,160))})});return out.slice(0,8)})()`),null,1));
  console.log('conteo-campo',JSON.stringify(await s.ev(`(()=>{const c={};PRODUCTS.forEach(p=>{Object.entries(p).forEach(([k,v])=>{if(String(v).toLowerCase().includes('clave'))c[k]=(c[k]||0)+1})});return c})()`)));
  console.log('casa-campo',JSON.stringify(await s.ev(`(()=>{const c={};PRODUCTS.forEach(p=>{Object.entries(p).forEach(([k,v])=>{if(/(^|[^a-z])casa([^a-z]|$)/.test(String(v).toLowerCase()))c[k]=(c[k]||0)+1})});return c})()`)));
}finally{s.close();}
