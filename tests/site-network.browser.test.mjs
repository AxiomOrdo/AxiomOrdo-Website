import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import playwright from '../apps/aopdf/node_modules/playwright/index.js';

test('built architecture footer remains visible and fits desktop and mobile',async()=>{
 const pages=['company/methodology','company/authority-policy','resources/case-studies','trust/data-handling'];
 const server=createServer((req,res)=>{
  const path=new URL(req.url,'http://fixture.invalid').pathname.slice(1);
  if(!pages.includes(path)){res.writeHead(404);res.end();return;}
  res.setHeader('Content-Type','text/html');
  res.end(readFileSync(resolve('dist/architecture-v2/routes',path+'.html')));
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const origin=`http://127.0.0.1:${server.address().port}`;
 const browser=await playwright.chromium.launch();
 try {
  for(const width of [360,1280]) {
   const page=await browser.newPage({viewport:{width,height:900}});
   await page.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
   for(const route of pages) {
    await page.goto(origin+'/'+route);
    const nav=page.locator('[data-site-network="true"]');
    await nav.waitFor({state:'visible',timeout:5000});
    assert.equal(await nav.count(),1);
    await nav.scrollIntoViewIfNeeded();
    for(const link of await nav.locator('a').all()) {
     const box=await link.boundingBox();
     assert.ok(box&&box.width>0&&box.x>=0&&box.x+box.width<=width,route);
    }
    await nav.locator('a').first().focus();
    await page.keyboard.press('Tab');
    assert.equal(await page.locator(':focus').getAttribute('href'),await nav.locator('a').nth(1).getAttribute('href'));
   }
   await page.close();
  }
 } finally {await browser.close();await new Promise(r=>server.close(r));}
});
