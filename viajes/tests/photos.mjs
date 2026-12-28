import { chromium } from 'playwright-core';
import chromiumBinary from '@sparticuz/chromium';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const tours=JSON.parse(readFileSync(new URL('../src/data/tours.json',import.meta.url),'utf8'));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||await chromiumBinary.executablePath(),headless:true,args:['--no-sandbox']});
const base=(process.env.TEST_URL||'http://127.0.0.1:4321/').replace(/\/$/,'');
for(const width of [393,1536]){
 const page=await browser.newPage({viewport:{width,height:width>800?960:852}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const tour of tours){
   await page.goto(base+'/experiencias/'+tour.slug+'/',{waitUntil:'networkidle'});
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
   assert.equal(await page.locator('section[aria-label="Galería de fotos"] [data-photo]:visible').count(),width===393?4:3);
   assert.equal(await page.locator('ol [data-photo]').count(),tour.itinerary.length);
   const photos=page.locator('[data-photo]:visible img');
   for(const photo of await photos.all()){
     await photo.scrollIntoViewIfNeeded();
     await photo.evaluate(img=>img.decode());
     assert.ok(await photo.evaluate(img=>img.naturalWidth>0&&img.alt.length>5));
   }
   await page.locator('section[aria-label="Galería de fotos"] [data-photo]').first().click();
   assert.equal(await page.locator('#photo-viewer').evaluate(d=>d.open),true);
   await page.locator('#photo-full').evaluate(img=>img.decode());
   await page.keyboard.press('Escape');
   assert.equal(await page.locator('#photo-viewer').evaluate(d=>d.open),false);
   await page.locator('[data-consult]:visible').first().click();
   assert.match(await page.locator('#consult a').getAttribute('href'),/wa.me\/5522988265506/);
   await page.keyboard.press('Escape');
   assert.equal(await page.getByRole('heading',{name:'Preguntas frecuentes',exact:true}).count(),1);
   const faq=page.locator('[data-faq]');
   assert.ok(await faq.count()>=6);
   assert.equal(await faq.locator('summary').first().isVisible(),true);
   assert.equal(await faq.first().evaluate(d=>d.open),false);
   await faq.first().locator('summary').click();
   assert.equal(await faq.first().evaluate(d=>d.open),true);
   await faq.nth(1).locator('summary').click();
   assert.equal(await faq.first().evaluate(d=>d.open),false);
   assert.equal(await faq.nth(1).evaluate(d=>d.open),true);
   assert.equal(await page.getByText('Créditos fotográficos',{exact:true}).count(),0);
   assert.match(await page.getByRole('link',{name:'Licencias de imágenes'}).getAttribute('href'),/licencias-fotograficas\/$/);
   assert.deepEqual(errors,[]);
   await page.evaluate(()=>scrollTo(0,0));
   await page.waitForTimeout(350);
   if(tour.slug==='arraial-do-cabo'||tour.slug==='rio-de-janeiro')await page.screenshot({path:'/tmp/sol-photos-'+tour.slug+'-'+width+'.png'});
   console.log('PASS',width,tour.slug);
 }
 await page.close();
}
await browser.close();
