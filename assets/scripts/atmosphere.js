/* Progressive enhancement: content stays visible without JavaScript. */
(() => {
  'use strict';
  const main = document.querySelector('main');
  if (!main) return;
  const sections = Array.from(main.querySelectorAll(':scope > section.section'));
  sections.forEach((section) => {
    if (
      section.querySelector('#far-above') ||
      section.id === 'far-above' ||
      section.getAttribute('aria-labelledby') === 'far-above'
    )
      return;
    section.classList.add('fa-chapter');
    const heading = section.querySelector('h2');
    if (heading) heading.classList.add('fa-section-title');
    const intro = section.querySelector('.section-heading');
    if (intro) intro.classList.add('fa-intro');
  });
  const architecture = main.querySelector('.purpose-architecture');
  if (architecture) {
    const network = architecture.querySelector('.living-network');
    const pillars = [...architecture.querySelectorAll('.purpose-pairs details')];
    if (network && pillars.length === 12) {
      const links = [...network.querySelectorAll('[data-pillar]')];
      const fibers = [...network.querySelectorAll('.network-fiber')];
      const select = (index, updateHash = false) => {
        const related = new Set([
          index,
          (index + 1) % 12,
          (index + 11) % 12,
          (index + 4) % 12,
          (index + 8) % 12
        ]);
        pillars.forEach((detail, i) => {
          detail.closest('li').hidden = i !== index;
          detail.open = i === index;
        });
        links.forEach((link) => {
          const i = Number(link.dataset.pillar);
          if (i === index) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
          link.classList.toggle('is-connected', i !== index && related.has(i));
        });
        fibers.forEach((fiber) => {
          const from = Number(fiber.dataset.from),
            to = Number(fiber.dataset.to);
          const active = from === index || to === index;
          fiber.classList.toggle('is-lit', active);
          fiber.classList.toggle('is-related', !active && related.has(from) && related.has(to));
          if (fiber.parentElement.classList.contains('standard-arm'))
            fiber.parentElement.classList.toggle('is-lit', active);
        });
        if (updateHash) history.replaceState(null, '', '#' + pillars[index].id);
      };
      network.classList.add('network-ready');
      links.forEach((link) =>
        link.addEventListener('click', (event) => {
          event.preventDefault();
          select(Number(link.dataset.pillar), true);
        })
      );
      const fromHash = () => {
        const match = pillars.findIndex((detail) => '#' + detail.id === location.hash);
        if (match >= 0) select(match);
      };
      addEventListener('hashchange', fromHash);
      select(
        Math.max(
          0,
          pillars.findIndex((detail) => '#' + detail.id === location.hash)
        )
      );
    }
  }
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches)
    return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('fa-arrived');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0, rootMargin: '0px 0px -10% 0px' }
  );
  main
    .querySelectorAll('.fa-section-title, .fa-chapter, .fa-intro, .living-network, .fa-kingdom-art')
    .forEach((element) => observer.observe(element));
})();
