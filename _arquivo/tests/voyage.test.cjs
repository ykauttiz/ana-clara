const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");

const source = readFileSync(join(__dirname, "../scripts/arcade/voyage.js"), "utf8");

function voyage(reduced = false, saved = false) {
  let controls, completions = 0;
  const element = () => ({
    style: {},
    classList: { add() {}, remove() {}, toggle() {} },
    focus() {},
  });
  const host = {
    ...element(),
    set innerHTML(_) {
      controls = Object.fromEntries([
        ".sailboat", ".lantern", ".sailing", ".voyage-status",
        ".mode", ".advance", ".reset-voyage", "up", "down",
      ].map(selector => [selector, element()]));
      controls.up.dataset = { dir: "-1" };
      controls.down.dataset = { dir: "1" };
    },
    querySelector(selector) { return controls[selector]; },
    querySelectorAll(selector) {
      const directions = [controls.up, controls.down];
      return selector === "[data-dir]" ? directions : [...directions, controls[".advance"], controls[".mode"]];
    },
  };
  const document = { addEventListener() {}, removeEventListener() {} };
  const window = saved ? { ObservatoryMotion: { reduced: () => true } } : {};
  const start = new Function("document", "window", "matchMedia", "requestAnimationFrame", "cancelAnimationFrame", source + "\nreturn startVoyage;")(
    document, window, () => ({ matches: reduced }), () => 1, () => {},
  );
  start(host, () => completions++);
  return { control: selector => host.querySelector(selector), completed: () => completions };
}

test("Travessia inicia por turnos quando a redução de efeitos foi salva na Capa", () => {
  const { control } = voyage(false, true);
  assert.equal(control(".advance").hidden, false);
  assert.equal(control(".mode").textContent, "Jogar em movimento");
  assert.equal(control(".mode").disabled, true);
});

test("Travessia reinicia sem trocar o modo escolhido", () => {
  const { control } = voyage();
  assert.equal(control(".advance").hidden, false);
  control("up").onclick();
  control(".advance").onclick();
  assert.match(control(".voyage-status").textContent, /1\/6/);
  control(".reset-voyage").onclick();
  assert.equal(control(".advance").hidden, false);
  assert.match(control(".voyage-status").textContent, /0\/6/);
  control(".mode").onclick();
  control(".reset-voyage").onclick();
  assert.equal(control(".advance").hidden, true);
});

test("Travessia por turnos permite errar uma onda e recolher as seis luzes", () => {
  const { control, completed } = voyage(true);
  assert.equal(control(".advance").hidden, false);
  control(".advance").onclick();
  assert.match(control(".voyage-status").textContent, /Outra lanterna vem aí\. 0\/6/);
  let lane = 1;
  for (const target of [2, 1, 2, 0, 1, 0]) {
    while (lane < target) { control("down").onclick(); lane++; }
    while (lane > target) { control("up").onclick(); lane--; }
    control(".advance").onclick();
  }
  control(".advance").onclick();
  assert.match(control(".voyage-status").textContent, /Farol aceso/);
  assert.equal(completed(), 1);
});
