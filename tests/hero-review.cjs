const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
(async () => {
  const browser = await chromium.launch();
  fs.mkdirSync('preview-screenshots', {recursive:true});
  try {
    for (const [width,height] of [[320,700],[390,844],[768,1024],[1440,900]]) {
      const page = await browser.newPage({viewport:{width,height}});
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      for (const name of ['index','digital','restore','life']) {
        await page.goto('http://127.0.0.1:8080/'+name+'.html');
        if(name!=='life') {
          await page.locator('.hero-motion').waitFor({timeout:4000});
          assert(await page.locator(name==='restore'?'.ripple':'.signal').count());
        }
        await page.waitForTimeout(1200);
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
        await page.screenshot({path:'preview-screenshots/'+name+'-'+width+'.jpg',quality:85});
        if (name==='index') {
          const select=label=>page.getByRole('button',{name:label,exact:true}).click();
          await select('Restore');
          await page.locator('.hero-motion .ripple').first().waitFor({state:'attached'});
          await select('Life');
          assert.equal(await page.locator('.hero-motion').count(),0);
          await select('Digital');
          await page.emulateMedia({reducedMotion:'reduce'});
          await page.locator('.hero-motion').waitFor({state:'detached'});
          await page.emulateMedia({reducedMotion:'no-preference'});
        }
      }
      assert.deepEqual(errors,[]);
      await page.close();
    }
  } finally { await browser.close(); }
})();
