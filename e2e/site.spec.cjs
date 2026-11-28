const {test, expect} = require("@playwright/test");
test.beforeEach(async ({page}) => {
  page.on("pageerror", error => { throw error; });
});
for (const width of [320,360,390,430,768,1024,1440]) {
  test("layout and theme at "+width+"px", async ({page}) => {
    await page.setViewportSize({width,height:900});
    await page.goto("/index.html");
    await page.locator("#theme").click();
    for (const url of ["/index.html","/arcade.html","/atlas.html"]) {
      await page.goto(url);
      await expect(page.locator("body")).toHaveClass(/evening/);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
      await expect(page.locator(".site-nav a[aria-current=page]")).toHaveCount(1);
    }
    await page.locator("#theme").click();
    await page.goto("/arcade.html");
    await expect(page.locator("body")).not.toHaveClass(/evening/);
  });
}
test("direct light-game link, completion and back", async ({page}) => {
  await page.goto("/index.html#jogo");
  await expect(page.locator("#jogo")).toBeVisible();
  for(let i=0;i<7;i++) await page.locator("#field .lit").click();
  await expect(page.locator("#score")).toHaveText("O barco chegou ao cais.");
  await page.locator("#back").click();
  await expect(page.locator("#cover")).toBeVisible();
  await page.locator("#play").click();
  await expect(page.locator("#jogo")).toBeVisible();
  await page.goBack();
  await expect(page.locator("#cover")).toBeVisible();
});
test("arcade filters, all routes and skip navigation", async ({page}) => {
  await page.goto("/arcade.html");
  await expect(page.locator(".tile")).toHaveCount(16);
  await page.getByRole("searchbox").fill("constelacao");
  await expect(page.locator(".tile:visible")).toHaveCount(1);
  await page.getByRole("searchbox").fill("");
  for(let i=0;i<16;i++){
    await page.goto("/arcade.html#g"+i);
    await page.getByRole("button",{name:"Começar",exact:true}).click();
    await expect(page.locator(".game-sheet")).toBeVisible();
    await page.locator(".skip-link").evaluate(el=>el.click());
    await expect(page.locator(".game-sheet")).toBeVisible();
  }
});
test("quiz completion persists and unfinished filter excludes it",async ({page})=>{
  await page.goto("/arcade.html#g0");
  await page.getByRole("button",{name:"Começar",exact:true}).click();
  for(const answer of ["O farol","Um mapa","No cais"]) await page.getByRole("button",{name:answer,exact:true}).click();
  await expect(page.getByText("Página concluída")).toBeVisible();
  await page.goto("/arcade.html");
  await page.getByRole("button",{name:"Só não concluídos"}).click();
  await expect(page.locator(".tile:visible")).toHaveCount(15);
});
test("voyage by turns completes and restarts",async ({page})=>{
  await page.goto("/arcade.html#g15");
  await page.getByRole("button",{name:"Começar",exact:true}).click();
  let lane=1;
  for(const target of [0,2,1,2,0,1]){
    while(lane<target){await page.getByRole("button",{name:"↓ Descer"}).click();lane++;}
    while(lane>target){await page.getByRole("button",{name:"↑ Subir"}).click();lane--;}
    await page.getByRole("button",{name:"Avançar onda"}).click();
  }
  await expect(page.locator(".voyage-status")).toContainText("Farol aceso");
  await page.getByRole("button",{name:"Recomeçar",exact:true}).click();
  await expect(page.locator(".voyage-status")).toContainText("0/6");
  await page.goto("/arcade.html");
  await expect(page.locator(".tile[data-done=true]")).toHaveCount(1);
});
test("atlas discovery, persistence and reset",async ({page})=>{
  await page.goto("/atlas.html");
  for(const star of await page.locator(".star").all()) await star.click();
  await expect(page.locator("#meter")).toHaveAttribute("value","6");
  await page.reload();
  await expect(page.locator(".star[aria-pressed=true]")).toHaveCount(6);
  await page.locator("#quality").selectOption("low");
  await page.locator("#reset").click();
  await expect(page.locator(".star[aria-pressed=true]")).toHaveCount(0);
});
test("reader rejects invalid file and opens trusted fixture",async ({page})=>{
  await page.goto("/index.html");
  const file=page.locator("#file");
  await file.setInputFiles({name:"invalid.html",mimeType:"text/html",buffer:Buffer.from("<p>invalid</p>")});
  await expect(page.locator("#notice")).toContainText("Selecione");
  await file.setInputFiles({name:"fixture.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify({format:"entre-paginas-v1",title:"Livro de teste",pages:["<b>Texto literal</b>"]}))});
  await expect(page.locator("#book").getByRole("heading",{name:"Livro de teste"})).toBeVisible();
  await expect(page.locator("#book p")).toHaveText("<b>Texto literal</b>");
  await expect(page.locator("#book b")).toHaveCount(0);
  await page.locator("#close").click();
  await expect(page.locator("#cover")).toBeVisible();
});

test("shared effects are optional and persist between pages", async ({page})=>{
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.goto("/index.html");
  await expect(page.locator("#motion")).toBeEnabled();
  await page.locator("#motion").click();
  await expect(page.locator("html")).toHaveClass(/motion-off/);
  await page.goto("/arcade.html");
  await expect(page.locator("#motion")).toHaveAttribute("aria-pressed","true");
  await page.goto("/atlas.html");
  await expect(page.locator("html")).toHaveClass(/motion-off/);
  await page.locator("#motion").click();
  await expect(page.locator("html")).not.toHaveClass(/motion-off/);
  await page.emulateMedia({reducedMotion:"reduce"});
  await expect(page.locator("#motion")).toBeDisabled();
  await expect(page.locator("html")).toHaveClass(/motion-off/);
});
test("decorative effects do not block game navigation",async ({page})=>{
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.goto("/arcade.html");
  await page.locator(".tile").first().click();
  await page.getByRole("button",{name:"Começar",exact:true}).click();
  await page.getByRole("button",{name:"O farol",exact:true}).click();
  await expect(page.getByRole("button",{name:"Um mapa",exact:true})).toBeVisible();
});

test("Anápolis symbolic constellation reveals six links and persists",async({page})=>{
 await page.emulateMedia({reducedMotion:"reduce"});
 await page.goto("/atlas.html");
 await expect(page.locator("#pause")).toBeDisabled();
 await expect(page.locator("#atlas-location")).toHaveText("Anápolis, Goiás");
 await expect(page.locator("#atlas-coordinates")).toHaveText("16.328° S · 48.953° W");
 await expect(page.locator("#atlas-name")).toHaveText("Constelação da primeira noite");
 await expect(page.locator("#completion")).toBeHidden();
 const [first,second,...rest] = await page.locator(".star-entry").all();
 await first.focus();
 await page.keyboard.press("Enter");
 await expect(page.locator(".star").first()).toHaveAttribute("aria-pressed","true");
 await expect(page.locator(".constellation-line.revealed")).toHaveCount(0);
 await second.click();
 await expect(page.locator(".constellation-line.revealed")).toHaveCount(1);
 for(const entry of rest)await entry.click();
 await expect(page.locator(".constellation-line.revealed")).toHaveCount(6);
 await expect(page.locator("#completion")).toBeVisible();
 await expect(page.locator("#completion-title")).toHaveText("Constelação revelada");
 await expect(page.locator("#sky")).not.toHaveClass(/revealing/);
 await page.reload();
 await expect(page.locator(".constellation-line.revealed")).toHaveCount(6);
 await page.locator("#reset").click();
 await expect(page.locator(".constellation-line.revealed")).toHaveCount(0);
});

test("Atlas reveals once and local pause skips the remaining animation",async({page})=>{
 await page.emulateMedia({reducedMotion:"no-preference"});
 await page.goto("/atlas.html");
 for(const entry of await page.locator(".star-entry").all())await entry.click();
 await expect(page.locator("#sky")).toHaveClass(/revealing/);
 await page.locator("#pause").click();
 await expect(page.locator("#sky")).not.toHaveClass(/revealing/);
 await expect(page.locator("#completion")).toBeVisible();
 await page.locator("#reset").click();
 for(const entry of await page.locator(".star-entry").all())await entry.click();
 await expect(page.locator("#sky")).not.toHaveClass(/revealing/);
 await expect(page.locator("#completion")).toBeVisible();
 await page.reload();
 await expect(page.locator("#sky")).not.toHaveClass(/revealing/);
});
test("arcade categories filter without breaking search",async({page})=>{
 await page.goto("/arcade.html");
 await page.getByLabel("Categoria").selectOption("Memória");
 await expect(page.locator(".tile:visible")).toHaveCount(1);
 await page.getByRole("searchbox").fill("não existe");
 await expect(page.locator(".tile:visible")).toHaveCount(0);
 await page.getByLabel("Categoria").selectOption("Todas");
 await page.getByRole("searchbox").fill("");
 await expect(page.locator(".tile:visible")).toHaveCount(16);
});
