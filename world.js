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
 let sceneCount=0;
 const scene=(kind)=>{
  const box=document.createElement('div');box.className='world-scene';box.dataset.worldScene=kind;box.setAttribute('aria-hidden','true');
  const svg=make('svg',{viewBox:'0 0 800 320',preserveAspectRatio:'xMidYMid meet',focusable:'false'},box);
  const defs=make('defs',{},svg);
  const uid='world-'+(++sceneCount);
  const glow=make('radialGradient',{id:uid},defs);
  make('stop',{offset:'0','stop-color':'#fff4ce','stop-opacity':'.8'},glow);
  make('stop',{offset:'1','stop-color':'#527e85','stop-opacity':'0'},glow);
  make('ellipse',{cx:400,cy:125,rx:310,ry:155,fill:'url(#'+uid+')'},svg);
  const group=make('g',{class:'world-depth'},svg);
  for(let i=0;i<7;i++){const x=365-i*43,y=38+i*18;make('path',{d:'M '+x+' 275 V '+(y+35)+' Q 400 '+(y-65)+' '+(800-x)+' '+(y+35)+' V 275',class:'world-arch',style:'--i:'+i},group);}
  for(let i=0;i<9;i++)make('path',{d:'M 400 155 L '+(i*100)+' 320',class:'world-ray',style:'--i:'+i},group);
  const metal=make('linearGradient',{id:uid+'-metal',x1:'0%',y1:'0%',x2:'100%',y2:'100%'},defs);
  ['#fff4ce','#c3a66e','#806744','#e8d8b0'].forEach((c,i)=>make('stop',{offset:i/3,'stop-color':c},metal));
  const stone=make('linearGradient',{id:uid+'-stone',x1:'0%',y1:'0%',x2:'0%',y2:'100%'},defs);
  make('stop',{offset:0,'stop-color':'#f3f1eb'},stone);make('stop',{offset:1,'stop-color':'#a99b80'},stone);
  const base=make('g',{class:'world-foundation'},svg);
  make('ellipse',{cx:400,cy:286,rx:245,ry:25,fill:'#061923',opacity:'.65'},base);
  make('path',{d:'M 165 264 L 400 225 L 635 264 V 279 L 400 318 L 165 279 Z',fill:'url(#'+uid+'-metal)'},base);
  make('path',{d:'M 165 264 L 400 225 L 635 264 L 400 303 Z',fill:'url(#'+uid+'-stone)',stroke:'#e8d8b0'},base);
  const art=make('g',{class:'world-object'},svg);
  const path=(d,i=0)=>make('path',{d,class:'world-trace',style:'--i:'+i},art);
  const circle=(x,y,r,i=0)=>make('circle',{cx:x,cy:y,r,class:'world-node',style:'--i:'+i},art);
  if(kind==='digital'){for(let i=0;i<3;i++){make('rect',{x:245+i*100,y:90+i*25,width:180-i*50,height:115-i*15,rx:8,class:'world-solid',style:'--i:'+i,fill:'url(#'+uid+'-metal)'},art);path('M '+(260+i*100)+' '+(115+i*25)+' h '+(120-i*35),i);}}
  else if(kind==='restore'||kind.startsWith('property-')){
   const stage=kind==='restore'?3:Number(kind.slice(-1));
   const poly=(d,fill)=>make('path',{d,fill,stroke:'#c3a66e','stroke-width':1.5},art);
   const wall=stage===0?'#123d49':stage===1?'#806744':'url(#'+uid+'-stone)';
   poly('M 250 143 L 420 185 V 266 L 250 224 Z',wall);
   poly('M 420 185 L 555 112 V 193 L 420 266 Z',stage<2?'#123d49':'#a99b80');
   poly('M 230 143 L 330 62 L 500 104 L 420 185 Z',stage<2?'#123d49':'url(#'+uid+'-metal)');
   poly('M 330 62 L 465 30 L 575 112 L 500 104 Z',stage<2?'#123d49':'#527e85');
   poly('M 500 104 L 575 112 L 420 185 Z','#806744');
   for(let i=0;i<4;i++)path('M '+(270+i*40)+' '+(148+i*10)+' v 81',i);
   if(stage>=2){poly('M 305 190 L 345 200 V 248 L 305 238 Z','#123d49');poly('M 365 186 L 402 195 V 218 L 365 209 Z','#164c52');poly('M 450 185 L 490 163 V 188 L 450 210 Z','#164c52');}
   if(stage===3){for(const [cx,cy] of [[205,220],[590,205],[550,250]]){make('path',{d:'M '+cx+' '+cy+' v 35',stroke:'#806744','stroke-width':5},art);make('ellipse',{cx,cy:cy-12,rx:22,ry:32,fill:'#527e85',stroke:'#c3a66e'},art);}}
  }
  else if(kind==='repair'){path('M 275 70 L 525 260 M 275 260 L 525 70');circle(400,165,35);}
  else if(kind==='interior'){path('M 220 270 V 65 H 580 V 270 Z M 400 65 V 270 M 240 145 H 380 M 420 205 H 560');}
  else if(kind==='exterior'){for(let i=0;i<7;i++)path('M '+(190+i*70)+' 270 V 100 l 12 -18 l 12 18 V 270',i);path('M 190 155 H 635 M 190 225 H 635');}
  else if(kind==='landscape'){for(let i=0;i<5;i++){const x=240+i*80;path('M '+x+' 275 V 150 Q '+(x-50)+' 100 '+x+' 65 Q '+(x+50)+' 100 '+x+' 150',i);}path('M 160 275 H 640');}
  else if(kind==='assessment'){path('M 280 55 H 520 V 275 H 280 Z');for(let i=0;i<4;i++){const y=105+i*42;path('M 310 '+y+' l 10 10 l 18 -22 M 355 '+y+' H 490',i);}}
  else if(kind==='baptism'){for(let i=0;i<7;i++)path('M 100 '+(125+i*23)+' Q 250 '+(65+i*23)+' 400 '+(125+i*23)+' T 700 '+(125+i*23),i);circle(400,80,35);}
  else if(kind==='studies'){for(let i=0;i<5;i++){const w=65-i*9;path('M 400 45 Q '+(400+w)+' 130 '+(400+w)+' 185 Q 400 285 '+(400-w)+' 185 Q '+(400-w)+' 125 400 45',i);}}
  else if(kind==='tongues'){for(let i=0;i<9;i++)path('M 110 '+(100+i*15)+' C 250 '+(10+i*15)+' 310 '+(240-i*9)+' 400 160 S 570 '+(10+i*15)+' 690 '+(100+i*15),i);}
  else if(kind==='renew'){for(let i=0;i<7;i++)path('M 120 '+(55+i*32)+' L '+(240+i*15)+' '+(260-i*25)+' Q 400 160 680 '+(55+i*32),i);}
  else if(kind==='deliverance'){path('M 170 270 V 70 H 325 V 270 M 475 270 V 70 H 630 V 270');path('M 325 70 L 245 105 V 285 L 325 270 M 475 70 L 555 105 V 285 L 475 270');}
  else if(kind==='dreams'){for(let i=0;i<12;i++){const a=i*2.4;circle(400+Math.cos(a)*(50+i*12),140+Math.sin(a)*(35+i*5),3+i%4,i);}path('M 170 280 Q 400 120 630 280');}
  else if(kind==='healing'){for(let i=0;i<8;i++){const a=i*Math.PI/4;path('M 400 160 L '+(400+100*Math.cos(a))+' '+(160+100*Math.sin(a)),i);}circle(400,160,100);circle(400,160,65);}
  else if(kind==='prosperity'){for(let i=0;i<7;i++){const x=220+i*60;path('M '+x+' 280 V '+(95+Math.abs(i-3)*15),i);circle(x,95+Math.abs(i-3)*15,18,i);}}
  else if(kind==='faith'){path('M 400 160 V 45 M 400 90 L 320 55 M 400 110 L 480 70');for(let i=0;i<7;i++)path('M 400 160 Q '+(220+i*60)+' 210 '+(160+i*80)+' 290',i);}
  else if(kind==='authority'){for(let i=0;i<6;i++){const w=180-i*25,y=270-i*36;path('M '+(400-w)+' '+y+' H '+(400+w)+' L '+(400+w-20)+' '+(y-18)+' H '+(400-w+20)+' Z',i);}circle(400,45,22);}
  else if(kind==='prophecy'){path('M 120 160 H 680');for(let i=0;i<7;i++){const x=130+i*90;circle(x,160,13,i);path('M '+x+' 160 V '+(i%2?235:85),i);}}
  else if(kind==='kingdom'){for(let i=0;i<5;i++){const x=220+i*90;path('M '+x+' 270 V '+(90+Math.abs(i-2)*25)+' H '+(x+60)+' V 270',i);}path('M 190 270 H 650 M 180 285 H 660');}
  else {for(let i=0;i<12;i++){const a=i*Math.PI/6,x=400+190*Math.cos(a),y=160+105*Math.sin(a);path('M 400 160 L '+x+' '+y,i);circle(x,y,9,i);}circle(400,160,35);}
  return box;
 };
 // Reuse the dimensional scene renderer for interactive concept stages.
 document.addEventListener('roeh:concept',event=>{
 const {visual,kind}=event.detail;visual.replaceChildren(scene(kind));
 });
 main.querySelectorAll('[data-concept]').forEach(visual=>visual.replaceChildren(scene(visual.dataset.concept)));
 const hero=main.querySelector('.stage,.subhero');
 if(hero){const graphic=scene(page==='index'?'digital':page);hero.append(graphic);hero.classList.add('world-hero');if(page==='index'&&'MutationObserver'in window)new MutationObserver(()=>{const kind=hero.dataset.scene;if(kind&&graphic.dataset.worldScene!==kind){const next=scene(kind);graphic.replaceChildren(...next.childNodes);graphic.dataset.worldScene=kind;}}).observe(hero,{attributes:true,attributeFilter:['data-scene']});}
 if(page==='life'){
 const directory=main.querySelector('#bible-studies');if(directory){const map=document.createElement('div');map.className='world-study-map';const visual=scene('baptism');map.append(visual);
 const panel=document.createElement('div');panel.className='world-related';
 const select=document.createElement('select');select.setAttribute('aria-label','Explore related Bible studies');
 titles.forEach((title,i)=>{const option=document.createElement('option');option.value=i;option.textContent=title;select.append(option);});
 const results=document.createElement('div');results.className='world-related-links';
 const update=()=>{const i=Number(select.value);const next=scene(studies[i]);visual.replaceChildren(...next.childNodes);visual.dataset.worldScene=studies[i];results.replaceChildren();Array.from({length:4},(_,offset)=>(i+offset)%studies.length).forEach(j=>{const a=document.createElement('a');a.href=studies[j]+'.html';a.textContent=titles[j];if(j===i){a.className='world-selected-study';a.setAttribute('aria-current','true');}results.append(a);});};
 select.addEventListener('change',update);panel.append(select,results);map.append(panel);directory.append(map);update();}}
 if(studies.includes(page)){
 const guide=main.querySelector('.guide');const lessons=guide?[...guide.querySelectorAll('article[id^="piece-"]')].filter(a=>a.querySelector('h2')):[];
 if(lessons.length){const nav=document.createElement('nav');nav.className='world-lesson-nav';nav.setAttribute('aria-label','Study lesson navigation');const title=document.createElement('strong');title.textContent='Journey Through the Word';const links=document.createElement('div');lessons.forEach((article,i)=>{const a=document.createElement('a');a.href='#'+article.id;a.textContent=String(i+1).padStart(2,'0');a.setAttribute('aria-label',article.querySelector('h2').textContent);links.append(a);});nav.append(title,links);guide.prepend(nav);}
 }

 // Supporting illustrations use the same lightweight scene system.
 if(page==='life'){
 main.querySelectorAll('.resource-card[id^="starter-"]').forEach(card=>{
 const i=Number(card.id.split('-').pop())-1;
 if(studies[i]&&!card.querySelector('.world-scene'))card.prepend(scene(studies[i]));
 });
 }
 if(page==='restore'){
 const kinds=['repair','interior','exterior','landscape','assessment','restore'];
 main.querySelectorAll('#restore-services .service-tile').forEach((card,i)=>{if(kinds[i])card.prepend(scene(kinds[i]));});
 }
 if(page==='digital'){
 const kinds=['digital','assessment','digital','repair','digital','authority'];
 main.querySelectorAll('#digital-services .service-tile').forEach((card,i)=>{if(!card.querySelector('.world-scene'))card.prepend(scene(kinds[i%kinds.length]));});
 }
 const explorer=main.querySelector('.restore-explorer');
 if(explorer){
 const buttons=[...explorer.querySelectorAll('button[data-area]')];
 const descriptions=['Minor drywall, painting preparation, shelving, caulking, doors and cabinets.','Eligible fence and gate repairs and exterior upkeep.','Lawn assessments, seasonal plans, seeding and landscape improvements.','Maintenance walkthroughs, general repairs and improvement planning.'];
 const choose=i=>{buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));explorer.querySelectorAll('[data-zone]').forEach(e=>e.classList.toggle('active',Number(e.dataset.zone)===i||i===3));explorer.querySelector('[data-area-title]').textContent=buttons[i].textContent;explorer.querySelector('[data-area-description]').textContent=descriptions[i];};
 buttons.forEach((b,i)=>b.addEventListener('click',()=>choose(i)));choose(0);
 }
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 if('IntersectionObserver'in window&&!motion.matches){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('world-arrived');observer.unobserve(e.target);}}),{threshold:.08});main.querySelectorAll('.world-scene,.resource-card,.journey-card,.service-tile,.planning-panel').forEach(e=>observer.observe(e));}
 if(!motion.matches&&hero){let pending=false;const update=()=>{pending=false;const rect=hero.getBoundingClientRect();if(!motion.matches&&rect.bottom>0&&rect.top<innerHeight)hero.style.setProperty('--world-scroll',Math.min(1,Math.max(0,-rect.top/Math.max(1,rect.height))));};addEventListener('scroll',()=>{if(!motion.matches&&!pending){pending=true;requestAnimationFrame(update);}}, {passive:true});update();}
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();