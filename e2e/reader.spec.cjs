const {test,expect}=require("@playwright/test");
test("reiniciar o Atlas interrompe o voo e restaura o botão",async({page})=>{
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.goto("/atlas.html");
  await page.locator("#fly").click();
  await expect(page.locator("#fly")).toHaveText("Reiniciar voo");
  await page.locator("#reset").click();
  await expect(page.locator("#fly")).toHaveText("Voar entre as estrelas");
});

for(const path of ["/index.html","/arcade.html","/atlas.html"]) {
  test("página pública sem leitor ou importação em "+path,async({page})=>{
    await page.goto(path+"#reader");
    if(path==="/index.html") await page.locator("#letter").click();
    await expect(page.locator('#reader,#book,#read-notes,input[type=file],script[src*="binding.js"],script[src*="journal.js"]')).toHaveCount(0);
    await expect(page.locator("body")).not.toContainText("Abrir edição pessoal");
  });
}
