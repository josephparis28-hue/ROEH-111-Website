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
    const descriptions = ['Operate with truth.','Apply understanding.','Pursue excellence.','Honor commitments.','Care for what is entrusted.','Continually develop.','Serve with purpose.'];
    const standards = [...architecture.querySelectorAll('.purpose-standards li')];
    standards.forEach((item, i) => {
      const detail = document.createElement('details');
      const summary = document.createElement('summary');
      while (item.firstChild) summary.append(item.firstChild);
      const description = document.createElement('p');
      description.textContent = descriptions[i];
      detail.append(summary, description);
      item.append(detail);
    });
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
  main.querySelectorAll('.fa-section-title, .fa-chapter, .fa-intro, .purpose-temple, .purpose-standards, .fa-demo, .fa-kingdom-art').forEach(element => observer.observe(element));
})();
