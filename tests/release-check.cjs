const { chromium } = require('playwright');
const { AxeBuilder } = require('@axe-core/playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { execFileSync } = require('node:child_process');

execFileSync('python3', ['tools/check_site.py'], {stdio:'inherit'});
(async () => {
 const browser = await chromium.launch();
 const failures = [];
 fs.mkdirSync('preview-screenshots',{recursive:true});
 try {
 for (const [width, reducedMotion] of [[320,'reduce'],[390,'reduce'],[768,'reduce'],[390,'no-preference'],[1440,'reduce'],[1440,'no-preference']]) {
  const context = await browser.newContext({viewport:{width,height:900},reducedMotion});
  const redirects = {'resources.html':'life.html#life-reflection','faq.html':'pricing.html#common-questions','work.html':'digital.html#our-work'};
  for (const file of fs.readdirSync('.').filter(f=>f.endsWith('.html'))) {
   const page = await context.newPage();
   const errors = [];
   page.on('pageerror', e => errors.push(e.message));
   try {
    const response = await page.goto('http://127.0.0.1:8080/'+file);
    assert(response.ok(), 'HTTP error');
    if (redirects[file]) {
     await page.waitForURL('http://127.0.0.1:8080/'+redirects[file], {waitUntil:'load'});
     assert.equal(await page.locator('#'+redirects[file].split('#')[1]).count(),1,'Missing redirect destination');
    }
    await page.locator('main').waitFor({state:'attached'});
    assert(await page.locator('main').count(), 'Missing main');
    assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+2), 'Horizontal overflow');
    const a11y = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
    assert.equal(a11y.violations.length,0,a11y.violations.map(v=>v.id+': '+v.nodes.map(n=>n.target.join(' ')).join(', ')).join('; '));
    if(!redirects[file] && reducedMotion==='reduce'){
     await page.screenshot({path:'preview-screenshots/'+file.replace('.html','')+'-'+width+'.png',fullPage:true,animations:'disabled'});
    }
    if(file==='digital.html'){
     assert.equal(await page.locator('.fa-demo').count(),0);
     assert.equal(await page.locator('.digital-hero .art-label').innerText(),'Concept illustration');
     const projects = page.locator('#our-work .portfolio-project');
     assert.equal(await projects.count(),2);
     assert.deepEqual(await projects.evaluateAll(links=>links.map(link=>link.href)),[
      'https://josephparis28-hue.github.io/First-Webpage/',
      'https://josephparis28-hue.github.io/Open-Door/'
     ]);
     for (const project of await projects.all()) {
      assert.equal(await project.getAttribute('target'),'_blank');
      assert.match(await project.getAttribute('rel'),/noopener/);
      await project.scrollIntoViewIfNeeded();
      await project.locator('img').evaluate(img=>img.decode());
      assert(await project.locator('img').evaluate(img=>img.naturalWidth>0));
      assert.match(await project.locator('figcaption').innerText(),/Homepage screenshot/);
     }
     await page.locator('#digital-planner input').first().check();
     assert.match(await page.locator('#digital-planner output').innerText(),/New website/);
     assert.match(await page.locator('#digital-planner a').getAttribute('href'),/estimate=/);
    }
    if(file==='about.html'){
     assert.match(await page.locator('#about-joseph').innerText(),/Lion Heart Church/);
     assert.match(await page.locator('#about-joseph').innerText(),/Open Door Church website project/);
     assert.equal(await page.locator('#about-joseph a[href*="First-Webpage"]').count(),2);
    }
    if(file==='restore.html'){
     assert.equal(await page.locator('.fa-demo').count(),0);
     assert.match(await page.locator('#our-work').innerText(),/Actual project photos will be added/);
     await page.locator('.restore-explorer button[data-area="2"]').click();
     assert.equal(await page.locator('[data-area-title]').innerText(),'Landscape');
     assert.equal(await page.locator('#restore-services .service-tile>.world-scene').count(),6);
     await page.locator('#lawn-season').selectOption('winter');
     assert.match(await page.locator('#lawn-planner output').innerText(),/drainage/);
     await page.locator('#property-checklist input').first().check();
     await page.reload();
     assert(await page.locator('#property-checklist input').first().isChecked());
    }
    if(file==='life.html'){
     assert.equal(await page.locator('#study-dashboard,#bible-studies,.world-study-map').count(),0);
     assert.equal(await page.locator('.resource-card>.world-scene').count(),12);
    }
    if(file==='index.html'){
     assert.equal(await page.locator('.purpose-pillars details').count(),12);
     assert.equal(await page.locator('.purpose-standards details').count(),12);
     await page.locator('.purpose-standards summary').first().click();
     assert(await page.locator('.standard-arm').first().evaluate(el=>el.classList.contains('is-lit')));
    }
    if(await page.locator('#duration').count()){
     assert.equal(await page.locator('.trail a').count(),12);
     assert.equal(await page.locator('.guide article .reading').count(),40);
     assert.equal(await page.locator('.guide article [data-save]').count(),12);
     for(const n of ['7','21','40']){
      await page.locator('#duration').selectOption(n);
      assert.equal(await page.locator('#days > details').count(),Number(n),'Reading plan length');
     }
     if(width===390 && reducedMotion==='reduce'){
      await page.locator('#days input').first().check();
      await page.locator('.guide article details summary').first().click();
      await page.locator('.guide textarea').first().fill('Release check');
      await page.locator('.guide [data-save]').first().click();
      await page.reload();
      assert.equal(await page.locator('#duration').inputValue(),'40');
      assert(await page.locator('#days input').first().isChecked());
      assert.equal(await page.locator('.guide textarea').first().inputValue(),'Release check');
     }
    }
    if(file==='pricing.html'){
     await page.locator('#digital-tier').selectOption('750');
     assert.match(await page.locator('#digital-total').innerText(), /750/);
     await page.locator('#extra-pages').fill('1');
     assert.match(await page.locator('#digital-total').innerText(), /949/);
     await page.locator('#care-add').check();
     assert.match(await page.locator('#digital-total').innerText(), /949/);
     await page.locator('[data-save-estimate="digital"]').click();
     await page.locator('#extra-pages').fill('0');
     await page.locator('[data-load-estimate="digital"]').click();
     assert.equal(await page.locator('#extra-pages').inputValue(),'1');
     await page.locator('#restore-hours').fill('1');
     await page.locator('#restore-material').fill('100');
     assert.match(await page.locator('#restore-total').innerText(), /190/);
    }
    assert.equal(errors.length,0,errors.join('; '));
    console.log(file,width,await page.evaluate(()=>Math.round(performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd)),'ms DOM ready');
   } catch(e) { failures.push(file+' '+width+' '+reducedMotion+': '+e.message); } finally { await page.close(); }
  }
  await context.close();
 }
 } finally { await browser.close(); }
 assert.equal(failures.length,0,failures.join('\n'));
})().catch(e=>{console.error(e);process.exitCode=1});
