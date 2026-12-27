import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
let s=await launch(W);
try{
 await s.ev(`location.hash='#/tienda'`); await s.sleep(600);
 console.log(await s.ev(`(()=>{const out={};
  const pick=(label,fn)=>{out[label]=PRODUCTS.filter(fn).slice(0,8).map(p=>({code:p.code,n:p.n,med:p.med,unidad:p.unidad,d:(p.d||'').slice(0,90)}))};
  pick('1000g',p=>/1000\\s*g(?![a-z])/i.test([p.n,p.med,p.unidad,p.d].join(' ')));
  pick('2500g',p=>/2500\\s*g(?![a-z])/i.test([p.n,p.med,p.unidad,p.d].join(' ')));
  pick('1l-adj',p=>/(^|[^0-9.])1\\s*(l|lt|lts|litros?)(?![a-z])/i.test([p.n,p.med,p.unidad,p.d].join(' ')));
  pick('2l-adj',p=>/(^|[^0-9.])2\\s*(l|lt|lts|litros?)(?![a-z])/i.test([p.n,p.med,p.unidad,p.d].join(' ')));
  pick('10kg-adj',p=>/10\\s*(kg|kgs|kilos?)(?![a-z])/i.test([p.n,p.med,p.unidad,p.d].join(' ')));
  pick('100cm-adj',p=>/100\\s*(cm|cms)(?![a-z])/i.test([p.n,p.med,p.unidad,p.d].join(' ')));
  pick('1m-adj',p=>/(^|[^0-9.])1\\s*(m|mt|mts|metros?)(?![a-z])/i.test([p.n,p.med,p.unidad,p.d].join(' ')));
  return JSON.stringify(out,null,1)})()`));
}finally{s.close();}
