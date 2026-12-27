const { chromium } = require('playwright');
const { AxeBuilder } = require('@axe-core/playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { execFileSync } = require('node:child_process');

// Compare the actual rendered positions of every homepage showcase piece across scenes.
async function checkShowcaseAlignment(browser) {
  fs.mkdirSync('showcase-screenshots', { recursive: true });
  const cases = [
    [320, 568, 'reduce'],
    [390, 844, 'reduce'],
    [640, 800, 'reduce'],
    [641, 800, 'reduce'],
    [768, 1024, 'reduce'],
    [1024, 1366, 'reduce'],
    [1024, 768, 'reduce'],
    [1050, 1200, 'reduce'],
    [1051, 1200, 'reduce'],
    [1440, 900, 'reduce'],
    [390, 844, 'no-preference'],
    [768, 1024, 'no-preference'],
    [1440, 900, 'no-preference']
  ];
  const tolerance = 2;
  const near = (actual, expected, label) =>
    assert(Math.abs(actual - expected) <= tolerance, label + ': ' + actual + ' vs ' + expected);
  for (const [width, height, reducedMotion] of cases) {
    const stackedArt = width <= 640 || (width <= 1050 && height >= width);
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion });
    try {
      await page.goto('http://127.0.0.1:8080/index.html');
      await page.evaluate(() => document.fonts.ready);
      const scripture = await page
        .locator('section[aria-labelledby="kingdom-purpose"]')
        .evaluate((section) => {
          const row = section.querySelector('.kingdom-scripture-references');
          const bounds = (element) => {
            const { left, top, right, bottom } = element.getBoundingClientRect();
            return { left, top, right, bottom };
          };
          return {
            heading: bounds(section.querySelector('h2')),
            row: bounds(row),
            links: [...row.querySelectorAll('a')].map((link) => ({
              ...bounds(link),
              text: link.textContent.trim(),
              href: link.href
            })),
            separators: [...row.querySelectorAll('.kingdom-scripture-separator')].map(
              (separator) => getComputedStyle(separator).display
            )
          };
        });
      const scriptureLabel = width + 'x' + height + ': Scripture references';
      assert.deepEqual(
        scripture.links.map((link) => [link.text, link.href]),
        [
          ['Matthew 6:33 — NKJV', 'https://www.blueletterbible.org/nkjv/mat/6/33/'],
          ['1 Corinthians 3:11 — NKJV', 'https://www.blueletterbible.org/nkjv/1co/3/11/'],
          ['Ephesians 2:6 — NKJV', 'https://www.blueletterbible.org/nkjv/eph/2/6/']
        ]
      );
      near(scripture.links[0].left, scripture.heading.left, scriptureLabel + ' heading alignment');
      for (const [i, link] of scripture.links.entries()) {
        assert(link.right <= scripture.row.right + tolerance, scriptureLabel + ' overflow');
        if (width <= 820) {
          near(link.left, scripture.heading.left, scriptureLabel + ' stacked left edges');
          if (i > 0)
            assert(link.top >= scripture.links[i - 1].bottom, scriptureLabel + ' stacked overlap');
        } else {
          near(link.top, scripture.links[0].top, scriptureLabel + ' inline alignment');
          if (i > 0)
            assert(link.left > scripture.links[i - 1].right, scriptureLabel + ' inline overlap');
        }
      }
      assert(
        scripture.separators.every((display) => (display === 'none') === (width <= 820)),
        scriptureLabel + ' responsive separators'
      );
      const stage = page.locator('.stage');
      const buttons = stage.locator('.showcase-switcher button');
      let baseline;
      for (const [i, kind] of ['digital', 'restore', 'life'].entries()) {
        await buttons.nth(i).click();
        await page.waitForFunction(
          (scene) =>
            document.querySelector('.stage')?.dataset.scene === scene &&
            document.querySelector('.stage .world-heading')?.dataset.worldScene === scene,
          kind
        );
        await page.locator('.showcase-copy').evaluate(async (copy) => {
          await Promise.all(copy.getAnimations({ subtree: true }).map((a) => a.finished.catch(() => {})));
        });
        // Camera scale and crossfades are intentional transient transforms, not layout shifts.
        // Measure settled geometry while retaining and checking the original motion layer.
        await stage.locator('.stage-background').evaluateAll(async (images) => {
          await Promise.all(images.flatMap((image) => image.getAnimations()).map((a) => a.finished.catch(() => {})));
        });
        if (reducedMotion === 'no-preference' && kind !== 'life') {
          await stage.locator('.hero-motion').waitFor({ state: 'attached' });
        }
        const layout = await stage.evaluate((el) => {
          const stageBox = el.getBoundingClientRect();
          const active = el.querySelector('.showcase-panel:not([hidden])');
          const rect = (item) => {
            const b = item.getBoundingClientRect();
            return {
              x: b.left - stageBox.left,
              y: b.top - stageBox.top,
              width: b.width,
              height: b.height,
              right: b.right - stageBox.left,
              bottom: b.bottom - stageBox.top
            };
          };
          const q = (sel) => rect(active.querySelector(sel));
          const image = el.querySelector('[data-background="' + el.dataset.scene + '"]');
          const motion = image.querySelector('.hero-motion');
          return {
            stage: rect(el),
            graphic: rect(image),
            graphicOverflow: getComputedStyle(image).overflow,
            copy: rect(el.querySelector('.showcase-copy')),
            label: q('.eyebrow'),
            heading: q('h2'),
            description: q('p'),
            actions: q('.stage-actions'),
            primary: q('.stage-actions .button'),
            secondary: q('.stage-actions a:last-child'),
            selectors: rect(el.querySelector('.showcase-switcher')),
            selectorButtons: [...el.querySelectorAll('.showcase-switcher button')].map(rect),
            motion: motion && rect(motion),
            hiddenSafe: [...el.querySelectorAll('.showcase-panel[hidden]')].every(
              (panel) =>
                panel.inert &&
                (getComputedStyle(panel).visibility === 'hidden' ||
                  getComputedStyle(panel).display === 'none')
            ),
            activeSafe: !active.inert && !active.hidden,
            scrollWidth: document.documentElement.scrollWidth
          };
        });
        const label = width + 'x' + height + ' ' + reducedMotion + ' ' + kind;
        assert(layout.hiddenSafe && layout.activeSafe, label + ': inactive content must remain inaccessible');
        assert(layout.scrollWidth <= width + tolerance, label + ': horizontal overflow');
        for (const part of ['copy', 'label', 'heading', 'description', 'primary', 'secondary', 'selectors']) {
          const box = layout[part];
          assert(box.x >= -tolerance && box.right <= layout.stage.width + tolerance, label + ': ' + part + ' outside frame');
          assert(box.y >= -tolerance && box.bottom <= layout.stage.height + tolerance, label + ': ' + part + ' outside stage');
        }
        assert(layout.heading.y >= layout.label.bottom - tolerance, label + ': label overlaps heading');
        assert(layout.description.y >= layout.heading.bottom - tolerance, label + ': heading overlaps description');
        assert(layout.actions.y >= layout.description.bottom - tolerance, label + ': description overlaps actions');
        assert(layout.selectors.y >= layout.actions.bottom - tolerance, label + ': actions overlap selectors');
        for (const button of layout.selectorButtons) {
          near(button.y, layout.selectorButtons[0].y, label + ': selector row');
          near(button.width, layout.selectorButtons[0].width, label + ': equal selector widths');
        }
        if (stackedArt) {
          assert.equal(layout.graphicOverflow, 'hidden', label + ': animation must stay inside the artwork frame');
          assert(layout.graphic.bottom <= layout.label.y + tolerance, label + ': image overlaps copy');
        }
        if (width <= 640) {
          assert(layout.secondary.y >= layout.primary.bottom - tolerance, label + ': mobile button overlap');
          near(layout.primary.x, layout.secondary.x, label + ': mobile button left edges');
          near(layout.primary.width, layout.secondary.width, label + ': mobile button widths');
          near(layout.primary.x, layout.selectors.x, label + ': mobile control left edges');
          near(layout.primary.right, layout.selectors.right, label + ': mobile control right edges');
          assert(layout.primary.height >= 44 && layout.secondary.height >= 44, label + ': mobile touch targets');
        } else {
          near(
            layout.primary.y + layout.primary.height / 2,
            layout.secondary.y + layout.secondary.height / 2,
            label + ': desktop action centers'
          );
        }
        if (reducedMotion === 'reduce' || kind === 'life') {
          assert(!layout.motion, label + ': unnecessary motion layer');
        }
        if (layout.motion) {
          const g = layout.graphic;
          const motionHeight = Math.max(g.height, (g.width * 941) / 1672);
          const motionWidth = (motionHeight * 1672) / 941;
          near(layout.motion.width, motionWidth, label + ': artwork and animation width');
          near(layout.motion.height, motionHeight, label + ': artwork and animation height');
          near(layout.motion.x, g.x + (g.width - motionWidth) * (stackedArt ? 0.72 : 0.66), label + ': artwork and animation x');
          near(layout.motion.y, g.y + (stackedArt ? 0 : (g.height - motionHeight) / 2), label + ': artwork and animation y');
        }
        if (baseline) {
          for (const part of ['stage', 'graphic', 'copy', 'label', 'heading', 'description', 'actions', 'primary', 'secondary', 'selectors']) {
            near(layout[part].x, baseline[part].x, label + ': ' + part + ' x');
            near(layout[part].y, baseline[part].y, label + ': ' + part + ' y');
          }
          for (const part of ['stage', 'graphic', 'copy', 'actions', 'primary', 'secondary', 'selectors']) {
            near(layout[part].width, baseline[part].width, label + ': ' + part + ' width');
            near(layout[part].height, baseline[part].height, label + ': ' + part + ' height');
          }
        } else {
          baseline = layout;
        }
        console.log('Showcase alignment PASS', label, JSON.stringify({
          graphic: layout.graphic,
          label: layout.label,
          heading: layout.heading,
          description: layout.description,
          primary: layout.primary,
          secondary: layout.secondary,
          selectors: layout.selectors
        }));
        if (reducedMotion === 'reduce') {
          await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
          if (layout.stage.height > height) {
            await page.screenshot({
              path: 'showcase-screenshots/' + kind + '-' + width + 'x' + height + '-top.jpg',
              type: 'jpeg',
              quality: 82,
              animations: 'disabled'
            });
          }
          await stage.screenshot({
            path: 'showcase-screenshots/' + kind + '-' + width + 'x' + height + '.jpg',
            type: 'jpeg',
            quality: 82,
            animations: 'disabled'
          });
        }
      }
    } finally {
      await page.close();
    }
  }
}

execFileSync('python3', ['tools/check_site.py'], { stdio: 'inherit' });
(async () => {
  const browser = await chromium.launch(
    process.env.CHROMIUM_EXECUTABLE_PATH
      ? { executablePath: process.env.CHROMIUM_EXECUTABLE_PATH, args: ['--no-sandbox'] }
      : {}
  );
  const failures = [];
  fs.mkdirSync('preview-screenshots', { recursive: true });
  try {
    await checkShowcaseAlignment(browser);
    for (const [width, reducedMotion] of [
      [320, 'reduce'],
      [390, 'reduce'],
      [768, 'reduce'],
      [390, 'no-preference'],
      [1440, 'reduce'],
      [1440, 'no-preference']
    ]) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion });
      const redirects = {
        'resources.html': 'life.html#life-reflection',
        'faq.html': 'pricing.html#common-questions',
        'work.html': 'digital.html#our-work',
        'baptism.html': 'water-baptism.html',
        'studies.html': 'receiving-the-holy-spirit.html',
        'tongues.html': 'speaking-in-tongues.html',
        'renew.html': 'renewing-the-mind.html',
        'healing.html': 'divine-healing.html',
        'prosperity.html': 'biblical-prosperity.html',
        'faith.html': 'living-by-faith.html',
        'kingdom.html': 'kingdom-of-heaven.html',
        'authority.html': 'spiritual-authority.html',
        'prophecy.html': 'end-time-prophecy.html'
      };
      for (const file of fs.readdirSync('.').filter((f) => f.endsWith('.html'))) {
        const page = await context.newPage();
        const errors = [];
        const resourceErrors = [];
        page.on('response', (r) => {
          if (r.url().startsWith('http://127.0.0.1:8080/') && r.status() >= 400)
            resourceErrors.push(r.status() + ' ' + r.url());
        });
        page.on('pageerror', (e) => errors.push(e.message));
        try {
          const response = await page.goto('http://127.0.0.1:8080/' + file);
          assert(response.ok(), 'HTTP error');
          if (redirects[file]) {
            await page.waitForURL('http://127.0.0.1:8080/' + redirects[file], {
              waitUntil: 'load'
            });
            if (redirects[file].includes('#'))
              assert.equal(
                await page.locator('#' + redirects[file].split('#')[1]).count(),
                1,
                'Missing redirect destination'
              );
          }
          await page.locator('main').waitFor({ state: 'attached' });
          assert(await page.locator('main').count(), 'Missing main');
          const overflow = await page.evaluate(() => {
            const width = innerWidth;
            return {
              width,
              scrollWidth: document.documentElement.scrollWidth,
              elements: [...document.querySelectorAll('body *')]
                .map((el) => {
                  const rect = el.getBoundingClientRect();
                  return {
                    tag: el.tagName,
                    id: el.id,
                    class: el.getAttribute('class'),
                    left: Math.round(rect.left),
                    right: Math.round(rect.right),
                    width: Math.round(rect.width),
                    scrollWidth: el.scrollWidth,
                    clientWidth: el.clientWidth
                  };
                })
                .filter((el) => el.right > width + 2 || el.left < -2)
                .sort((a, b) => b.right - a.right)
                .slice(0, 20)
            };
          });
          assert(
            overflow.scrollWidth <= overflow.width + 2,
            'Horizontal overflow: ' + JSON.stringify(overflow)
          );
          if (!redirects[file] && file !== '404.html') {
            assert.equal(
              await page.locator('main > :is(.stage,.subhero) > .world-heading').count(),
              1,
              'Expected one heading-only overlay'
            );
            const background = (await page.locator('.subhero').count())
              ? await page
                  .locator('.subhero')
                  .evaluate((el) => getComputedStyle(el, '::before').backgroundImage)
              : await page
                  .locator('.stage-background[data-background="digital"]')
                  .evaluate((el) => getComputedStyle(el).backgroundImage);
            assert.match(
              background,
              /assets\/images\/headers\/hero-.*\.webp/,
              'Expected the organized atmospheric hero asset'
            );
            if (file === 'digital.html' || file === 'restore.html') {
              const variant = width <= 760 ? '-mobile' : '';
              const hero = 'hero-' + file.replace('.html', '') + variant + '.webp';
              assert(
                background.includes('/headers/' + hero),
                'Expected the approved division hero: ' + hero
              );
              assert.equal(
                await page.locator('link[rel="preload"][as="image"]').evaluateAll((links) =>
                  links
                    .filter((link) => matchMedia(link.media).matches)
                    .map((link) => link.href.split('/').pop())
                    .join(',')
                ),
                hero,
                'Preload must match the displayed hero'
              );
              assert.equal(
                await page.locator('.subhero > .world-heading').isVisible(),
                false,
                'Approved artwork should not be obscured by the old overlay'
              );
            }
          }
          const branches = ['digital', 'restore', 'life'];
          const expectedImages =
            file === 'index.html'
              ? branches
              : branches.filter((branch) => file === branch + '.html');
          for (const branch of expectedImages) {
            const image = page.locator('img[src="assets/images/branches/' + branch + '.webp"]');
            assert.equal(await image.count(), 1, 'Expected one shared ' + branch + ' photo');
            await image.scrollIntoViewIfNeeded();
            await image.evaluate((img) => img.decode());
            assert.deepEqual(
              await image.evaluate((img) => [img.naturalWidth, img.naturalHeight]),
              [768, branch === 'life' ? 512 : 432],
              'Incorrect or unavailable branch image'
            );
          }
          const a11y = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
            .analyze();
          assert.equal(
            a11y.violations.length,
            0,
            a11y.violations
              .map((v) => v.id + ': ' + v.nodes.map((n) => n.target.join(' ')).join(', '))
              .join('; ')
          );
          if (!redirects[file] && reducedMotion === 'reduce') {
            await page.screenshot({
              path: 'preview-screenshots/' + file.replace('.html', '') + '-' + width + '.png',
              fullPage: true,
              animations: 'disabled'
            });
          }
          if (file === 'digital.html') {
            assert.equal(await page.locator('.fa-demo').count(), 0);
            assert.equal(await page.locator('.digital-hero .art-label').count(), 0);
            const projects = page.locator('#our-work .portfolio-project');
            assert.equal(await projects.count(), 2);
            assert.deepEqual(
              await projects.evaluateAll((links) => links.map((link) => link.href)),
              [
                'https://josephparis28-hue.github.io/First-Webpage/',
                'https://josephparis28-hue.github.io/Open-Door/'
              ]
            );
            for (const project of await projects.all()) {
              assert.equal(await project.getAttribute('target'), '_blank');
              assert.match(await project.getAttribute('rel'), /noopener/);
              await project.scrollIntoViewIfNeeded();
              await project.locator('img').evaluate((img) => img.decode());
              assert(await project.locator('img').evaluate((img) => img.naturalWidth > 0));
              assert.match(await project.locator('figcaption').innerText(), /Homepage screenshot/);
            }
            await page.locator('#digital-planner input').first().check();
            assert.match(await page.locator('#digital-planner output').innerText(), /New website/);
            assert.match(
              await page.locator('#digital-planner a').getAttribute('href'),
              /estimate=/
            );
          }
          if (file === 'about.html') {
            assert.equal(
              await page.locator('#about-natalie h2').innerText(),
              'About Natalie Paris'
            );
            assert.match(await page.locator('#about-natalie').innerText(), /co-owner/i);
            assert.equal(
              await page.locator('#about-natalie a[href*="/nkjv/phl/4/13/"]').count(),
              1
            );
            if (width === 1440) {
              for (const id of ['#about-joseph', '#about-natalie']) {
                const top = await page
                  .locator(id + ' .split-feature')
                  .evaluate((el) =>
                    [...el.children].map((child) => child.getBoundingClientRect().top)
                  );
                assert(
                  Math.abs(top[0] - top[1]) < 2,
                  'Owner profile panels should align at the top'
                );
              }
            }
            assert.match(await page.locator('#about-joseph').innerText(), /Lion Heart Church/);
            assert.match(
              await page.locator('#about-joseph').innerText(),
              /Open Door Church website project/
            );
            assert.equal(await page.locator('#about-joseph a[href*="First-Webpage"]').count(), 2);
          }
          if (file === 'restore.html') {
            assert.equal(await page.locator('.fa-demo').count(), 0);
            assert.match(
              await page.locator('#our-work').innerText(),
              /Actual project photos will be added/
            );
            await page.locator('.restore-explorer button[data-area="2"]').click();
            assert.equal(await page.locator('[data-area-title]').innerText(), 'Landscape');
            assert.equal(
              await page.locator('#restore-services .service-tile>.world-scene').count(),
              6
            );
            await page.locator('#lawn-season').selectOption('winter');
            assert.match(await page.locator('#lawn-planner output').innerText(), /drainage/);
            await page.locator('#property-checklist input').first().check();
            await page.reload();
            assert(await page.locator('#property-checklist input').first().isChecked());
          }
          if (file === 'life.html') {
            const bounds = await page.locator('.life-hero .world-object').evaluate((el) => {
              const b = el.getBBox();
              return { x: b.x + b.width / 2, y: b.y + b.height / 2, height: b.height };
            });
            assert(
              Math.abs(bounds.x - 400) < 1 && Math.abs(bounds.y - 160) < 2 && bounds.height >= 200,
              'Life cross must be centered and prominent'
            );
            assert.equal(
              await page.locator('#study-dashboard,#bible-studies,.world-study-map').count(),
              0
            );
            assert.equal(await page.locator('.resource-card>.world-scene').count(), 12);
          }
          if (file === 'index.html') {
            // The nested More disclosure closes before its mobile parent.
            const toggle = page.locator('.nav-toggle');
            const more = page.locator('.nav-more');
            const summary = more.locator('summary');
            const mobile = width <= 1050;
            assert.equal(await page.locator('.site-header .brand').getAttribute('aria-current'), 'page');
            if (mobile) {
              await toggle.click();
              assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
            }
            await summary.click();
            assert.equal(await more.getAttribute('open'), '');
            await page.keyboard.press('Escape');
            assert.equal(await more.getAttribute('open'), null);
            assert(await summary.evaluate((el) => el === document.activeElement));
            if (mobile) {
              assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
              await page.keyboard.press('Escape');
              assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
              assert(await toggle.evaluate((el) => el === document.activeElement));
              await toggle.click();
              await summary.click();
              await page.locator('.site-header .brand').focus();
              assert.equal(await more.getAttribute('open'), null);
              assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
              assert.equal(await page.locator('body').evaluate((el) => el.classList.contains('menu-open')), false);
            } else {
              await summary.click();
              await page.locator('.primary-nav .nav-contact').focus();
              assert.equal(await more.getAttribute('open'), null);
            }
            const buttons = page.locator('.showcase-switcher button');
            assert.equal(await buttons.count(), 3);
            for (const [i, kind] of ['digital', 'restore', 'life'].entries()) {
              await buttons.nth(i).click();
              await page.waitForFunction(
                (kind) =>
                  document.querySelector('.stage .world-scene')?.dataset.worldScene === kind &&
                  !document.getElementById('preview-' + kind).hidden,
                kind
              );
              assert.equal(await buttons.nth(i).getAttribute('aria-pressed'), 'true');
              assert.equal(await page.locator('.showcase-panel:not([hidden])').count(), 1);
              assert.equal(
                await page.locator('.site-header').evaluate((el) => getComputedStyle(el).getPropertyValue('--accent').trim()),
                await page.locator('.stage').evaluate((el) => getComputedStyle(el).getPropertyValue('--accent').trim()),
                'Header accent should follow the selected showcase division'
              );
            }
            const bounds = await page.locator('.stage .world-object').evaluate((el) => {
              const b = el.getBBox();
              return { x: b.x + b.width / 2, y: b.y + b.height / 2, height: b.height };
            });
            assert(
              Math.abs(bounds.x - 400) < 1 && Math.abs(bounds.y - 160) < 2 && bounds.height >= 200,
              'Homepage Life cross must match other overlays'
            );
            await buttons.first().click();
            assert.equal(await page.locator('.purpose-pillars details').count(), 12);
            assert.equal(await page.locator('.purpose-pairs details').count(), 12);
            await page.locator('.network-node').nth(3).click();
            assert.equal(
              await page.locator('.network-node').nth(3).getAttribute('aria-current'),
              'true'
            );
            assert.equal(await page.locator('#pillar-04').getAttribute('open'), '');
            assert(
              await page
                .locator('.standard-arm')
                .nth(3)
                .evaluate((el) => el.classList.contains('is-lit'))
            );
            assert.equal(await page.locator('.purpose-pairs li:not([hidden])').count(), 1);
            assert.equal(await page.locator('.network-node').count(), 12);
            assert.equal(await page.locator('.network-fiber').count(), 36);
            assert.equal(
              await page.locator('#pillar-04 a[href*="blueletterbible.org"]').count(),
              2
            );
          }
          if (file === 'contact.html') {
            for (const name of ['Digital', 'Restore', 'Life']) {
              await page.locator('#division').selectOption(name);
              const branches = await page.locator('.branch-specific').evaluateAll((els) =>
                els.map((el) => ({
                  name: el.dataset.visibleFor,
                  hidden: el.hidden,
                  disabled: [...el.querySelectorAll('input,select,textarea')].every(
                    (field) => field.disabled
                  )
                }))
              );
              for (const branch of branches) {
                assert.equal(branch.hidden, branch.name !== name);
                assert.equal(branch.disabled, branch.name !== name);
              }
            }
            assert.deepEqual(
              await page
                .locator('#life-topic option')
                .evaluateAll((options) =>
                  options
                    .map((option) => option.textContent.trim())
                    .filter((v) => v !== 'Choose an option')
                ),
              ['Baptism', 'Holy Spirit', 'Tongues', 'Deliverance', 'Dreams', 'Healing']
            );
            if (width === 390 && reducedMotion === 'reduce') {
              // Intercept the provider: no actual inquiry is sent during tests.
              let reject = true,
                posted = '';
              await page.route('https://formspree.io/f/**', async (route) => {
                posted = route.request().postData() || '';
                await route.fulfill({
                  status: reject ? 500 : 200,
                  contentType: 'application/json',
                  headers: { 'access-control-allow-origin': '*' },
                  body: '{}'
                });
              });
              await page.goto(
                'http://127.0.0.1:8080/contact.html?division=Digital&package=Launch&estimate=Automated%20test'
              );
              assert.equal(await page.locator('#project-type').inputValue(), 'Launch');
              assert.equal(await page.locator('#planning-estimate').inputValue(), 'Automated test');
              await page.locator('#full-name').fill('Automated test');
              await page.locator('#email').fill('test@example.com');
              await page.locator('#details').fill('Automated release test. No real inquiry.');
              await page.locator('#privacy-consent').check();
              await page.locator('#submit-btn').click();
              await page.locator('#form-status[data-kind="error"]').waitFor();
              assert.match(
                await page.locator('#prepared-text').inputValue(),
                /Automated release test/
              );
              assert.match(posted, /planningEstimate/);
              await page.locator('#division').selectOption('Restore');
              assert(await page.locator('#prepared-area').isHidden());
              assert(await page.locator('#planning-estimate').isDisabled());
              await page.locator('#division').selectOption('Digital');
              reject = false;
              await page.locator('#submit-btn').click();
              await page.locator('#form-status[data-kind="success"]').waitFor();
              assert.equal(await page.locator('#full-name').inputValue(), '');
              assert(
                !new URL(page.url()).searchParams.has('estimate'),
                'Submitted estimate should not reappear'
              );
              await page.locator('#division').selectOption('Digital');
              assert(await page.locator('#planning-estimate').isDisabled());
            }
          }
          if (!redirects[file] && (await page.locator('#duration').count())) {
            assert.equal(
              await page.locator('.primary-nav > a[href="life.html"]').getAttribute('aria-current'),
              'true',
              'Study pages should identify Life as the current navigation section'
            );
            assert.equal(await page.locator('.trail a').count(), 12);
            assert.equal(await page.locator('.guide article .reading').count(), 40);
            assert.equal(await page.locator('.guide article [data-save]').count(), 12);
            for (const n of ['7', '21', '40']) {
              await page.locator('#duration').selectOption(n);
              assert.equal(
                await page.locator('#days > details').count(),
                Number(n),
                'Reading plan length'
              );
            }
            if (width === 390 && reducedMotion === 'reduce') {
              await page.locator('#days input').first().check();
              await page.locator('.guide article details summary').first().click();
              await page.locator('.guide textarea').first().fill('Release check');
              await page.locator('.guide [data-save]').first().click();
              await page.reload();
              assert.equal(await page.locator('#duration').inputValue(), '40');
              assert(await page.locator('#days input').first().isChecked());
              assert.equal(
                await page.locator('.guide textarea').first().inputValue(),
                'Release check'
              );
            }
          }
          if (file === 'pricing.html') {
            await page.locator('#digital-tier').selectOption('750');
            assert.match(await page.locator('#digital-total').innerText(), /750/);
            await page.locator('#extra-pages').fill('1');
            assert.match(await page.locator('#digital-total').innerText(), /949/);
            await page.locator('#care-add').check();
            assert.match(await page.locator('#digital-total').innerText(), /949/);
            await page.locator('[data-save-estimate="digital"]').click();
            await page.locator('#extra-pages').fill('0');
            await page.locator('[data-load-estimate="digital"]').click();
            assert.equal(await page.locator('#extra-pages').inputValue(), '1');
            await page.locator('#restore-hours').fill('1');
            await page.locator('#restore-material').fill('100');
            assert.match(await page.locator('#restore-total').innerText(), /190/);
          }
          assert.equal(errors.length, 0, errors.join('; '));
          if (file === 'baptism.html' && width === 390 && reducedMotion === 'reduce') {
            await page.goto('http://127.0.0.1:8080/baptism.html?source=bookmark#piece-2');
            await page.waitForURL('**/water-baptism.html?source=bookmark#piece-2');
            assert.equal(
              await page.locator('#piece-2').count(),
              1,
              'Old study bookmark must preserve its lesson anchor'
            );
          }
          assert.deepEqual(resourceErrors, [], 'Missing local resources');
          console.log(
            file,
            width,
            await page.evaluate(() =>
              Math.round(performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd)
            ),
            'ms DOM ready'
          );
        } catch (e) {
          failures.push(file + ' ' + width + ' ' + reducedMotion + ': ' + e.message);
        } finally {
          await page.close();
        }
      }
      await context.close();
    }
  } finally {
    await browser.close();
  }
  assert.equal(failures.length, 0, failures.join('\n'));
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
