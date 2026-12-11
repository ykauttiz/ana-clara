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

test("fotos da capa, filme sob demanda e pausa ao sair", async ({ page }) => {
  await page.goto("/index.html");
  for (const caption of ["O jardim", "O bilhete", "O cais"]) {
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
