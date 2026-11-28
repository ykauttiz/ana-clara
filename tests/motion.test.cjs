const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const vm = require("node:vm");

const source = readFileSync(join(__dirname, "../scripts/shared/motion.js"), "utf8");

function setup({ reduced = false, arcade = false, saved = false } = {}) {
  let cleanup;
  const classes = new Set();
  const element = () => ({
    isConnected: true,
    style: { setProperty() {} },
    children: [],
    setAttribute() {},
    append(child) { this.children.push(child); },
    querySelector() { return undefined; },
    remove() { this.isConnected = false; },
  });
  const window = { addEventListener() {} };
  const document = {
    body: { classList: { contains: name => arcade && name === "arcade-page" } },
    documentElement: {
      classList: {
        contains: name => classes.has(name),
        add: name => classes.add(name),
        toggle: (name, value) => value ? classes.add(name) : classes.delete(name),
      },
    },
    createElement: element,
    hidden: false,
    addEventListener() {},
    querySelectorAll: () => [],
  };
  vm.runInNewContext(source, {
    window, document,
    matchMedia: () => ({ matches: reduced }),
    ObservatoryCore: { read: () => Number(saved) },
    setTimeout: callback => { cleanup = callback; },
  });
  return { motion: window.ObservatoryMotion, document, host: element(), cleanup: () => cleanup() };
}

test("Uma celebração renderiza faíscas temporárias", () => {
  const { motion, host, cleanup } = setup();
  motion.celebrate(host);
  const [burst] = host.children;
  assert.equal(burst.className, "motion-sparks");
  assert.equal(burst.children.length, 10);
  cleanup();
  assert.equal(burst.isConnected, false);
});

test("Celebrações não executam com movimento reduzido ou com a página oculta", () => {
  const hidden = setup();
  hidden.document.hidden = true;
  const system = setup({ reduced: true });
  const saved = setup({ arcade: true, saved: true });
  assert.equal(system.motion.reduced(), true);
  assert.equal(saved.motion.reduced(), true);
  assert.equal(hidden.motion.reduced(), false);
  for (const { motion, host } of [system, saved, hidden]) {
    motion.celebrate(host);
    assert.equal(host.children.length, 0);
    assert.doesNotThrow(() => motion.celebrate(null));
  }
});
