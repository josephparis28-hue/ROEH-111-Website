// Each number selects a reading on the page. Keep the passages and questions in one place.
function studyReadingPlans(pieces, shortLessons = [2, 6, 11]) {
  const first = pieces.map((piece) => piece[0]);
  return {
    7: [
      first.slice(0, 2),
      first.slice(2, 4),
      first.slice(4, 6),
      first.slice(6, 8),
      first.slice(8, 10),
      [first[10]],
      [first[11]]
    ],
    21: pieces.flatMap((piece, index) =>
      piece.slice(0, shortLessons.includes(index) ? 1 : 2).map((reading) => [reading])
    ),
    40: pieces.flat().map((reading) => [reading])
  };
}

(() => {
  const root = document.querySelector('.guide');
  if (!root) return;
  const articles = Array.from(root.querySelectorAll('article'));
  if (articles.length !== 12 || articles.some((article) => !article.querySelector('.reading')))
    return;
  const study = document.body.dataset.study;
  if (!study) return;
  // Preserve the original Holy Spirit schedule and browser storage keys.
  const spirit = study === 'spirit';
  const pieces = articles.map((article) => Array.from(article.querySelectorAll('.reading')));
  const paths = studyReadingPlans(pieces, spirit ? [3, 5, 11] : undefined);
  const select = root.querySelector('#duration');
  const days = root.querySelector('#days');
  const meter = root.querySelector('progress');
  const status = root.querySelector('#count');
  if (!select || !days || !meter || !status || !root.querySelector('#plan')) return;
  if (
    Object.entries(paths).some(
      ([n, plan]) =>
        plan.length !== Number(n) ||
        plan.some(
          (day) =>
            !day.length ||
            day.some(
              (reading) =>
                !reading || !reading.querySelector('strong') || !reading.querySelector('p')
            )
        )
    )
  )
    return;
  const prefix = spirit ? 'roeh.life.' : 'roeh.life.' + study + '.';
  function get(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }
  function save(key, value) {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
      return true;
    } catch {
      return false;
    }
  }
  function update(stored) {
    meter.max = Number(select.value);
    meter.value = days.querySelectorAll('input:checked').length;
    status.textContent =
      meter.value +
      ' of ' +
      meter.max +
      ' days complete.' +
      (stored ? ' Progress stays in this browser.' : ' Storage unavailable. Changes may be lost.');
  }
  function agendaItem(reading) {
    const item = document.createElement('li');
    const article = reading.closest('article');
    const link = document.createElement('a');
    link.href = '#' + article.id;
    link.textContent = article.querySelector('h2').textContent;
    item.append(link, document.createElement('br'));
    reading.querySelectorAll('a').forEach((a, i) => {
      if (i) item.append(' · ');
      item.append(a.cloneNode(true));
    });
    item.append(reading.querySelector('p').cloneNode(true));
    return item;
  }
  function draw() {
    const n = select.value;
    days.replaceChildren();
    let next;
    paths[n].forEach((readings, i) => {
      const key = spirit ? prefix + 'plan.' + n + '.' + i : prefix + n + '.day.' + (i + 1);
      const row = document.createElement('details');
      const summary = document.createElement('summary');
      const list = document.createElement('ol');
      const label = document.createElement('label');
      const check = document.createElement('input');
      check.type = 'checkbox';
      check.checked = get(key) === 'yes';
      if (!next && !check.checked) next = row;
      function mark() {
        summary.textContent =
          'Day ' +
          (i + 1) +
          ' · ' +
          readings[0].querySelector('strong').textContent.slice(5) +
          (check.checked ? ' ✓ Complete' : '');
      }
      mark();
      check.onchange = () => {
        mark();
        update(save(key, check.checked ? 'yes' : null));
      };
      readings.forEach((reading) => list.append(agendaItem(reading)));
      label.append(check, ' Mark day ' + (i + 1) + ' as read');
      row.append(summary, list, label);
      days.append(row);
    });
    (next || days.firstElementChild).open = true;
    update(save(prefix + 'duration', n));
  }
  const controls = document.createElement('div');
  controls.className = 'study-tools';
  const label = document.createElement('label');
  label.textContent = 'Text size ';
  const size = document.createElement('select');
  [
    ['1', 'Standard'],
    ['1.12', 'Large'],
    ['1.25', 'Extra large']
  ].forEach(([v, t]) => {
    const option = new Option(t, v);
    size.add(option);
  });
  const storedSize = get('roeh.life.readingSize');
  if (['1', '1.12', '1.25'].includes(storedSize)) size.value = storedSize;
  const applySize = () => {
    root.style.fontSize = size.value + 'rem';
    save('roeh.life.readingSize', size.value);
  };
  size.addEventListener('change', applySize);
  applySize();
  label.append(size);
  controls.append(label);
  const print = document.createElement('button');
  print.type = 'button';
  print.textContent = 'Print study';
  print.onclick = () => window.print();
  controls.append(print);
  root.prepend(controls);
  const previous = get(prefix + 'duration');
  if (['7', '21', '40'].includes(previous)) select.value = previous;
  select.onchange = draw;
  draw();
  root.querySelector('#plan').hidden = false;
  articles.forEach((article, i) => {
    // The original introduction on receiving-the-holy-spirit.html shares the first journal.
    const key =
      study === 'tongues' && i === 0 ? 'roeh.life.notes.piece-13' : prefix + 'notes.' + article.id;
    const field = article.querySelector('textarea');
    const message = article.querySelector('[role=status]');
    if (
      !field ||
      !message ||
      !article.querySelector('[data-save]') ||
      !article.querySelector('[data-clear]') ||
      !article.querySelector('details')
    )
      return;
    const readNotes = () => {
      field.value = get(key) || '';
    };
    readNotes();
    let dirty = false;
    field.oninput = () => {
      dirty = true;
      message.textContent = 'Unsaved changes';
    };
    article.querySelector('[data-save]').onclick = () => {
      dirty = !save(key, field.value);
      message.textContent = dirty
        ? 'Could not save. Copy your notes before leaving.'
        : 'Saved in this browser.';
    };
    article.querySelector('[data-clear]').onclick = () => {
      if (!confirm('Delete the saved notes and draft for this lesson?')) return;
      if (save(key, null)) {
        field.value = '';
        dirty = false;
        message.textContent = 'Notes deleted.';
      } else message.textContent = 'Could not delete saved notes.';
    };
    window.addEventListener('storage', (event) => {
      if (event.key !== key) return;
      if (!dirty) readNotes();
      message.textContent = dirty
        ? 'Notes changed in another tab. Saving here will replace them.'
        : 'Updated from another tab.';
    });
    article.querySelector('details').hidden = false;
  });
})();
