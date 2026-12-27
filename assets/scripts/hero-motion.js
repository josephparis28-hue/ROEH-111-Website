// Positions use the approved artwork's 1672 × 941 coordinate system.
(() => {
  const hero = document.querySelector('.stage, .digital-hero, .restore-hero');
  if (!hero || !window.ResizeObserver || !window.IntersectionObserver) return;
  const home = hero.classList.contains('stage');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const stacked = matchMedia(
    home
      ? '(max-width: 640px), (max-width: 1050px) and (orientation: portrait)'
      : '(max-width: 640px)'
  );
  const scene = () => (home ? hero.dataset.scene : document.body.dataset.branch);
  const routes = [
    'M922 708 C1140 586 844 593 1256 514 S702 409 1047 283',
    'M1013 657 C1220 528 888 571 1260 502 S841 389 1105 230',
    'M1348 448 Q1292 318 1165 300 Q1108 300 1047 283',
    'M1047 283 Q1086 205 1165 300 Q1358 116 1465 166',
    'M1348 448 Q1413 268 1540 281 Q1528 204 1465 166'
  ];
  const nodes = [
    [1047, 283],
    [1165, 300],
    [1348, 448],
    [1465, 166],
    [1540, 281]
  ];
  const ns = 'http://www.w3.org/2000/svg';
  function draw(parent, tag, attrs) {
    const el = document.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
    parent.append(el);
    return el;
  }
  function trace(svg, d) {
    draw(svg, 'path', { d, pathLength: 100, class: 'gold-trail' });
  }
  function network(svg) {
    trace(
      svg,
      'M1400 747 Q1150 678 920 684 C630 620 1350 670 1030 605 S1490 500 1290 440 S865 365 1110 222'
    );
    routes.forEach((d, i) => {
      const line = draw(svg, 'path', { d, pathLength: 100, class: 'signal' });
      line.style.animationDelay = i * 0.32 + 's';
    });
    nodes.forEach(([cx, cy], i) => {
      const ring = draw(svg, 'circle', { cx, cy, r: 7, class: 'beacon' });
      ring.style.animationDelay = 1.4 + i * 0.46 + 's';
    });
  }
  function water(svg) {
    trace(svg, 'M817 925 C600 733 1370 675 1050 493 S1080 467 977 362 Q963 281 1002 169');
    // Reflections widen toward the viewer along the two bends in the river.
    const banks = [
      [421, 953, 57],
      [465, 1030, 69],
      [521, 1110, 67],
      [573, 1107, 116],
      [625, 991, 117],
      [678, 941, 131],
      [743, 1050, 118],
      [817, 1060, 135],
      [905, 1025, 128]
    ];
    banks.forEach(([y, x, w], i) => {
      for (let j = 0; j < 5; j++) {
        const cx = x + w * Math.sin(i * 7 + j * 4) * 0.74;
        const cy = y + (j - 2) * (4 + i * 0.8);
        const size = (5 + i * 1.4) * (1 + 0.36 * Math.sin(i + j));
        const glint = draw(svg, 'path', {
          class: 'ripple',
          d: 'M' + (cx - size) + ' ' + cy + ' q' + size + ' -3 ' + 2 * size + ' 0'
        });
        glint.style.animationDelay = i * 0.24 + j * 0.13 + 's';
      }
    });
    draw(svg, 'ellipse', { cx: 1240, cy: 545, rx: 440, ry: 188, class: 'renewal' });
  }
  let layer,
    visible = false,
    played;
  function fit() {
    if (!layer) return;
    const width = hero.clientWidth,
      height = hero.clientHeight;
    const small = stacked.matches;
    const h = small
      ? home
        ? Math.max(layer.parentElement.clientHeight, (width * 941) / 1672)
        : 340
      : Math.max(height, (width * 941) / 1672);
    const w = (h * 1672) / 941;
    Object.assign(layer.style, {
      width: w + 'px',
      height: h + 'px',
      left: (width - w) * (small ? 0.72 : 0.66) + 'px',
      top: (small ? 0 : (height - h) / 2) + 'px'
    });
  }
  function refresh() {
    if (layer && visible && !document.hidden && !reduced.matches && played === scene()) return;
    layer?.remove();
    layer = null;
    const kind = scene();
    if (kind === 'life') played = null;
    if (!visible || document.hidden || reduced.matches || !['digital', 'restore'].includes(kind))
      return;
    if (played === kind) return;
    played = kind;
    const host = home ? hero.querySelector('[data-background="' + kind + '"]') : hero;
    layer = draw(host, 'svg', {
      'aria-hidden': true,
      focusable: false,
      class: 'hero-motion',
      viewBox: '0 0 1672 941'
    });
    fit();
    if (home) {
      // Three branches meet at the horizon of each active landscape.
      const [x, y] = kind === 'digital' ? [1105, 230] : [953, 421];
      for (const offset of [-100, 0, 100]) {
        draw(layer, 'path', {
          class: 'converge',
          pathLength: 100,
          d: `M${x - 300} ${y + offset + 90} Q${x - 140} ${y + offset} ${x} ${y}`
        });
      }
    }
    (kind === 'digital' ? network : water)(layer);
  }
  new ResizeObserver(fit).observe(hero);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  }).observe(hero);
  if (home)
    new MutationObserver(refresh).observe(hero, {
      attributes: true,
      attributeFilter: ['data-scene']
    });
  reduced.addEventListener('change', refresh);
  stacked.addEventListener('change', fit);
  document.addEventListener('visibilitychange', refresh);
})();
