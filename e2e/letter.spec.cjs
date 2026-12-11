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
