import { launch } from '../probe-cdp.mjs';
const W = process.env.P149_URL || 'file:///home/hatch/workspace/polietilenos-del-sur/p149-work/website-index.html';
const qs = [
 // suministro recurrente / abasto / trazabilidad
 'contrato de suministro bolsas','suministro continuo bolsas','abasto bolsas','reabastecimiento bolsas','pedido recurrente bolsas','pedido programado bolsas','compra recurrente bolsas','supply agreement bags','blanket order bags','standing order bags','recurring order bags','lead time bags',
 'control de calidad bolsas','inspeccion bolsas','trazabilidad bolsas','numero de lote bolsas','muestreo bolsas','quality control bags','lot number bags','batch bags',
 // credito comercial / consignacion
 'credito comercial bolsas','linea de credito bolsas','consignacion bolsas','open account bags','trade credit bags','consignment bags','net 60 bags',
 // bolsa destino nuevo
 'bolsa para lonche','bolsa para desayuno','bolsa para oficina','bolsa para escuela','bolsa para universidad','bolsa para trabajo','bolsa para playa','bolsa para alberca','bolsa para camping','bolsa para pesca','lunch bags','school bags','beach bags','office bags',
 // malla destino nuevo
 'malla para ventana','malla para puerta','malla para techo','malla para vivero','malla para invernadero','window screen','screen mesh',
 // costal destino/material nuevo
 'costal para carbon','costal para lena','costal para maiz','costal para cafe','costal para nueces','costal de yute','burlap bags','jute bags','woven bags','pp woven bags',
 // sustrato/fertilizante/charola destino nuevo
 'sustrato para orquideas','sustrato para cactus','sustrato para suculentas','fertilizante para cesped','fertilizante para pasto','fertilizante para rosas','fertilizante para orquideas','charola para lechuga','charola para tomate',
 // bote/caja/cubeta destino nuevo
 'bote para reciclaje','bote para organico','caja para archivo','caja para almacenamiento','cubeta para trapear','recycling bin','compost bin','storage tote',
 // maceta/rafia/fleje nuevo
 'maceta para escaleras','maceta para colgar','hanging planter','wall planter','rafia para pacas','fleje para tarimas','fleje para pallets','strapping band',
 // solos / estrechos / regresion
 'suministro','consignacion','lonche','yute','orquideas','reciclaje','bolsas','macetas','rafia','malla sombra','bolsas negras','10 bolsas','noventa por ciento','por pieza','clavo','bolsa biodegradable','trash bags','dog waste bags','pet waste bags','maceta para balcon','maceta para ventana','malla para mosquitos','malla para estacionamiento','costal para semillas','contrato marco bolsas','bolsa para mascotas','malla para gallinero','charola para microgreens','rfq bags','bolsa para dulces','costal para arena','muestra bolsas','cintilla de riego','bolsa camiseta','venta al mayoreo bolsas','constancia de situacion fiscal bolsas','propagation tray'
];
let s = await launch(W);
try {
  for (const q of qs) {
    await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);
    await s.sleep(140);
    console.log(JSON.stringify(q), JSON.stringify(await s.ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim() || document.body.innerText.slice(0,80)`)));
  }
  await s.ev(`location.hash='#/'`); await s.sleep(400);
  console.log('claudia', JSON.stringify(await s.ev(`(()=>{const f=window.ClaudIA?.search; if(!f)return 'sin ClaudIA'; const r=q=>f(q,8).map(x=>x.n?.code||x.n?.id||x.n?.name); return {'contrato de suministro bolsas':r('contrato de suministro bolsas'),'bolsa para lonche':r('bolsa para lonche'),'bolsas':r('bolsas').slice(0,3)}})()`)));
  console.log('estado', JSON.stringify(await s.ev(`({ox:document.documentElement.scrollWidth-innerWidth,err:window.__errors,opened:window.__opened})`)));
} finally { s.close(); }
