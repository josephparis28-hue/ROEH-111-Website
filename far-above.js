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
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('fa-arrived');
      observer.unobserve(entry.target);
    });
  }, {threshold: 0, rootMargin: '0px 0px -10% 0px'});
  main.querySelectorAll('.fa-section-title, .fa-chapter, .fa-intro, .purpose-temple, .purpose-standards, .fa-kingdom-art').forEach(element => observer.observe(element));
})();
