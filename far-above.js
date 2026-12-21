/* Progressive enhancement: content stays visible without JavaScript. */
(() => {
  'use strict';
  const main = document.querySelector('main');
  if (!main) return;
  const sections = Array.from(main.querySelectorAll(':scope > section.section'));
  sections.forEach(section => {
    if (section.querySelector('#far-above') || section.id === 'far-above') return;
    section.classList.add('fa-chapter');
    const heading = section.querySelector('h2');
    if (heading) heading.classList.add('fa-section-title');
    const intro = section.querySelector('.section-heading');
    if (intro) intro.classList.add('fa-intro');
  });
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
      const update = () => visual.style.setProperty('--demo', range.value + '%');
      range.addEventListener('input', update); update();
      figure.append(visual,label,caption); hero.after(figure);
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
  main.querySelectorAll('.fa-section-title, .fa-chapter, .fa-intro').forEach(element => observer.observe(element));
})();
