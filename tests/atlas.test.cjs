const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const vm = require("node:vm");
const ObservatoryCore = require("../scripts/shared/core.js");

const source = readFileSync(join(__dirname, "../scripts/atlas/index.js"), "utf8");

test("Reiniciar a constelação e limpar os dados interrompem os efeitos de descoberta", () => {
  const elements = new Map();
  const pulses = [];
  let spark;
  const element = () => ({
    children: [], style: { setProperty() {} }, classList: { toggle() {} },
    append(child) { this.children.push(child); },
    getContext() { return null; },
    setAttribute() {},
    querySelector() { return spark; },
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
    ObservatoryCore, matchMedia: () => ({ matches: false }),
    performance: { now: () => 0 },
    document: { getElementById, createElement: element, documentElement: element(), addEventListener() {} },
    window: { addEventListener() {}, ObservatoryMotion: {
      sync() {},
      celebrate() { spark = { remove() { spark = undefined; } }; },
    } },
  });
  const [star] = getElementById("stars").children;
  for (const control of ["reset", "clear"]) {
    getElementById(control).onclick();
    assert.equal(getElementById("meter").value, 0);
    star.onclick();
    assert.equal(getElementById("meter").value, 1);
    assert.ok(spark);
    getElementById(control).onclick();
    assert.equal(getElementById("meter").value, 0);
    assert.equal(pulses.at(-1).canceled, true);
    assert.equal(spark, undefined);
  }
});
