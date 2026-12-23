/* Shared planning tools. Personal progress remains in this browser. */
(() => {
  'use strict';
  const init = () => {
    const read = (k) => {
      try {
        return localStorage.getItem(k);
      } catch {
        return null;
      }
    };
    const write = (k, v) => {
      try {
        localStorage.setItem(k, v);
        return true;
      } catch {
        return false;
      }
    };
    const planner = document.querySelector('#digital-planner');
    if (planner) {
      const fields = [...planner.querySelectorAll('input[type=checkbox]')];
      const link = planner.querySelector('a');
      const out = planner.querySelector('output');
      const update = () => {
        const selected = fields.filter((f) => f.checked).map((f) => f.value);
        const summary = selected.length
          ? 'Project needs — ' + selected.join(', ')
          : 'Choose any topics you want to discuss.';
        out.textContent = summary;
        link.href =
          'contact.html?' + new URLSearchParams({ division: 'Digital', estimate: summary });
      };
      fields.forEach((f) => f.addEventListener('change', update));
      update();
    }
    const lawn = document.querySelector('#lawn-planner');
    if (lawn) {
      const tasks = {
        spring:
          'Assess soil and turf condition. Plan seeding and weed management where appropriate.',
        summer:
          'Review irrigation, mowing height and heat stress. Avoid unnecessary treatments during extreme heat.',
        autumn: 'Review turf recovery, soil condition and suitable seasonal seeding.',
        winter: 'Inspect drainage, equipment and dormant turf. Prepare a plan for spring.'
      };
      const select = lawn.querySelector('select');
      const out = lawn.querySelector('output');
      const update = () => {
        out.textContent = tasks[select.value] || '';
      };
      select.addEventListener('change', update);
      update();
    }
    const checklist = document.querySelector('#property-checklist');
    if (checklist) {
      const fields = [...checklist.querySelectorAll('input')];
      const out = checklist.querySelector('output');
      let saved = [];
      try {
        saved = JSON.parse(read('roeh.restore.checklist') || '[]');
      } catch {}
      if (!Array.isArray(saved)) saved = [];
      fields.forEach((f) => (f.checked = saved.includes(f.value)));
      const update = () => {
        const checked = fields.filter((f) => f.checked).map((f) => f.value);
        const ok = write('roeh.restore.checklist', JSON.stringify(checked));
        out.textContent =
          checked.length +
          ' of ' +
          fields.length +
          ' reviewed.' +
          (ok ? ' Saved in this browser.' : ' Browser storage unavailable.');
      };
      fields.forEach((f) => f.addEventListener('change', update));
      update();
    }
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
