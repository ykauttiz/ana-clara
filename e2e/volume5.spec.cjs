const {test,expect}=require("@playwright/test");

test("piano com quatro rodadas por luzes e modo livre",async({page})=>{
 test.setTimeout(45000);
 await page.goto("/index.html");
 await page.clock.install();
 await page.locator("#listen").click();
 for(let round=0;round<4;round++){
  if(round)await page.clock.runFor(1020);
  await page.clock.runFor(280+(round+3)*640-160);
  const melody=(await page.locator("#melody").innerText()).trim().split(/\s+/);
  expect(melody.length).toBe(round+3);
  await page.clock.runFor(350);
  for(const key of melody)await page.locator("#keyboard button").filter({hasText:key}).click();
 }
 await expect(page.locator("#tune-status")).toContainText("certinhas");
 await page.locator("#free").click();
 await page.keyboard.press("2");
 await expect(page.locator("#melody")).toHaveText("Ré");
});
test("toque na água e luzes do farol",async({page})=>{
 await page.goto("/arcade.html#g15");
 await page.locator(".primary").click();
 const water=page.locator(".channel");
 await water.click({position:{x:22,y:8}});
 await page.locator(".advance").click();
 await expect(page.locator(".beacons .lit")).toHaveCount(1);
 await page.locator(".reset-voyage").click();
 await expect(page.locator(".beacons .lit")).toHaveCount(0);
});
