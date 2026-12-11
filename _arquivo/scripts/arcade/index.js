"use strict";
const main = document.querySelector("main"), visits = [], artImages = ["assets/paper/cais.webp"];
const motifs = "book-open copy puzzle footprints orbit lightbulb whole-word search map mail sprout audio-lines book-copy shapes clapperboard sailboat".split(" ");
function motif(parent, id) {
  const img = el("img", "", parent, "motif");
  Object.assign(img, { src:"assets/icons/" + motifs[id] + ".svg", alt:"", width:32, height:32 });
  return img;
}
const names = [...games.map(game => game[0]), "Travessia das lanternas"];
const categories = ["História", "Memória", "Lógica", "Exploração", "Lógica", "Atenção", "Lógica", "História", "Exploração", "Exploração", "Lógica", "Atenção", "História", "Lógica", "História", "Exploração"];
const stamps = {
  historia: ["História", "A lanterna do cais se apaga. Uma leitora encontra o mapa que leva às seis luzes da enseada.", "assets/paper/biblioteca.webp", "Prateleira de livros junto à janela"],
  album: ["Álbum", "O barco ficou no cais até a última luz do dia.", "assets/paper/cais.webp", "Barco no cais ao entardecer"],
  jardim: ["Jardim", "Entre os canteiros da enseada crescem flores que abrem ao anoitecer.", "assets/paper/jardim.webp", "Uma flor rosa junto ao muro"],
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
  const tales = {
    historia: ["No verso do mapa, uma pergunta a lápis. “Se o farol apagar, como é que eu volto?” Ela olhou pela janela da biblioteca. Na outra margem, alguém tinha acabado de acender a luz de casa.", "album", "Seguir até o cais"],
    album: ["A foto estava torta. Quem tirou devia estar correndo. No canto esquerdo apareciam seis pontinhos claros. Ela virou o papel. “Conta as janelas, não as ondas.” A última janela ficava atrás do jardim.", "jardim", "Entrar no jardim"],
    jardim: ["Do outro lado do muro, um rapaz segurava uma lanterna. “Demorou, hein?” Ela entregou o mapa. “É que alguém esqueceu de desenhar o caminho de volta.” Ele estendeu a mão. “Na volta eu vou com vc.”", "g3", "Conferir meus selos"]
  };
  const [text, next, label] = tales[id];
  el("p", text, sheet, "tale");
  link(label + " →", next, sheet, "text-link");
}

function showGame(id) {
  const game = el("article", "", main, "game-route");
  link("← Jogos", "menu", game, "back");
  el("p", "Arcade da enseada · Jogo " + String(id + 1).padStart(2, "0"), game, "eyebrow");
  const icon = motif(game,id);
  game.setAttribute("data-game", String(id));
  const heading = el("h1", names[id], game);
  heading.id = "game-title";
  if (completed.has(id)) el("p", "✓ Concluído anteriormente", game);
  const area = el("section", "", game, "panel game-sheet");
  area.tabIndex = -1;
  let lastEffect;
  const react = event => {
    if (event.type === "keydown" && !event.key.startsWith("Arrow")) return;
    if (event.type === "click" && !event.target.closest("button")) return;
    const active = event.target.closest("button");
    const slot = Array.from(area.querySelectorAll("button")).indexOf(active);
    const before = area.querySelector(".traveler")?.getBoundingClientRect();
    requestAnimationFrame(() => {
      if (!area.isConnected || !window.ObservatoryMotion || window.ObservatoryMotion.reduced()) return;
      const play = window.ObservatoryMotion.animate;
      lastEffect?.cancel();
      const poses = [
        "rotateY(70deg)", "rotateY(170deg)", "rotate(90deg)", "translate(6px,-8px)",
        "rotate(150deg)", "scale(1.45)", "translateX(12px)", "rotate(-30deg) scale(1.3)",
        "translateY(-7px)", "rotate(-24deg) translateX(10px)", "scale(1.4) translateY(-4px)",
        "scale(1.55)", "rotateY(-120deg)", "rotate(-90deg)", "rotate(-20deg)", "rotate(18deg)"
      ];
      lastEffect=play(icon,[{transform:"none"},{transform:poses[id]},{transform:"none"}],{duration:510,easing:"ease-in-out"});
      const traveler = area.querySelector(".traveler");
      if (before && traveler) {
        const after = traveler.getBoundingClientRect();
        play(traveler,[{transform:"translate("+(before.x-after.x)+"px,"+(before.y-after.y)+"px)"},{transform:"none"}],{duration:210});
      }
      const heading = area.querySelector("h2");
      const target = heading || area.querySelectorAll("button")[slot];
      if(target) play(target,[
        {transform:heading?"translateY(14px)":id===1?"rotateY(80deg)":"scale(.92)"},
        {transform:"none"}
      ],{duration:heading?530:220,easing:"ease-out"});
    });
  };
  area.addEventListener?.("click", react, true);
  area.addEventListener?.("keydown", react, true);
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
    motif(tile,id);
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
