"use strict";
(() => {
const $ = (id) => document.getElementById(id);
    let hits = 0,
      target = 0, readGeneration = 0;
    let pages = [], current = 0;
    function turn(index) {
      if (index < 0 || index >= pages.length) return;
      const direction = Math.sign(index - current);
      current = index;
      const paragraph = document.createElement("p");
      paragraph.textContent = pages[index];
      $("book").replaceChildren($("book").children[0], paragraph);
      $("position").textContent = (index + 1) + " de " + pages.length;
      $("prev").disabled = index === 0;
      $("next").disabled = index === pages.length - 1;
      if (!$("reader").hidden) {
        $("book").scrollIntoView?.({block: "start"});
        window.ObservatoryMotion?.animate(paragraph, [
          { opacity: .2, transform: "perspective(800px) rotateY(" + direction * 20 + "deg)" },
          { opacity: 1, transform: "none" }
        ], { duration: 400, easing: "ease-out" });
      }
    }
    $("prev").onclick = () => turn(current - 1);
    $("next").onclick = () => turn(current + 1);
    $("size").onclick = () => {
      const enlarged = $("reader").classList.toggle("enlarged");
      $("size").setAttribute("aria-pressed", String(enlarged));
    };
    window.addEventListener("keydown", event => {
      if ($("reader").hidden || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "ArrowRight") turn(current + 1);
      if (event.key === "ArrowLeft") turn(current - 1);
      if (event.key === "Escape") $("close").onclick();
    });
    function clearBook() {
      readGeneration++;
      pages = [];
      $("position").textContent = "";
      $("book").replaceChildren();
      $("file").value = "";
      $("notice").textContent = "";
    }
    function renderEdition(edition) {
      const validText = (value, limit) =>
        typeof value === "string" && value.length <= limit && value.trim().length > 0;
      if (edition?.format !== "entre-paginas-v1" || !validText(edition.title, 200) ||
          !Array.isArray(edition.pages) || edition.pages.length < 1 || edition.pages.length > 100 ||
          !edition.pages.every(page => validText(page, 20000))) {
        throw new Error("Formato de edição inválido");
      }
      clearBook();
      const title = document.createElement("h2");
      title.textContent = edition.title;
      $("book").append(title);
      pages = edition.pages;
      turn(0);
    }
    function board() {
      const grid = $("field");
      grid.replaceChildren();
      $("score").textContent =
        hits === 7 ? "O barco chegou ao cais." : hits + " de 7 luzes";
      if (hits === 7) { document.dispatchEvent(new Event("observatory:achievement")); return; }
      for (let i = 0; i < 12; i++) {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = i === target ? "✴" : "·";
        b.classList.toggle("lit", i === target);
        b.setAttribute(
          "aria-label",
          "Janela " + (i + 1) + (i === target ? " acesa" : ""),
        );
        b.onclick = () => {
          if (i !== target) return;
          hits++;
          target = ObservatoryCore.nextIndex(target, 12);
          board();
          if (hits < 7) grid.children[target].focus();
          else $("restart").focus();
        };
        grid.append(b);
      }
    }
    function showGame() {
      hits = 0;
      target = Math.floor(Math.random() * 12);
      $("cover").hidden = true;
      $("library").hidden = true;
      $("reader").hidden = true;
      clearBook();
      $("jogo").hidden = false;
      board();
      $("field").children[target].focus();
    }
    function start() {
      if (location.hash !== "#jogo") location.hash = "jogo";
      else showGame();
    }
    $("play").onclick = start;
    $("restart").onclick = showGame;
    function showHome() {
      $("cover").hidden = false;
      $("library").hidden = false;
      $("reader").hidden = true;
      $("jogo").hidden = true;
      clearBook();
      $("play").focus();
    }
    function home() {
      if (location.hash === "#jogo") location.hash = "";
      else showHome();
    }
    $("close").onclick = () => {
      home();
      $("file").focus();
    };
    window.addEventListener("pagehide", () => {
      if (!$("reader").hidden) showHome();
      else clearBook();
    });
    $("back").onclick = home;
    window.addEventListener("hashchange", () => {
      if (location.hash === "#jogo") showGame();
      else if (!$("jogo").hidden) showHome();
    });
    if (location.hash === "#jogo") showGame();
    $("file").onchange = async () => {
      const f = $("file").files[0];
      if (!f) return;
      const generation = ++readGeneration;
      $("notice").textContent = "Lendo a edição…";
      try {
        if (f.size > 1000000) throw Error();
        const page = await f.text();
        if (generation !== readGeneration) return;
        renderEdition(JSON.parse(page));
        $("cover").hidden = true;
        $("library").hidden = true;
        $("jogo").hidden = true;
        $("reader").hidden = false;
        $("close").focus();
      } catch {
        if (generation !== readGeneration) return;
        $("notice").textContent =
          "Selecione o arquivo JSON da edição Entre páginas (até 1 MB).";
        $("file").value = "";
      }
    };

})();
