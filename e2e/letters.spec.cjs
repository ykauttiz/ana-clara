const { test, expect } = require("@playwright/test");

test("carta e três montes sem repetição", async ({ page }) => {
  await page.goto("/index.html");
  await page.locator("#letter").click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#letter")).toBeFocused();
  for (const button of await page.locator("#decks button").all()) {
    if (await button.getAttribute("aria-pressed") !== "true") await button.click();
    const seen = new Set();
    for (let n = 0; n < 12; n++) {
      seen.add(await page.locator("#prompt").innerText());
      await page.locator("#draw").click();
    }
    expect(seen.size).toBe(12);
  }
});

test("leitura local, navegação e descarte", async ({ page }) => {
  await page.goto("/index.html");
  const requests = [];
  page.on("request", req => requests.push(req.url()));
  const edition = {format:"entre-paginas-v1",title:"Exemplo",pages:["Primeira", "Última"]};
  await page.locator("#file").setInputFiles({name:"book.json", mimeType:"application/json",buffer:Buffer.from(JSON.stringify(edition))});
  await expect(page.locator("#prev")).toBeDisabled();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#book p")).toHaveText("Última");
  await expect(page.locator("#next")).toBeDisabled();
  await page.locator("#size").click();
  await expect(page.locator("#reader")).toHaveClass(/enlarged/);
  await page.locator("#prev").click();
  await expect(page.locator("#book p")).toHaveText("Primeira");
  await page.keyboard.press("Escape");
  await expect(page.locator("#book")).toBeEmpty();
  expect(requests.filter(url => !url.includes("/assets/"))).toEqual([]);
});

test("fotos da capa, filme sob demanda e pausa ao sair", async ({ page }) => {
  await page.goto("/index.html");
  for (const caption of ["A rosa", "O bilhete", "O livro"]) {
    await page.locator(".folio").click();
    await expect(page.locator("#caption")).toContainText(caption);
  }
  const film = page.locator("#film");
  await expect(film).toHaveJSProperty("paused", true);
  await page.locator("#watch").click();
  await expect.poll(() => film.evaluate(v => v.currentTime)).toBeGreaterThan(0);
  await page.locator("#play").click();
  await expect(film).toHaveJSProperty("paused", true);
});
