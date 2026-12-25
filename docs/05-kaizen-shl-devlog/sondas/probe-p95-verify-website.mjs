import { launch } from './probe-cdp.mjs';
const base='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-website/index.html';
const s=await launch(base); const {ev,sleep,send}=s;
try{ await sleep(700);
 console.log('home',JSON.stringify(await ev(`({aria:[...document.querySelectorAll('[aria-current]')].map(e=>(e.innerText||'').trim().slice(0,30)+'='+e.getAttribute('aria-current')),small:[...document.querySelectorAll('.game-alt a,.filial a')].filter(e=>e.offsetParent).map(e=>({t:e.innerText.trim().slice(0,30),h:Math.round(e.getBoundingClientRect().height)})),ox:document.documentElement.scrollWidth-innerWidth,errors:window.__errors,opened:window.__opened})`)));
 await ev(`location.hash='#/diagnostico'`); await sleep(600);
 console.log('diagnostico',JSON.stringify(await ev(`({active:document.activeElement?.tagName+':'+(document.activeElement?.innerText||'').trim().slice(0,60),aria:document.querySelectorAll('[aria-current]').length})`)));
 await ev(`location.hash='#/perfil/jardin-en-casa'`); await sleep(700);
 console.log('jardin-antes',JSON.stringify(await ev(`({cards:document.querySelectorAll('article,.card,[class*=card]').length,links:document.querySelectorAll('a[href*="#/producto"],a[href*="#/ficha"]').length,verMas:[...document.querySelectorAll('button,a')].filter(e=>/ver más/i.test(e.innerText)).map(e=>e.innerText.trim()).slice(0,3)})`)));
 await ev(`document.querySelector('[data-more-garden]')?.click()`); await sleep(600);
 console.log('jardin-despues',JSON.stringify(await ev(`({links:document.querySelectorAll('a[href*="#/producto"],a[href*="#/ficha"]').length,verMas:[...document.querySelectorAll('button,a')].filter(e=>/ver más/i.test(e.innerText)).map(e=>e.innerText.trim()).slice(0,3),active:(document.activeElement?.innerText||'').trim().slice(0,60)})`)));
 await ev(`location.hash='#/tienda'`); await sleep(700);
 console.log('tienda',JSON.stringify(await ev(`({aria:document.querySelectorAll('[aria-current]').length,count:document.querySelector('.resultcount')?.innerText,printNote:document.querySelector('.print-shop-note')?.innerText.replace(/\\n/g,' | ').slice(0,200),printNoteVisible:!!document.querySelector('.print-shop-note')?.offsetParent})`)));
 // print emulation: tarjetas ocultas, nota visible
 await send('Emulation.setEmulatedMedia',{media:'print'}); await sleep(400);
 console.log('print-tienda',JSON.stringify(await ev(`({note:getComputedStyle(document.querySelector('.print-shop-note')).display,cardsVis:[...document.querySelectorAll('#app article,#app .card')].filter(e=>getComputedStyle(e).display!=='none'&&e.getBoundingClientRect().height>0).length,footer:document.querySelector('footer.site')?getComputedStyle(document.querySelector('footer.site')).display:null})`)));
 await send('Emulation.setEmulatedMedia',{media:''}); await sleep(300);
 // CP 00xxx
 await ev(`location.hash='#/cotizador'`); await sleep(700);
 console.log('cp00123',JSON.stringify(await ev(`(()=>{const e=document.querySelector('#qCP');if(!e)return 'sin qCP';e.focus();e.value='00123';e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));return {valid:e.checkValidity(),msg:e.validationMessage,ariaInvalid:e.getAttribute('aria-invalid'),err:document.querySelector('#qError')?.innerText?.slice(0,160)}})()`)));
 await sleep(300);
 console.log('cp-corregido',JSON.stringify(await ev(`(()=>{const e=document.querySelector('#qCP');e.value='62554';e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));return {valid:e.checkValidity(),msg:e.validationMessage,ariaInvalid:e.getAttribute('aria-invalid')}})()`)));
 // toast z-index vs ClaudIA
 console.log('toast-z',JSON.stringify(await ev(`(()=>{const t=document.querySelector('.toast');return t?{z:getComputedStyle(t).zIndex}:null})()`)));
 // regresión P-94a breve
 for(const q of ['noventa por ciento','bolsa10x20','medio','medida','semilla','bolsa']){
  await ev(`location.hash='#/tienda?q='+encodeURIComponent(${JSON.stringify(q)})`); await sleep(250);
  console.log('reg',q,JSON.stringify(await ev(`document.querySelector('.resultcount')?.innerText?.split('·')[0].trim()`)));
 }
 console.log('meta',JSON.stringify(await ev(`({ox:document.documentElement.scrollWidth-innerWidth,errors:window.__errors,opened:window.__opened})`)));
} finally{s.close();}
