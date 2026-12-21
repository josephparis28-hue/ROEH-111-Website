/* Progressive enhancement: content stays visible without JavaScript. */
(() => {
  'use strict';
  const main = document.querySelector('main');
  if (!main) return;
  const sections = Array.from(main.querySelectorAll(':scope > section.section'));
  sections.forEach(section => {
    if (section.querySelector('#far-above') || section.id === 'far-above' || section.getAttribute('aria-labelledby') === 'far-above') return;
    section.classList.add('fa-chapter');
    const heading = section.querySelector('h2');
    if (heading) heading.classList.add('fa-section-title');
    const intro = section.querySelector('.section-heading');
    if (intro) intro.classList.add('fa-intro');
  });
  const architecture = main.querySelector('.purpose-architecture');
  if (architecture) {
    const pillars = [...architecture.querySelectorAll('.purpose-pillars details')];
    const columns = [...architecture.querySelectorAll('.purpose-columns span')];
    const sync = () => pillars.forEach((detail, i) => {
      columns[i]?.classList.toggle('is-lit', detail.open || detail.matches(':focus-within'));
    });
    pillars.forEach(detail => {
      detail.addEventListener('toggle', sync);
      detail.addEventListener('focusin', sync);
      detail.addEventListener('focusout', () => requestAnimationFrame(sync));
    });
    sync();
    const standards = [...architecture.querySelectorAll('.purpose-standards details')];
    const arms = [...architecture.querySelectorAll('.standard-arm')];
    const syncStandards = () => standards.forEach((detail,i)=>arms[i]?.classList.toggle('is-lit',detail.open || detail.matches(':focus-within')));
    standards.forEach(detail=>{detail.addEventListener('toggle',syncStandards);detail.addEventListener('focusin',syncStandards);detail.addEventListener('focusout',()=>requestAnimationFrame(syncStandards));});
    syncStandards();
  }
  const branch = document.body.dataset.branch;
  if (branch === 'digital' || branch === 'restore') {
    const hero = main.querySelector('.subhero');
    if (hero) {
      const figure = document.createElement('figure');
      figure.className = 'fa-demo';
      const label = document.createElement('label');
      label.textContent = branch === 'digital' ? 'Preview responsive layout width' : 'Explore concept to finish';
      const range = document.createElement('input');
      range.type = 'range'; range.min = '0'; range.max = '100'; range.value = '50';
      label.append(range);
      const visual = document.createElement('div');
      visual.className = 'fa-demo-visual';
      visual.setAttribute('aria-hidden','true');
      visual.innerHTML = branch === 'digital' ? '<div class="fa-device"><i></i><b></b><span></span><span></span></div>' : '<div class="fa-house"><i></i><b></b></div>';
      const caption = document.createElement('figcaption');
      caption.textContent = 'Illustrative concept, not a completed client project.';
      const stages=branch==='digital'?['Mobile layout','Tablet layout','Desktop layout']:['Assessment','Preparation','Restoration','Completion'];
      const status=document.createElement('output');status.className='fa-demo-status';status.setAttribute('aria-live','polite');
      const update = () => {visual.style.setProperty('--demo', range.value + '%');const step=Math.round(Number(range.value)*(stages.length-1)/100);status.textContent=stages[step];range.setAttribute('aria-valuetext',stages[step]);if(branch==='restore'){visual.dataset.concept='property-'+step;document.dispatchEvent(new CustomEvent('roeh:concept',{detail:{visual,kind:visual.dataset.concept}}));}controls.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===step)));};
      const controls=document.createElement('div');controls.className='fa-demo-controls';
      stages.forEach((stage,i)=>{const button=document.createElement('button');button.type='button';button.textContent=stage;button.addEventListener('click',()=>{range.value=String(Math.round(i*100/(stages.length-1)));update();});controls.append(button);});
      range.addEventListener('input', update); update();
      figure.append(visual,label,controls,status,caption); hero.after(figure);
    }
  }
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('fa-arrived');
      observer.unobserve(entry.target);
    });
  }, {threshold: 0, rootMargin: '0px 0px -10% 0px'});
  main.querySelectorAll('.fa-section-title, .fa-chapter, .fa-intro, .purpose-temple, .purpose-standards, .fa-demo, .fa-kingdom-art').forEach(element => observer.observe(element));
})();
