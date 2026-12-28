import { chromium } from 'playwright-core';
import chromiumBinary from '@sparticuz/chromium';
import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||await chromiumBinary.executablePath(),headless:true,args:['--no-sandbox']});
const base=process.env.TEST_URL||'http://127.0.0.1:4321/';
for(const width of [320,393,768,1024,1440,1536]){
  for(const lang of ['es','pt','en']){
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.route(url=>url.hostname==='www.google.com'&&url.pathname==='/maps'&&url.searchParams.get('output')==='embed',route=>route.fulfill({body:'',contentType:'text/html'}));
    await page.goto(base+(lang==='es'?'':lang+'/'),{waitUntil:'networkidle'});
    await page.evaluate(()=>document.fonts.ready);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'Overflow '+lang+' '+width);
    assert.equal(await page.locator('[data-tour]:visible').count(),4);
    const bounds=await page.locator('[data-tour]').evaluateAll(cards=>cards.map(c=>({w:Math.round(c.getBoundingClientRect().width),h:Math.round(c.getBoundingClientRect().height),y:Math.round(c.getBoundingClientRect().top)})));
    const columns=bounds.filter(b=>b.y===bounds[0].y).length;
    assert.equal(columns,width>=1280?4:width>=1024?3:width>=640?2:1);
    assert.ok(bounds.every(c=>c.h<620),'Card too tall '+JSON.stringify(bounds));
    const dropdown=page.locator('#language-menu');
    await dropdown.click();
    await page.waitForFunction(()=>document.querySelector('#language-menu')?.getAttribute('aria-expanded')==='true',{},{timeout:2500});
    assert.equal(await page.locator('[role="menuitem"]:visible').count(),2);
    assert.deepEqual((await page.locator('[role="menuitem"]').evaluateAll(items=>items.map(item=>item.getAttribute('hreflang')))).sort(),['es','pt','en'].filter(l=>l!==lang).sort());
    assert.equal(await dropdown.innerText(),lang==='en'?'Languages':'Idiomas');
    assert.equal(await page.locator('header [data-consult],header .nav-link,[data-filter]').count(),0);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    await page.keyboard.press('Escape');
    await page.waitForFunction(()=>document.querySelector('#language-menu')?.getAttribute('aria-expanded')==='false');
    await dropdown.focus();await page.keyboard.press('Enter');
    await page.waitForFunction(()=>document.querySelector('#language-menu')?.getAttribute('aria-expanded')==='true');
    await page.keyboard.press('Escape');
    await page.waitForFunction(()=>document.querySelector('#language-menu')?.getAttribute('aria-expanded')==='false');
    await page.locator('#experiencias').scrollIntoViewIfNeeded();
    assert.equal(await page.locator('[data-tour]:visible').count(),4);
    if(lang==='es'){
      console.log('PASS',width,lang,columns+' col',bounds.map(b=>b.w+'x'+b.h).join(' '));
      if(width===393||width===1536){
        await page.screenshot({path:'/tmp/sol-catalog-'+width+'.png'});
        await page.evaluate(()=>window.scrollTo(0,0));
        await page.screenshot({path:'/tmp/sol-top-'+width+'.png'});
      }
    }
    await dropdown.click();
    const next=lang==='es'?'pt':'es';
    await page.locator('[role="menuitem"][hreflang="'+next+'"]').click();
    await page.waitForLoadState('networkidle');
    assert.equal(await page.locator('html').getAttribute('lang'),next);
    assert.deepEqual(errors,[]);
    await page.close();
  }
}
await browser.close();
