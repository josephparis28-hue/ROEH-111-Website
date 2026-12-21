/* Shared planning tools. Personal progress remains in this browser. */
(() => {
'use strict';
const init=()=>{
 const read=k=>{try{return localStorage.getItem(k)}catch{return null}};
 const write=(k,v)=>{try{localStorage.setItem(k,v);return true}catch{return false}};
 const planner=document.querySelector('#digital-planner');
 if(planner){
 const fields=[...planner.querySelectorAll('input[type=checkbox]')],link=planner.querySelector('a'),out=planner.querySelector('output');
 const update=()=>{const selected=fields.filter(f=>f.checked).map(f=>f.value);const summary=selected.length?'Project requirements: '+selected.join(', '):'No requirements selected yet.';out.textContent=summary;link.href='contact.html?'+new URLSearchParams({division:'Digital',estimate:summary});};
 fields.forEach(f=>f.addEventListener('change',update));update();
 }
 const lawn=document.querySelector('#lawn-planner');
 if(lawn){
 const tasks={spring:'Assess soil and turf condition; plan seeding and weed management where appropriate.',summer:'Review irrigation, mowing height and heat stress; avoid unnecessary treatments during extreme heat.',autumn:'Review turf recovery, soil condition and suitable seasonal seeding.',winter:'Inspect drainage, equipment and dormant turf; prepare a plan for spring.'};
 const select=lawn.querySelector('select'),out=lawn.querySelector('output');const update=()=>out.textContent=tasks[select.value];select.addEventListener('change',update);update();
 }
 const checklist=document.querySelector('#property-checklist');
 if(checklist){const fields=[...checklist.querySelectorAll('input')],out=checklist.querySelector('output');let saved=[];try{saved=JSON.parse(read('roeh.restore.checklist')||'[]')}catch{}if(!Array.isArray(saved))saved=[];fields.forEach(f=>f.checked=saved.includes(f.value));const update=()=>{const checked=fields.filter(f=>f.checked).map(f=>f.value);const ok=write('roeh.restore.checklist',JSON.stringify(checked));out.textContent=checked.length+' of '+fields.length+' reviewed.'+(ok?' Saved in this browser.':' Browser storage unavailable.');};fields.forEach(f=>f.addEventListener('change',update));update();}
 const dashboard=document.querySelector('#study-dashboard');
 if(dashboard){const rows=dashboard.querySelectorAll('[data-progress-study]');rows.forEach(row=>{const id=row.dataset.progressStudy,legacy=id==='studies',prefix='roeh.life.'+(legacy?'':id+'.');const n=Number(read(prefix+'duration'));const duration=[7,21,40].includes(n)?n:40;let count=0;for(let i=0;i<duration;i++){const key=legacy?prefix+'plan.'+duration+'.'+i:prefix+duration+'.day.'+(i+1);if(read(key)==='yes')count++;}row.querySelector('progress').max=duration;row.querySelector('progress').value=count;row.querySelector('span').textContent=count+' / '+duration+' days';});}
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();