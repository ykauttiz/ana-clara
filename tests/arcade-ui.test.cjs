const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const vm = require("node:vm");
const ObservatoryCore = require("../scripts/shared/core.js");

const source = readFileSync(join(__dirname, "../scripts/arcade/index.js"), "utf8");

test("O atalho para o conteúdo mantém a rota do jogo", () => {
  let focused, scrolled, skip;
  const element = () => ({
    children: [],
    setAttribute() {},
    append(child) { this.children.push(child); },
    replaceChildren() { this.children = []; },
  });
  const main = {
    ...element(),
    focus() { focused = this; },
    scrollIntoView() { scrolled = this; },
  };
  const document = {
    createElement: element,
    querySelector(selector) {
      if (selector === "main") return main;
      assert.equal(selector, ".skip-link");
      return { addEventListener(type, handler) { assert.equal(type, "click"); skip = handler; } };
    },
  };
  const location = { hash: "#g0" };
  vm.runInNewContext(source, {
    document, location, ObservatoryCore, window: { addEventListener() {} },
    games: [["Entre as páginas", "Responda às perguntas."]],
  });
  const [game] = main.children;
  assert.equal(game.className, "game-route");
  let prevented = false;
  skip({ preventDefault() { prevented = true; } });
  assert.equal(prevented, true);
  assert.equal(location.hash, "#g0");
  assert.equal(main.children[0], game);
  assert.equal(focused, main);
  assert.equal(scrolled, main);
});

test("O Arcade ignora selos inválidos no progresso salvo", () => {
  const element = () => ({
    children: [],
    setAttribute() {},
    append(child) { this.children.push(child); },
    replaceChildren() { this.children = []; },
  });
  const main = element();
  const document = {
    createElement: element,
    querySelector: selector => selector === "main" ? main : { addEventListener() {} },
  };
  for (const [saved, expected] of [
    [{}, []],
    [{ visits: ["album", "jardim"] }, ["album", "jardim"]],
    [{ visits: ["historia", { toString: null }, ["album"], "historia", "desconhecido"] }, ["historia"]],
  ]) {
    const visits = vm.runInNewContext(source + "\nJSON.stringify(visits)", {
      document, location: { hash: "#g0" },
      ObservatoryCore: { ...ObservatoryCore, read: () => saved },
      window: { addEventListener() {} },
      games: [["Entre as páginas", "Responda às perguntas."]],
    });
    assert.deepEqual(JSON.parse(visits), expected);
    assert.equal(main.children[0].className, "game-route");
  }
});
