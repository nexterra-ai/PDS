import { launch } from './probe-cdp.mjs';
const W='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const cnt=`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`;
let s=await launch(W);
try{
  const qs=['quote','presente','antemano','atentamente','estimados','estimado','equipo','podrias','puedes decir','sabes','espera','respuesta','momento','price','for','cost','available','menta','hierbabuena','albahaca','cilantro','fresas','limon','mango','papaya','coche','auto','camioneta','pulverizador','atomizador','aspersor','manguera','contenedor','basura','almacenamiento','escoba','bote','guantes','polipropileno','costal','caja','tarima','rollo','regadera','tijeras','podar','gracias','de antemano','sin mas','por medio','me podrias','decir','send me','request','get a quote','how much','are','bolsas','macetas','rafia','malla','sombra para coche','malla sombra para coche','macetas para fresas','sustrato para menta','fertilizante para fresas','bolsas para mango','bolsas para limon'];
  for(const q of qs){await s.ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`);await s.sleep(90);console.log(JSON.stringify(q),JSON.stringify(await s.ev(cnt)));}
}finally{s.close();}
