import { launch } from '../probe-cdp.mjs';
const W = process.env.P140_URL || 'file:///home/hatch/workspace/polietilenos-del-sur/p140-work/website-index.html';
const qs = [
 // flete / paqueteria / rastreo
 'costo de flete bolsas','flete bolsas','bolsas con flete','paqueteria bolsas','bolsas por paqueteria','mensajeria bolsas','rastreo bolsas','guia de envio bolsas','tiempo de envio bolsas','envios a todo mexico bolsas','bolsas envio a todo el pais','hacen envios bolsas','shipping cost bags','delivery time bags','do you ship bags','ship to bags','bags shipping','flete','paqueteria','rastreo','shipping',
 // sobre pedido / a la medida / fabricacion
 'bolsas sobre pedido','sobre pedido bolsas','bolsas a la medida','a la medida bolsas','bolsas hechas a la medida','fabricamos bolsas','bolsas fabricadas a medida','tiempo de fabricacion bolsas','pedido especial bolsas','bolsas pedido especial','custom made bags','made to measure bags','custom size bags','bolsas personalizadas','personalizadas bolsas','bolsas con logo','bolsas impresas','impresion bolsas','custom bags','personalizadas','logo',
 // destino cultivos nuevos
 'maceta para aguacate','bolsa para aguacate','sustrato para fresa','maceta para fresa','tierra para limon','maceta para limon','bolsa para mango','fertilizante para agave','maceta para cacao','sustrato para vainilla','bolsa para guayaba','maceta para papaya','tierra para sandia','bolsa para melon','aguacate','fresa','agave','cacao',
 // sinonimos / productos
 'mecate','mecate rafia','cuerda rafia','lazo rafia','hilo rafia','estacas','estaca','tutores','tutor','alambre','grapas','malla ciclonica','tela sombra','hilo para amarrar','cuerda para amarrar',
 // regresion
 'hilo','cuerda','lazo','envio','envios','fabricacion','pedido','especial','medida','custom','bolsas impresas','impresion bolsas','bolsas','macetas','rafia','malla sombra','contra reembolso bolsas','macetas para platano','aspersora de mochila','pedido minimo bolsas','please quote bags','10 bolsas','noventa por ciento','por pieza','clavo','casa','calibre quinientos bolsas','bolsas negras','growbag','media sombra','musgo'
];
let s = await launch(W);
try {
  for (const q of qs) {
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);
    await s.sleep(180);
    console.log(JSON.stringify(q), JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim() || document.body.innerText.slice(0,80)`)));
  }
  await s.ev(`location.hash='#/'`); await s.sleep(400);
  console.log('claudia', JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return {'costo de flete bolsas':r('costo de flete bolsas'),'bolsas sobre pedido':r('bolsas sobre pedido'),'maceta para aguacate':r('maceta para aguacate'),'bolsas':r('bolsas').slice(0,3)}})()`)));
  console.log('estado', JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
} finally { s.close(); }
