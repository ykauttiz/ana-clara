const { test, expect } = require("@playwright/test");

test("o voo se move, pausa e mantém os seis alvos utilizáveis",async({page})=>{
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.goto("/atlas.html");
  await page.locator("#fly").click();
  await expect.poll(()=>page.locator("#stars").evaluate(s=>s.style.transform)).toContain("perspective");
  await page.locator("#pause").click();
  await expect(page.locator("#fly")).toBeDisabled();
  await expect(page.locator("#stars")).toHaveCSS("transform","none");
  for (const star of await page.locator(".star").all()) await star.click();
  await expect(page.locator("#completion")).toBeVisible();
});

for(const width of [320,1366])test("16 ilustrações e jogos sem estouro em "+width,async({page})=>{
  test.setTimeout(60000);
  await page.setViewportSize({width,height:800});
  await page.goto("/arcade.html");
  await expect(page.locator(".tile .motif")).toHaveCount(16);
  await page.locator(".tile .motif").evaluateAll(imgs=>Promise.all(imgs.map(i=>i.decode())));
  for(let id=0;id<16;id++){
    await page.goto("/arcade.html#g"+id);
    await page.locator("[data-game='"+id+"'] .motif").waitFor();
    await page.getByRole("button",{name:"Começar",exact:true}).click();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth),"jogo "+(id+1)).toBeLessThanOrEqual(width+1);
  }
});
