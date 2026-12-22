/* ROEH interconnected visual world: lightweight, decorative SVG scenes. */
(() => {
'use strict';
const init=()=>{
 const main=document.querySelector('main'); if(!main||main.dataset.worldReady)return;
 main.dataset.worldReady='true';
 const page=location.pathname.split('/').pop().replace(/\.html$/,'')||'index';
 const studies=['baptism','studies','tongues','renew','deliverance','dreams','healing','prosperity','faith','kingdom','authority','prophecy'];
 const ns='http://www.w3.org/2000/svg';
 const make=(tag,attrs={},parent)=>{const e=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));if(parent)parent.append(e);return e;};
 // Header emblems use the same stone, metal and ink as the service models.
 // Card scenes below remain independent of these larger illustrations.
 const headerArt={
  about({shape,line,gold}){
   shape('M248 227 L400 182 L552 227 V250 L400 295 L248 250 Z');
   line('M248 227 L400 272 L552 227 M400 272 V295');
   shape('M306 207 L400 178 L494 207 V229 L400 257 L306 229 Z','paper');
   gold('M382 38 H418 V88 H483 V121 H418 V218 L400 224 L382 218 V121 H317 V88 H382 Z');
   line('M400 40 V222 M319 105 H481');
  },
  pricing({shape,line,gold}){
   shape('M295 44 H458 L505 91 V266 H295 Z');
   gold('M458 44 V91 H505 Z');
   for(let i=0;i<3;i++){
    const y=122+32*i;
    line(`M319 ${y} l6 6 12 -14 M352 ${y} H412 M447 ${y} H481`,i);
   }
   line('M319 80 H404 M319 212 H481 M416 239 H481');
  },
  contact({shape,line,gold}){
   shape('M252 126 L400 39 L548 126 V262 H252 Z');
   shape('M299 156 V77 H501 V156 L400 222 Z','paper');
   line('M331 109 H469 M331 133 H443 M331 157 H405');
   shape('M252 126 L400 222 L548 126 V262 H252 Z');
   line('M252 262 L366 200 M548 262 L434 200');
   gold('M400 193 a20 20 0 1 0 0 40 a20 20 0 1 0 0 -40');
  },
  privacy({shape,line,gold}){
   shape('M400 33 Q454 70 510 70 V144 Q510 225 400 281 Q290 225 290 144 V70 Q346 70 400 33 Z');
   line('M400 54 Q437 80 492 86 V145 Q492 216 400 261 Q308 216 308 145 V86 Q363 80 400 54 Z');
   line('M369 142 V123 a31 31 0 0 1 62 0 V142 M380 142 V123 a20 20 0 0 1 40 0 V142');
   gold('M351 142 H449 V210 H351 Z');
   shape('M396 180 a10 10 0 1 1 8 0 L408 196 H392 Z');
  },
  baptism({line,shape}){
   shape('M400 34 C379 82 341 104 341 141 A59 59 0 0 0 459 141 C459 104 421 82 400 34 Z');
   line('M360 135 Q355 165 390 181');
   for(let i=0;i<3;i++)line(`M244 ${208+i*23} q39 -20 78 0 t78 0 t78 0 t78 0`,i);
  },
  studies({gold,shape}){
   gold('M395 267 C255 227 365 127 324 96 Q364 108 371 157 Q406 86 389 31 Q469 94 437 174 Q478 149 469 107 C547 222 435 260 395 267 Z');
   shape('M400 263 Q341 227 406 159 Q402 190 429 209 Q441 239 400 263 Z');
  },
  tongues({line,gold}){
   for(let i=0;i<3;i++){
    const x=304+i*96,y=i===1?35:70;
    gold(`M${x} ${y} c45 54 37 89 0 99 c-43 -8 -36 -45 -16 -64 q9 18 15 16 q12 -19 1 -51 Z`);
   }
   for(let i=0;i<3;i++)line(`M235 ${201+i*18} C330 128 369 ${282+i*17} 469 ${201+i*18} S544 ${160+i*18} 565 ${201+i*18}`,i);
  },
  renew({shape,line,gold}){
   shape('M342 265 V222 Q258 154 319 81 C387 0 510 67 496 145 L526 187 H491 L480 232 H426 V265 Z');
   line('M400 207 Q370 169 355 134 M388 190 Q403 148 431 114');
   gold('M375 167 Q315 162 325 104 Q385 110 375 167 Z M399 153 Q390 93 459 89 Q461 150 399 153 Z');
  },
  deliverance({shape,line,gold}){
   shape('M269 261 V134 A131 100 0 0 1 531 134 V261 H487 V134 A87 67 0 0 0 313 134 V261 Z');
   shape('M313 134 L373 154 V235 L313 261 Z M487 134 L427 154 V235 L487 261 Z','paper');
   gold('M400 81 L406 103 L425 109 L406 115 L400 137 L394 115 L375 109 L394 103 Z');
   line('M373 235 L332 283 M427 235 L468 283 M373 235 H427');
  },
  dreams({gold,line}){
   gold('M429 43 A89 89 0 1 0 499 158 A82 82 0 0 1 429 43 Z');
   for(const [x,y] of [[469,72],[517,116],[285,68],[265,172]])gold(`M${x} ${y-15} l4 11 10 4 -10 4 -4 11 -4 -11 -10 -4 10 -4 Z`);
   line('M235 268 Q305 207 400 245 T565 236 M248 280 Q320 230 391 262');
  },
  healing({shape,line,gold}){
   shape('M400 268 C345 224 231 142 291 78 Q346 21 400 95 Q454 21 509 78 C569 142 455 224 400 268 Z');
   gold('M386 109 H414 V142 H448 V170 H414 V205 H386 V170 H352 V142 H386 Z');
   line('M226 158 H294 L314 128 L331 188 L348 158 M452 158 H574');
  },
  prosperity({line,gold}){
   for(const tilt of [-1,0,1]){
    const x=400+tilt*80,y=tilt?83:42;
    line(`M400 271 Q${x} 202 ${x} ${y+26}`);
    gold(`M${x} ${y} q-19 24 0 43 q19 -19 0 -43 Z`);
    for(let i=0;i<3;i++)gold(`M${x} ${y+69+30*i} q-31 -6 -33 -36 q30 6 33 36 q31 -6 33 -36 q-30 6 -33 36 Z`);
   }
  },
  faith({shape,line,gold}){
   shape('M201 258 L330 115 L365 149 L431 62 L596 258 Z');
   gold('M365 149 L431 62 L504 149 L453 119 L428 150 L407 122 Z');
   line('M431 64 V24 M416 38 H446 M384 262 Q337 226 422 212 T431 163');
  },
  kingdom({shape,gold,line}){
   shape('M284 213 L244 87 L340 142 L400 51 L460 142 L556 87 L516 213 Z');
   gold('M284 220 H516 V248 H284 Z M400 124 L421 164 L400 202 L379 164 Z');
   line('M284 213 H516 M305 245 Q400 277 495 245');
  },
  authority({gold,line}){
   gold('M373 176 A74 74 0 1 1 381 133 H554 V193 H523 V169 H494 V191 H462 V169 H377 Z M348 141 A40 40 0 1 0 268 141 A40 40 0 1 0 348 141 Z');
   line('M367 159 H538 M300 55 V31 M261 64 L244 41 M340 64 L357 41');
  },
  prophecy({shape,line,gold}){
   shape('M340 244 L349 102 H451 L460 244 Z M325 102 V64 H354 V82 H382 V64 H418 V82 H446 V64 H475 V102 Z');
   gold('M383 168 V141 A17 17 0 0 1 417 141 V168 Z');
   line('M232 276 Q400 214 568 276 M349 102 H451 M370 146 L220 119 M430 146 L580 119 M370 155 L220 188 M430 155 L580 188');
  }
 };
 let sceneCount=0;
 const scene=(kind,header=false)=>{
  const box=document.createElement('div');box.className='world-scene';box.dataset.worldScene=kind;box.setAttribute('aria-hidden','true');
  const svg=make('svg',{viewBox:'0 0 800 320',preserveAspectRatio:'xMidYMid meet',focusable:'false'},box);
  if(header && page!=='index')svg.setAttribute('viewBox','160 0 480 320');
  // Let the Bible photograph stand alone beneath a single small cross.
  if(header && kind==='life'){
   const cross=make('g',{class:'world-object'},svg);
   make('path',{
    d:'M-4 0 H4 V20 H24 V28 H4 V62 H-4 V28 H-24 V20 H-4 Z',
    transform:page==='index'?'translate(565 34)':'translate(400 33)',
    fill:'#d9be88',stroke:'#f4dfb1','stroke-width':1.5
   },cross);
   return box;
  }
  const defs=make('defs',{},svg);
  const uid='world-'+(++sceneCount);
  const glow=make('radialGradient',{id:uid},defs);
  make('stop',{offset:'0','stop-color':'#fff4ce','stop-opacity':'.8'},glow);
  make('stop',{offset:'1','stop-color':'#527e85','stop-opacity':'0'},glow);
  const light=make('ellipse',{cx:400,cy:125,rx:310,ry:155,fill:'url(#'+uid+')'},svg);
  if(header)light.setAttribute('class','world-light');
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
  if(header && Object.hasOwn(headerArt,kind)){
   const shape=(d,material)=>make('path',{class:material?'world-paper':'world-ink',
    d,fill:material?'url(#'+uid+'-stone)':'#0b3042',stroke:'#ead6a1','stroke-width':2,'fill-rule':'evenodd'
   },art);
   const gold=d=>make('path',{class:'world-gold',d,fill:'url(#'+uid+'-metal)',stroke:'#f2dfb3','stroke-width':2,'fill-rule':'evenodd'},art);
   art.setAttribute('stroke-linejoin','round');
   art.setAttribute('stroke-linecap','round');
   headerArt[kind]({shape,gold,line:path});
   Array.from(art.children).forEach((part,i)=>part.style.setProperty('--step',i));
  }
  else if(kind==='digital'){for(let i=0;i<3;i++){make('rect',{x:245+i*100,y:90+i*25,width:180-i*50,height:115-i*15,rx:8,class:'world-solid',style:'--i:'+i,fill:'url(#'+uid+'-metal)'},art);path('M '+(260+i*100)+' '+(115+i*25)+' h '+(120-i*35),i);}}
  else if(kind==='restore'){
   let step=0;
   const poly=(d,fill,zone=1)=>{
    const panel=make('path',{d,fill,stroke:'#c3a66e','stroke-width':1.5,'data-zone':zone},art);
    if(header)panel.setAttribute('style','--step:'+step++);
   };
   const wall='url(#'+uid+'-stone)';
   poly('M 250 143 L 420 185 V 266 L 250 224 Z',wall,0);
   poly('M 420 185 L 555 112 V 193 L 420 266 Z','#a99b80');
   poly('M 230 143 L 330 62 L 500 104 L 420 185 Z','url(#'+uid+'-metal)');
   poly('M 330 62 L 465 30 L 575 112 L 500 104 Z','#527e85');
   poly('M 500 104 L 575 112 L 420 185 Z','#806744');
   for(let i=0;i<4;i++)path('M '+(270+i*40)+' '+(148+i*10)+' v 81',i);
   {poly('M 305 190 L 345 200 V 248 L 305 238 Z','#123d49',0);poly('M 365 186 L 402 195 V 218 L 365 209 Z','#164c52',0);poly('M 450 185 L 490 163 V 188 L 450 210 Z','#164c52');}
   {for(const [cx,cy] of [[205,220],[590,205],[550,250]]){make('path',{d:'M '+cx+' '+cy+' v 35',stroke:'#806744','stroke-width':5},art);make('ellipse',{cx,cy:cy-12,rx:22,ry:32,fill:'#527e85',stroke:'#c3a66e','data-zone':2},art);}}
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
 const hero=main.querySelector('.stage,.subhero');
 if(hero){const graphic=scene(page==='index'?'digital':page,true);hero.append(graphic);hero.classList.add('world-hero');if(page==='index'&&'MutationObserver'in window)new MutationObserver(()=>{const kind=hero.dataset.scene;if(kind&&graphic.dataset.worldScene!==kind){const next=scene(kind,true);graphic.replaceChildren(...next.childNodes);graphic.dataset.worldScene=kind;}}).observe(hero,{attributes:true,attributeFilter:['data-scene']});}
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
 const old=explorer.querySelector(':scope > svg');if(old)old.replaceWith(scene('restore'));
 const buttons=[...explorer.querySelectorAll('button[data-area]')];
 const descriptions=['Minor drywall, painting preparation, shelving, caulking, doors and cabinets.','Eligible fence and gate repairs and exterior upkeep.','Lawn assessments, seasonal plans, seeding and landscape improvements.','Maintenance walkthroughs, general repairs and improvement planning.'];
 const choose=i=>{buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));explorer.querySelectorAll('[data-zone]').forEach(e=>e.classList.toggle('active',Number(e.dataset.zone)===i||i===3));explorer.querySelector('[data-area-title]').textContent=buttons[i].textContent;explorer.querySelector('[data-area-description]').textContent=descriptions[i];};
 buttons.forEach((b,i)=>b.addEventListener('click',()=>choose(i)));choose(0);
 }
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 if('IntersectionObserver'in window&&!motion.matches){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('world-arrived');observer.unobserve(e.target);}}),{threshold:.08});main.querySelectorAll('.world-scene,.resource-card,.journey-card,.service-tile,.planning-panel,.package,.price-preview-grid article,.value-grid article').forEach(e=>observer.observe(e));}
 if(!motion.matches&&hero){let pending=false;const update=()=>{pending=false;const rect=hero.getBoundingClientRect();if(!motion.matches&&rect.bottom>0&&rect.top<innerHeight)hero.style.setProperty('--world-scroll',Math.min(1,Math.max(0,-rect.top/Math.max(1,rect.height))));};addEventListener('scroll',()=>{if(!motion.matches&&!pending){pending=true;requestAnimationFrame(update);}}, {passive:true});update();}
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();