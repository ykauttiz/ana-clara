const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const vm = require("node:vm");

const source = readFileSync(join(__dirname, "../scripts/home/index.js"), "utf8");

function setup() {
  const elements = new Map();
  const location = { hash: "" };
  let changeRoute;
  const get = id => {
    if (!elements.has(id)) elements.set(id, {
      value: "", textContent: "", files: [], children: [],
      classList: { toggle() {} },
      style: { setProperty(key, value) { this[key] = value; } }, scrollIntoView() {},
      setAttribute() {}, removeAttribute() {}, focus() {}, replaceChildren() { this.children = []; },
      append(child) { this.children.push(child); },
    });
    return elements.get(id);
  };
  vm.runInNewContext(source, {
    document: {
      getElementById: get, createElement: () => get(Symbol()),
      documentElement: get("html"), addEventListener() {},
      querySelector: get,
    },
    window: { addEventListener(type, listener) { if (type === "hashchange") changeRoute = listener; } },
    location,
    ObservatoryCore: { read: () => 0 },
  });
  return { get, changeRoute: () => { location.hash = "#" + location.hash; changeRoute(); } };
}

test("A enseada abre sem depender do leitor", () => {
  const {get,changeRoute}=setup();
  get("play").onclick();
  changeRoute();
  assert.equal(get("jogo").hidden,false);
  assert.equal(get("field").children.length,12);
  assert.equal(get("cover").hidden,true);
});
test("O código da capa não recebe arquivos pessoais",()=>{
  assert.doesNotMatch(source,/parseBook|readGeneration|openBook|\.files\[/);
});
