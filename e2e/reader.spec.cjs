const {test,expect}=require("@playwright/test");
test("livro HTML grande sem executar scripts, índice e limpeza", async({page})=>{
  await page.goto("/index.html");
  const data={format:"entre-paginas-v1",title:"Livro",since:"2020-01-01T12:00:00-03:00",
    pages:["Início","Capítulo 1 · Mar","Capítulo 2 · Céu"]};
  const html="<script>const edition="+JSON.stringify(data)+";const pictures={};window.unsafe=true;</script>"+" ".repeat(1100000);
  const file={name:"livro.html",mimeType:"text/html",buffer:Buffer.from(html)};
  await page.locator("#file").setInputFiles(file);
  await expect(page.locator("#elapsed")).toContainText("dias");
  expect(await page.evaluate(()=>window.unsafe)).toBeUndefined();
  await page.locator("#chapters button").last().click();
  await expect(page.locator("#position")).toHaveText("3 de 3");
  await page.locator("#jump").focus();
  await page.keyboard.press("Escape");
  for(const id of ["book","jump","chapters","elapsed","since","turning"]) await expect(page.locator("#"+id)).toHaveText("");
  await page.locator("#file").setInputFiles(file);
  await expect(page.locator("#position")).toHaveText("1 de 3");
  await page.locator("#close").click();
  await page.locator("#letter").click();
  await page.locator("#read-notes").click();
  await expect(page.locator("#together")).toBeHidden();
});
test("reiniciar o Atlas interrompe o voo e restaura o botão",async({page})=>{
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.goto("/atlas.html");
  await page.locator("#fly").click();
  await expect(page.locator("#fly")).toHaveText("Reiniciar voo");
  await page.locator("#reset").click();
  await expect(page.locator("#fly")).toHaveText("Voar entre as estrelas");
});
