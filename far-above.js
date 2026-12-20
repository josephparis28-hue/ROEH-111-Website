/* Progressive enhancement: content stays visible without JavaScript. */
(() => {
  'use strict';
  const main = document.querySelector('main');
  if (!main) return;
  const sections = Array.from(main.querySelectorAll(':scope > section.section'));
  sections.forEach(section => {
    if (section.querySelector('#far-above') || section.id === 'far-above') return;
    const heading = section.querySelector('h2');
    if (heading) heading.classList.add('fa-section-title');
  });
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('fa-arrived');
      observer.unobserve(entry.target);
    });
  }, {threshold: 0.2});
  main.querySelectorAll('.fa-section-title').forEach(heading => observer.observe(heading));
})();
