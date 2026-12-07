"use strict";
(() => {
const $ = (id) => document.getElementById(id);
    let hits = 0, target = 0;
    function board() {
      const grid = $("field");
      grid.replaceChildren();
      $("inlet").style.setProperty("--distance", (hits / 7 * 82) + "%");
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
      $("jogo").hidden = true;
      $("play").focus({preventScroll:true});
    }
    function home() {
      if (location.hash === "#jogo") location.hash = "";
      else showHome();
    }
    $("back").onclick = home;
    window.addEventListener("hashchange", () => {
      if (location.hash === "#jogo") showGame();
      else if (!$("jogo").hidden) showHome();
    });
    if (location.hash === "#jogo") showGame();
})();
