const { chromium } = require('playwright');
const { AxeBuilder } = require('@axe-core/playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
(async () => {
 const browser = await chromium.launch();
 const failures = [];
 try {
 for (const width of [390, 1440]) {
  const context = await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});
  const redirects = {'faq.html':'pricing.html#common-questions','work.html':'digital.html#our-work'};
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
    if(file==='pricing.html'){
     await page.locator('#digital-tier').selectOption('750');
     assert.match(await page.locator('#digital-total').innerText(), /750/);
    }
    assert.equal(errors.length,0,errors.join('; '));
    console.log(file,width,await page.evaluate(()=>Math.round(performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd)),'ms DOM ready');
   } catch(e) { failures.push(file+' '+width+': '+e.message); } finally { await page.close(); }
  }
  await context.close();
 }
 } finally { await browser.close(); }
 assert.equal(failures.length,0,failures.join('\n'));
})().catch(e=>{console.error(e);process.exitCode=1});
