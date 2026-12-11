const {test,expect}=require('@playwright/test');
for(const width of [320,390,768,844,1280,1440])test('carta em '+width,async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.setViewportSize({width,height:width===844?390:800});
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
 await expect(page.locator('section')).toHaveCount(9);
 await expect(page.locator('#clock b')).toHaveCount(4);
 await expect(page.locator('#pause')).toHaveText('Ativar animações');
 await page.click('#pause');await page.click('#pause');
 await page.click('.foot a');await expect(page.locator('#clock')).toBeInViewport();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);
 await page.click('footer a');await expect(page.locator('h1')).toBeInViewport();expect(errors).toEqual([]);
});
