import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['invernadero','sombra','malla sombra','bolsa vivero','maceta','charola','caja','bolsa','cubeta','manguera','goteo','gotero','aspersor','microaspersor','fertilizante','sustrato','germinacion','vivero','malla','fleje','emplaye','riego','poda','empaque','almacen','mascarilla','pot','tape','plastic','roll','red','tela'];
  for(const q of qs){
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(110);
    console.log('search',JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
  console.log('claudiaEN',JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return {'greenhouse':r('greenhouse').slice(0,3),'tray':r('tray').slice(0,3),'bag':r('bag').slice(0,3),'hose':r('hose').slice(0,3),'seed':r('seed').slice(0,3),'mesh':r('mesh').slice(0,3)}})()`)));
}finally{s.close();}
