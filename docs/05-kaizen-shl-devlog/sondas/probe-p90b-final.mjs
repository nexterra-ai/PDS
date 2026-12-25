import { launch } from './probe-cdp.mjs';
const BASE='file:///home/hatch/workspace/ts-spaces/polietilenos-del-sur-crm-erp-unit-economics-saas-ops/index.html';
async function trial(label,extra){
 const {ev,sleep,close}=await launch(BASE+'#gobierno');
 try{ await sleep(700);
  const obj={'gp-nombre':'ZZZ Persona P90','gp-cargo':'Compras','gp-dep':'SEPOMEX','gp-fuente':'Directorio oficial','gp-confianza':'Verificado — fuente oficial','gp-fecha':'2026-12-20',...extra};
  await ev(`(()=>{const v=${JSON.stringify(obj)};for(const k in v){const e=document.getElementById(k);e.value=v[k];e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));}document.getElementById('gp-add').click();})()`);
  await sleep(300);
  console.log(label,JSON.stringify(await ev(`(()=>({count:document.getElementById('gp-count').innerText,msg:document.getElementById('gp-msg').innerText,card:document.getElementById('g-people').innerText.split('ZZZ')[1]?.slice(0,400)}))()`)),'errors',await ev(`window.__errors`),'opened',await ev(`window.__opened`));
 }finally{close();}
}
await trial('fecha hoy-ish 2026-12-20',{});
await trial('fecha futura 2099',{'gp-fecha':'2099-01-01'});
await trial('fecha manana 2026-12-25',{'gp-fecha':'2026-12-25'});
await trial('fecha vacia',{'gp-fecha':''});
await trial('fecha vieja 2020',{'gp-fecha':'2020-01-01'});
