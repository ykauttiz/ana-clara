const {test, expect} = require("@playwright/test");
const downRight = ["Descer","Descer","Descer","Direita","Direita","Direita"];
const games = [
  ["O farol","Um mapa","No cais"], [0,5,1,2,3,4], [0,1,1,3,2,3],
  ["Conferir selos"], ["☆ 1","☆ 2","☆ 3","☆ 4","☆ 5"], Array(5).fill("✴"),
  [7,4], ["Mais uma pista","Marcador de página"], downRight, downRight,
  ["Preparar a terra","Plantar","Regar","Aguardar o broto"],
  Array(4).fill("Marcar batida"), ["O mapa","A travessia","A chegada"],
  [5,8], ["No bosque","Seguir a luz"]
];
for (const [id, steps] of games.entries()) {
  test("concluir, recarregar e reiniciar o jogo " + (id + 1), async ({page}) => {
    if (id === 1) await page.addInitScript(() => { Math.random = () => 0; });
    if (id === 3) {
      for (const stop of ["historia","album","jardim"]) {
        await page.goto("/arcade.html#" + stop);
        await expect(page.locator("main h1, main h2").first()).toBeVisible();
      }
    }
    await page.goto("/arcade.html#g" + id);
    await page.getByRole("button",{name:"Começar",exact:true}).click();
    const sheet = page.locator(".game-sheet");
    for (const [index, step] of steps.entries()) {
      if (id === 11 && index > 0) await page.waitForTimeout(1000);
      const control = typeof step === "number" ? sheet.locator(".board button").nth(step)
        : sheet.getByRole("button",{name:step,exact:true});
      await control.click();
    }
    await expect(sheet.getByRole("heading",{name:"Página concluída"})).toBeVisible();
    await sheet.getByRole("button",{name:"Recomeçar"}).click();
    await expect(sheet.getByRole("heading",{name:"Página concluída"})).toHaveCount(0);
    await page.goto("/arcade.html");
    await page.reload();
    await expect(page.locator('a.tile[href="#g' + id + '"]')).toHaveAttribute("data-done","true");
  });
}
