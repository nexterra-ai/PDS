// P-115 inspect2: conjuntos por unidad en hay+equivalencias, 100 m real.
import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
  console.log(JSON.stringify(await s.ev(`(()=>{
    const fold=x=>String(x||'').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/×/g,'x');
    const hay=p=>{let h=fold(p.code+' '+p.n+' '+(p.mat||'')+' '+(p.color||'')+' '+(p.med||'')+' '+(p.unidad||'')+' '+(typeof pdsDescHayES==='function'?pdsDescHayES(p.d):p.d)); return h+' '+(typeof pdsUnitEquivES==='function'?pdsUnitEquivES(h):'');};
    const T=PRODUCTS.map(p=>({code:p.code,n:p.n,med:p.med,unidad:p.unidad,h:hay(p)}));
    const set=re=>T.filter(x=>re.test(x.h));
    const info=a=>({n:a.length,ej:a.slice(0,8).map(x=>x.code+'|'+x.med+'|'+x.unidad)});
    return {
      equiv:typeof pdsUnitEquivES, desc:typeof pdsDescHayES,
      L:info(set(/\\d[\\s-]*(l|lt|lts)(?![a-z])/)),
      G:info(set(/\\d[\\s-]*(g|gr|grs)(?![a-z])/)),
      M:info(set(/\\d[\\s-]*(m|mt|mts)(?![a-z])/)),
      KG:info(set(/\\d[\\s-]*(kg|kgs)(?![a-z])|por kg/)),
      ML:info(set(/\\d[\\s-]*ml(?![a-z])/)),
      CM100:T.filter(x=>/\\b100\\b/.test(x.h)).slice(0,10).map(x=>x.code+'|'+x.n+'|'+x.med),
      bolsaL:set(/\\d[\\s-]*(l|lt|lts)(?![a-z])\\s/).filter(x=>/bolsa/.test(x.h)).map(x=>x.code),
      macetaL:set(/\\d[\\s-]*(l|lt|lts)(?![a-z])\\s/).filter(x=>/maceta/.test(x.h)).map(x=>x.code),
      g500:set(/\\d[\\s-]*(g|gr|grs)(?![a-z])\\s/).filter(x=>/\\b500\\b/.test(x.h)).length,
      l19:set(/\\d[\\s-]*(l|lt|lts)(?![a-z])\\s/).filter(x=>/\\b19\\b/.test(x.h)).map(x=>x.code),
      m100:set(/\\d[\\s-]*(m|mt|mts)(?![a-z])\\s/).filter(x=>/\\b100\\b/.test(x.h)).map(x=>x.code+'|'+x.med)
    };})()`),null,1));
}finally{s.close();}
