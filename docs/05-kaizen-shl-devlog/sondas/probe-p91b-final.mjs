import { launch } from './probe-cdp.mjs';
const BASE='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
async function trial(label,link){
 const {ev,sleep,close}=await launch(BASE+'#gobierno');
 try{ await sleep(700);
  const base=await ev(`(()=>({opps:document.getElementById('g-k-opps')?.innerText,marcasBase:(document.getElementById('g-opps').innerText.match(/LINK NO VÁLIDO/g)||[]).length,skip:!!document.getElementById('skipLink'),overflowX:document.documentElement.scrollWidth-innerWidth}))()`);
  await ev(`(()=>{const set=(id,v)=>{const e=document.getElementById(id);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));};set('go-dep','ZZZ Dep P91');set('go-link',${JSON.stringify(link)});document.getElementById('go-add').click();})()`);
  await sleep(300);
  console.log(label,'base',JSON.stringify(base),JSON.stringify(await ev(`(()=>{const cards=[...document.querySelectorAll('#g-opps > *')];const card=cards.find(c=>c.innerText.includes('ZZZ Dep P91'));return{msg:document.getElementById('go-msg').innerText,card:card?card.innerText.slice(0,320):'NO CARD',anchors:card?[...card.querySelectorAll('a')].map(a=>a.getAttribute('href')):[],marca:card?card.innerText.includes('LINK NO VÁLIDO'):false}})()`)),'errors',await ev(`window.__errors`),'opened',await ev(`window.__opened`));
 }finally{close();}
}
await trial('valido https','https://example.gob.mx/bases');
await trial('javascript','javascript:alert(1)');
await trial('sin esquema','example.gob.mx/bases');
await trial('texto libre','portal de compras del estado');
await trial('vacio','');
await trial('data uri','data:text/html,<b>x</b>');
