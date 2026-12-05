"use strict";
const main = document.querySelector("main"), visits = [], artImages = ["enseada.svg"];
const names = [...games.map(game => game[0]), "Travessia das lanternas"];
const categories = ["História", "Memória", "Lógica", "Exploração", "Lógica", "Atenção", "Lógica", "História", "Exploração", "Exploração", "Lógica", "Atenção", "História", "Lógica", "História", "Exploração"];
const stamps = {
  historia: ["História", "A lanterna do cais se apaga. Uma leitora encontra o mapa que leva às seis luzes da enseada.", "assets/paper/biblioteca.webp", "Biblioteca em miniatura entre flores de papel"],
  album: ["Álbum", "Uma gravura do cais no fim da tarde.", "assets/paper/cais.webp", "Gravura da enseada"],
  jardim: ["Jardim", "Entre os canteiros da enseada crescem flores que abrem ao anoitecer.", "assets/paper/jardim.webp", "Rosas de papel com borboletas douradas"],
};
const key = "entre-paginas-arcade-v2";
const saved = ObservatoryCore.read(key, {}) || {};
const completed = new Set(ObservatoryCore.validIds(saved.completed, names.length));
if (Array.isArray(saved.visits)) {
  visits.push(...new Set(saved.visits.filter(id => typeof id === "string" && Object.hasOwn(stamps, id))));
}

function save() {
  ObservatoryCore.write(key, { completed: [...completed], visits });
}

function markComplete(id) {
  const fresh = !completed.has(id);
  completed.add(id);
  save();
  if (fresh) document.dispatchEvent(new Event("observatory:achievement"));
}

function el(tag, text, parent, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  parent.append(node);
  return node;
}

function link(text, hash, parent, className) {
  const anchor = el("a", text, parent, className);
  anchor.href = "#" + hash;
  return anchor;
}

function button(text, parent, action, className) {
  const control = el("button", text, parent, className);
  control.type = "button";
  control.onclick = action;
  return control;
}

let dispose = () => {};

function showStamp(id) {
  if (!visits.includes(id)) {
    visits.push(id);
    save();
  }
  const [title, description, src, alt] = stamps[id];
  link("← Todos os jogos", "menu", main, "back");
  const sheet = el("article", "", main, "story-sheet");
  el("p", "Entre páginas · Coleção de selos", sheet, "eyebrow");
  el("h1", title, sheet);
  el("p", description, sheet);
  const image = el("img", "", sheet);
  Object.assign(image, { src, alt, loading: "lazy" });
}

function showGame(id) {
  const game = el("article", "", main, "game-route");
  link("← Jogos", "menu", game, "back");
  el("p", "Arcade da enseada · Jogo " + String(id + 1).padStart(2, "0"), game, "eyebrow");
  const heading = el("h1", names[id], game);
  heading.id = "game-title";
  if (completed.has(id)) el("p", "✓ Concluído anteriormente", game);
  const area = el("section", "", game, "panel game-sheet");
  area.tabIndex = -1;
  area.setAttribute("aria-labelledby", heading.id);
  el("p", games[id]?.[1] || "Recolha seis lanternas com o barco.", area);
  button("Começar", area, () => {
    if (id === 15) dispose = startVoyage(area, () => markComplete(id));
    else {
      playGame(id, area, { visits }, markComplete);
      area.focus({ preventScroll: true });
    }
  }, "primary");
}

function showLibrary() {
  const cover = el("section", "", main, "arcade-cover");
  const intro = el("div", "", cover);
  el("p", "Uma coleção de pequenas aventuras", intro, "eyebrow");
  el("h1", "Arcade da enseada", intro);
  el("p", "Escolha uma pequena aventura. Explore no seu ritmo, sem prazo.", intro, "lead");
  const illustration = el("img", "", cover);
  Object.assign(illustration, { src: "assets/paper/cartas.webp", alt: "", width: 480, height: 260 });

  const panel = el("section", "", main, "panel arc-progress");
  panel.setAttribute("aria-label", "Progresso e busca");
  const tracking = el("div", "", panel, "arc-tracking");
  el("p", "Seu progresso", tracking, "eyebrow");
  el("strong", completed.size + " de " + names.length + " jogos concluídos", tracking);
  const meter = el("progress", "", tracking);
  meter.max = names.length;
  meter.value = completed.size;
  meter.setAttribute("aria-label", "Jogos concluídos");

  const tools = el("div", "", panel, "arc-tools");
  const fields = el("div", "", tools, "arc-fields");
  const label = el("label", "Encontrar jogo", fields);
  const filter = el("input", "", label);
  filter.type = "search";
  filter.placeholder = "Digite um nome";
  const categoryLabel = el("label", "Categoria", fields);
  const category = el("select", "", categoryLabel);
  for (const name of ["Todas", ...new Set(categories)]) el("option", name, category).value = name;
  const row = el("div", "", tools, "row");
  let onlyUnfinished = false;
  const toggle = button("Só não concluídos", row, () => {
    onlyUnfinished = !onlyUnfinished;
    toggle.setAttribute("aria-pressed", String(onlyUnfinished));
    applyFilter();
  }, "quiet");
  toggle.setAttribute("aria-pressed", "false");
  button("Limpar progresso", row, () => {
    if (!confirm("Limpar as conquistas e visitas neste aparelho?")) return;
    completed.clear();
    visits.length = 0;
    save();
    route();
    main.focus();
  }, "quiet");

  el("h2", "Todos os jogos", main);
  const empty = el("p", "Nenhum jogo encontrado. Tente outro nome ou ajuste o filtro.", main, "empty-games");
  empty.setAttribute("role", "status");
  empty.hidden = true;
  const grid = el("div", "", main, "game-grid");
  const tiles = names.map((name, id) => {
    const done = completed.has(id);
    const tile = link("", "g" + id, grid, "tile");
    tile.dataset.done = String(done);
    el("span", String(id + 1).padStart(2, "0"), tile, "game-number").setAttribute("aria-hidden", "true");
    const words = el("div", "", tile, "game-words");
    el("strong", name, words);
    el("small", categories[id] + (done ? " · Concluído" : ""), words);
    el("span", done ? "✓" : "→", tile, "game-arrow").setAttribute("aria-hidden", "true");
    return tile;
  });

  function applyFilter() {
    const query = ObservatoryCore.normalize(filter.value.trim());
    let visible = 0;
    tiles.forEach((tile, id) => {
      tile.hidden = (onlyUnfinished && completed.has(id)) ||
        (category.value !== "Todas" && categories[id] !== category.value) ||
        !ObservatoryCore.normalize(names[id]).includes(query);
      if (!tile.hidden) visible++;
    });
    empty.hidden = visible !== 0;
  }

  filter.addEventListener("input", applyFilter);
  category.addEventListener("change", applyFilter);
  const treasure = el("section", "", main, "section-rule");
  el("p", "Coleção de selos", treasure, "eyebrow");
  el("h2", "Paradas da caça ao tesouro", treasure);
  const stops = el("div", "", treasure, "row");
  Object.entries(stamps).forEach(([id, [title]]) => {
    link(visits.includes(id) ? "✓ " + title : title, id, stops, "stamp");
  });
}

function route() {
  const id = location.hash.slice(1);
  dispose();
  dispose = () => {};
  main.replaceChildren();
  if (Object.hasOwn(stamps, id)) showStamp(id);
  else if (/^g(?:[0-9]|1[0-5])$/.test(id)) showGame(Number(id.slice(1)));
  else showLibrary();
}

document.querySelector(".skip-link").addEventListener("click", event => {
  event.preventDefault();
  main.focus();
  main.scrollIntoView();
});
window.addEventListener("hashchange", () => {
  route();
  window.scrollTo(0, 0);
  main.focus({ preventScroll: true });
});
route();
