/* ROEH interconnected visual world: lightweight, decorative SVG scenes. */
(() => {
'use strict';
const init=()=>{
 const main=document.querySelector('main'); if(!main||main.dataset.worldReady)return;
 main.dataset.worldReady='true';
 const page=location.pathname.split('/').pop().replace(/\.html$/,'')||'index';
 const studies=['baptism','studies','tongues','renew','deliverance','dreams','healing','prosperity','faith','kingdom','authority','prophecy'];
 const titles=['Water Baptism','Receiving the Holy Spirit','Speaking in Tongues','Renewing the Mind','Deliverance','Dreams','Divine Healing','Biblical Prosperity','Living by Faith','The Kingdom of Heaven','Spiritual Authority','End-Time Prophecy'];
 const ns='http://www.w3.org/2000/svg';
 const make=(tag,attrs={},parent)=>{const e=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));if(parent)parent.append(e);return e;};
 const scene=(kind)=>{
  const box=document.createElement('div');box.className='world-scene';box.dataset.worldScene=kind;box.setAttribute('aria-hidden','true');
  const svg=make('svg',{viewBox:'0 0 800 320',preserveAspectRatio:'xMidYMid meet',focusable:'false'},box);
  const group=make('g',{class:'world-depth'},svg);
  for(let i=0;i<7;i++){const x=400-i*43,y=38+i*18;make('path',{d:'M '+x+' 275 V '+(y+35)+' Q 400 '+(y-65)+' '+(800-x)+' '+(y+35)+' V 275',class:'world-arch',style:'--i:'+i},group);}
  for(let i=0;i<9;i++)make('path',{d:'M 400 155 L '+(i*100)+' 320',class:'world-ray',style:'--i:'+i},group);
  const art=make('g',{class:'world-object'},svg);
  const path=(d,i=0)=>make('path',{d,class:'world-trace',style:'--i:'+i},art);
  const circle=(x,y,r,i=0)=>make('circle',{cx:x,cy:y,r,class:'world-node',style:'--i:'+i},art);
  if(kind==='digital'){for(let i=0;i<3;i++){make('rect',{x:245+i*100,y:90+i*25,width:180-i*50,height:115-i*15,rx:8,class:'world-solid',style:'--i:'+i},art);path('M '+(260+i*100)+' '+(115+i*25)+' h '+(120-i*35),i);}}
  else if(kind==='restore'){path('M 230 145 L 400 45 L 570 145 V 260 H 230 Z');for(let i=0;i<4;i++)path('M '+(265+i*90)+' 145 V 260',i);path('M 230 145 H 570 M 230 200 H 570');}
  else if(['baptism','tongues','studies','healing'].includes(kind)){for(let i=0;i<8;i++)path('M 150 '+(100+i*18)+' Q 275 '+(20+i*18)+' 400 '+(100+i*18)+' T 650 '+(100+i*18),i);}
  else if(['faith','prosperity'].includes(kind)){path('M 400 265 V 75');for(let i=0;i<6;i++){const y=95+i*22;path('M 400 '+y+' Q '+(320-i*12)+' '+(y-40)+' '+(275-i*12)+' '+(y-30),i);path('M 400 '+y+' Q '+(480+i*12)+' '+(y-40)+' '+(525+i*12)+' '+(y-30),i);}}
  else if(['renew','deliverance','dreams','authority','prophecy'].includes(kind)){for(let i=0;i<6;i++){const w=40+i*27,y=75+i*30;path('M '+(400-w)+' '+y+' L 400 '+(y-28)+' L '+(400+w)+' '+y+' L 400 '+(y+28)+' Z',i);}}
  else {for(let i=0;i<12;i++){const a=i*Math.PI/6,x=400+190*Math.cos(a),y=160+105*Math.sin(a);path('M 400 160 L '+x+' '+y,i);circle(x,y,9,i);}circle(400,160,35);}
  return box;
 };
 const hero=main.querySelector('.stage,.subhero');
 if(hero){const graphic=scene(page==='index'?'digital':page);hero.append(graphic);hero.classList.add('world-hero');if(page==='index'&&'MutationObserver'in window)new MutationObserver(()=>{const kind=hero.dataset.scene;if(kind&&graphic.dataset.worldScene!==kind){const next=scene(kind);graphic.replaceChildren(...next.childNodes);graphic.dataset.worldScene=kind;}}).observe(hero,{attributes:true,attributeFilter:['data-scene']});}
 if(page==='life'||page==='resources'){
 const directory=main.querySelector('#bible-studies');if(directory){const map=document.createElement('div');map.className='world-study-map';const visual=scene('kingdom');map.append(visual);const links=document.createElement('nav');links.className='world-study-links';links.setAttribute('aria-label','Twelve Bible study pathways');studies.forEach((s,i)=>{const a=document.createElement('a');a.href=s+'.html';a.textContent=String(i+1).padStart(2,'0')+' · '+titles[i];links.append(a);});map.append(links);directory.insertBefore(map,directory.querySelector('h3'));}}
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 if('IntersectionObserver'in window&&!motion.matches){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('world-arrived');observer.unobserve(e.target);}}),{threshold:.08});main.querySelectorAll('.world-scene,.guide article,.resource-card,.journey-card,.purpose-architecture').forEach(e=>observer.observe(e));}
 if(!motion.matches&&hero){let pending=false;const update=()=>{pending=false;const rect=hero.getBoundingClientRect();if(rect.bottom>0&&rect.top<innerHeight)hero.style.setProperty('--world-scroll',Math.min(1,Math.max(0,-rect.top/Math.max(1,rect.height))));};addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(update);}}, {passive:true});update();}
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();