const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const vm = require("node:vm");
const ObservatoryCore = require("../scripts/shared/core.js");
const config = require("../scripts/atlas/config.js");

const source = readFileSync(join(__dirname, "../scripts/atlas/index.js"), "utf8");

test("A configuração preserva o ID e descreve a primeira noite", () => {
  assert.equal(config.id, "anapolis-first-night");
  assert.equal(config.location, "Anápolis, Goiás");
  assert.equal(config.coordinates, "16.328° S · 48.953° W");
  assert.equal(config.title, "Constelação da primeira noite");
  for (const field of ["eyebrow", "description", "subtext", "completionTitle", "completionText"]) assert.ok(config[field]);
});

test("six unique stars and valid normalized positions", () => {
  assert.equal(config.stars.length, 6);
  assert.equal(new Set(config.stars.map(s => s.label)).size, 6);
  for (const s of config.stars) {
    assert.ok(s.x > 0 && s.x < 100 && s.y > 0 && s.y < 100);
    assert.ok(s.note);
  }
});

test("closed constellation with six edges and no invalid indices", () => {
  assert.equal(config.connections.length, 6);
  const degrees = Array(6).fill(0);
  for (const [a, b] of config.connections) {
    assert.notEqual(a, b);
    assert.ok(a >= 0 && a < 6 && b >= 0 && b < 6);
    degrees[a]++;
    degrees[b]++;
  }
  assert.deepEqual(degrees, [2, 2, 2, 2, 2, 2]);
  const [notch, upperLeft, , tip, , upperRight] = config.stars;
  assert.ok(upperLeft.y < notch.y && upperRight.y < notch.y && notch.y < tip.y);
  assert.ok(upperLeft.x < notch.x && notch.x < upperRight.x);
});

test("Reiniciar a constelação e limpar os dados interrompem os efeitos de descoberta", () => {
  const elements = new Map();
  const pulses = [];
  const element = () => ({
    children: [], style: { setProperty() {} }, classList: { toggle() {}, add() {}, remove() {} },
    get firstChild() { return this.children[0]; },
    append(...children) { this.children.push(...children); },
    addEventListener(type, handler) { this["on" + type] = handler; },
    getContext() { return null; },
    setAttribute() {},
    animate() {
      const pulse = { canceled: false, cancel() { this.canceled = true; } };
      pulses.push(pulse);
      return pulse;
    },
  });
  const getElementById = id => {
    if (!elements.has(id)) elements.set(id, element());
    return elements.get(id);
  };
  vm.runInNewContext(source, {
    ObservatoryCore, matchMedia: () => ({ matches: false }), confirm: () => true,
    performance: { now: () => 0 },
    document: { getElementById, createElement: element, createElementNS: element, documentElement: element(), addEventListener() {} },
    window: { AtlasConfig: config, addEventListener() {}, ObservatoryMotion: { reduced: () => false, animate: el => el.animate() } },
  });
  const [star] = getElementById("stars").children;
  for (const control of ["reset", "clear"]) {
    getElementById(control).onclick();
    assert.equal(getElementById("meter").value, 0);
    star.onclick();
    assert.equal(getElementById("meter").value, 1);
    getElementById(control).onclick();
    assert.equal(getElementById("meter").value, 0);
    assert.equal(pulses.at(-1).canceled, true);
  }
});
