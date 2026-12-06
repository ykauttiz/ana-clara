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

test("O leitor não muda de página sem arquivo e permite tentar outra vez após erro", async () => {
  const { get } = setup();
  const input = get("file");
  await input.onchange();
  assert.equal(get("notice").textContent, "");
  input.value = "edicao.html";
  input.files = [{ size: 10, text: async () => "Arquivo inválido" }];
  await input.onchange();
  assert.equal(input.value, "");
  assert.match(get("notice").textContent, /Selecione o arquivo/);
  input.value = "edicao.html";
  input.files = [{ size: 20, text: async () => JSON.stringify({format:"entre-paginas-v1", title:"Edição", pages:["Texto"]}) }];
  await input.onchange();
  assert.equal(input.value, "");
  assert.equal(get("notice").textContent, "");
  assert.equal(get("reader").hidden, false);
});

test("Começar a procurar luzes cancela uma leitura pendente e limpa o aviso", async () => {
  const { get, changeRoute } = setup();
  let finish;
  get("file").files = [{ size: 20, text: () => new Promise(resolve => { finish = resolve; }) }];
  const pending = get("file").onchange();
  assert.match(get("notice").textContent, /Lendo/);
  get("play").onclick({ preventDefault() {} });
  changeRoute();
  finish("entre-paginas-v1");
  await pending;
  assert.equal(get("notice").textContent, "");
  assert.equal(get("reader").hidden, true);
  assert.equal(get("jogo").hidden, false);
});
