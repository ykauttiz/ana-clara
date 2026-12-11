const {test,expect}=require('@playwright/test');
for(const width of [320,390,768,844,1280,1440])test('carta em '+width,async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.setViewportSize({width,height:width===844?390:800});
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
 await expect(page.locator('section')).toHaveCount(12);
 await expect(page.locator('#clock b')).toHaveCount(4);
 await expect(page.locator('#pause')).toHaveText('Ativar animações');
 await page.click('#pause');await page.click('#pause');
 await page.click('.foot a');await expect(page.locator('#clock')).toBeInViewport();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);
 await page.click('footer a');await expect(page.locator('h1')).toBeInViewport();expect(errors).toEqual([]);
});
test('a duração permanece igual ao mudar o relógio',async({page})=>{
 await page.clock.install({time:new Date('2026-12-11T16:00:00Z')});
 await page.goto('/');
 const digits=page.locator('#clock b');
 await expect(digits).toHaveText(['14','17','49','09']);
 await page.clock.fastForward(86400000);
 await expect(digits).toHaveText(['14','17','49','09']);
});
test('a carta e os dois horários funcionam sem JavaScript',async({browser})=>{
 const p=await browser.newPage({javaScriptEnabled:false});
 await p.goto('http://127.0.0.1:8765/');
 await expect(p.locator('#clock b')).toHaveText(['14','17','49','09']);
 await expect(p.locator('.dates time')).toHaveCount(2);
 await p.close();
});
test('índice, capítulos e pausa',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/');
 await page.locator('article section').first().evaluate(n=>n.scrollIntoView());
 await page.click('#contents');
 await expect(page.locator('#list button')).toHaveCount(12);
 await page.locator('#list button').nth(5).click();
 await expect(page.locator('#count')).toHaveText('06 / 12');
 await page.click('#before');
 await expect(page.locator('#count')).toHaveText('05 / 12');
 await page.click('#next');await page.click('#contents');
 await page.click('#motion');await page.click('#motion');await page.click('#close');
 await expect(page.locator('html')).toHaveClass('still');
});
test('céu e água respondem ao toque e respeitam a pausa',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto('/');
 await page.evaluate(()=>{
  const header=document.querySelector('header');
  for(const y of [.42,.78])header.dispatchEvent(new MouseEvent('click',{clientX:150,clientY:header.clientHeight*y}));
 });
 expect(await page.evaluate(()=>waves.length)).toBe(2);
 await page.click('#pause');
 const state=()=>page.evaluate(()=>[waves.length,elapsed]);
 const stopped=await state();
 expect(stopped[0]).toBe(0);
 await page.waitForTimeout(120);
 expect(await state()).toEqual(stopped);
 await page.click('#pause');
 await expect.poll(async()=>(await state())[1]).toBeGreaterThan(stopped[1]);
});
test('ilustrações da carta, imagens locais e leitura com movimento reduzido',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.setViewportSize({width:360,height:760});
 await page.goto('/');
 await expect(page.locator('.num svg')).toHaveCount(12);
 const images=page.locator('.memory img');
 await expect(images).toHaveCount(3);
 for(const image of await images.all()){
  await image.scrollIntoViewIfNeeded();
  await expect.poll(() => image.evaluate(img=>img.complete && img.naturalWidth>0)).toBe(true);
  await image.evaluate(img=>img.decode());
  expect(await image.evaluate(img=>img.naturalWidth)).toBeGreaterThan(0);
 }
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(360);
 expect(await page.evaluate(()=>document.getAnimations().length)).toBe(0);
});
