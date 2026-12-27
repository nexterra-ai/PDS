// P-113 inspect: destinos reales de candidatos del barrido.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['90 percent','cincuenta por ciento','50%','bolsa grande','maceta grande','cubeta grande','bolsa chica','maceta chica','barro','precio','libra','planta','fibra','19 litros','19l','20l','200 litros','200l','5 galones','galon','inch','pulgada','1/2 pulgada','media pulgada','densidad','baja densidad','turba','polvo de coco'];
  for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    const names=await s.ev(`[...document.querySelectorAll('.card h3,.card h2,.pcard h3')].slice(0,4).map(e=>e.innerText)`);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)),JSON.stringify(names));}
  console.log('fichas',JSON.stringify(await s.ev(`(()=>{const f=w=>PRODUCTS.filter(p=>[p.code,p.n,p.cat].join(' ').toLowerCase().includes(w)).map(p=>p.code+':'+p.n+'|med='+p.med+'|uni='+p.unidad);return {cubeta:f('cubeta'),bote:f('bote'),tambo:f('tambo'),garrafon:f('garrafon')}})()`),null,1));
  console.log('precio-fuente',JSON.stringify(await s.ev(`(()=>{const c={};let ej=[];PRODUCTS.forEach(p=>{['n','d','med','unidad','mat','color','fuente','cat'].forEach(k=>{if(String(p[k]||'').toLowerCase().includes('precio')){c[k]=(c[k]||0)+1;if(ej.length<3&&k!=='d')ej.push(p.code+' '+k+'='+String(p[k]).slice(0,120))}})});return {c,ej}})()`)));
  console.log('precio-d-ej',JSON.stringify(await s.ev(`PRODUCTS.filter(p=>String(p.d||'').toLowerCase().includes('precio')).slice(0,3).map(p=>p.code+':'+String(p.d).slice(0,200))`)));
  console.log('barro-campos',JSON.stringify(await s.ev(`(()=>{const out=[];PRODUCTS.forEach(p=>{Object.entries(p).forEach(([k,v])=>{if(typeof v==='string'&&v.toLowerCase().includes('barr'))out.push(p.code+' '+k+'='+v.slice(0,100))})});return out.slice(0,10)})()`)));
  console.log('libra-campos',JSON.stringify(await s.ev(`(()=>{const out=[];PRODUCTS.forEach(p=>{Object.entries(p).forEach(([k,v])=>{if(typeof v==='string'&&v.toLowerCase().includes('libra'))out.push(p.code+' '+k+'='+v.slice(0,120))})});return out})()`)));
  console.log('planta-nombres',JSON.stringify(await s.ev(`PRODUCTS.filter(p=>[p.code,p.n,p.d,p.cat].join(' ').toLowerCase().includes('planta')).map(p=>p.code+':'+p.n)`)));
}finally{s.close();}
