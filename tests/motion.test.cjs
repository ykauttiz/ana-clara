const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const vm = require("node:vm");

const source = readFileSync(join(__dirname, "../scripts/shared/motion.js"), "utf8");

function setup({ reduced = false, saved = false } = {}) {
  let cleanup;
  const handlers = new Map();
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
    body: element(),
    documentElement: {
      classList: {
        contains: name => classes.has(name),
        add: name => classes.add(name),
        toggle: (name, value) => value ? classes.add(name) : classes.delete(name),
      },
    },
    createElement: element,
    hidden: false,
    addEventListener(type, handler) { handlers.set(type, handler); },
    dispatchEvent() {},
    getElementById: () => null,
    querySelector: selector => selector === ".scene .art" ? null : { getBoundingClientRect: () => ({left:0,top:0,width:100}) },
  };
  vm.runInNewContext(source, {
    window, document, Event, innerHeight: 600,
    matchMedia: () => ({ matches: reduced }),
    ObservatoryCore: { read: () => Number(saved) },
    setTimeout: callback => { cleanup = callback; },
  });
  return { motion: window.ObservatoryMotion, document, host: document.body,
    celebrate: () => handlers.get("observatory:achievement")(), cleanup: () => cleanup() };
}

test("Uma celebração renderiza faíscas temporárias", () => {
  const { celebrate, host, cleanup } = setup();
  celebrate();
  const [burst] = host.children;
  assert.equal(burst.className, "motion-sparkle");
  assert.equal(burst.children.length, 5);
  cleanup();
  assert.equal(burst.isConnected, false);
});

test("Celebrações não executam com movimento reduzido ou com a página oculta", () => {
  const hidden = setup();
  hidden.document.hidden = true;
  const system = setup({ reduced: true });
  const saved = setup({ saved: true });
  assert.equal(system.motion.reduced(), true);
  assert.equal(saved.motion.reduced(), true);
  assert.equal(hidden.motion.reduced(), false);
  for (const { celebrate, host } of [system, saved, hidden]) {
    celebrate();
    assert.equal(host.children.length, 0);
  }
});
