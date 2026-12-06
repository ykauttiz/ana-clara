"use strict";
(() => {
const $ = (id) => document.getElementById(id);
    let hits = 0,
      target = 0, readGeneration = 0;
    let pages = [], current = 0, opener = $("file");
    const notes = [
      "Capítulo 1 · Só mais um pouquinho\n\nEu queria saber em que momento eu comecei a demorar pra te dar boa noite. Pq antes era só falar que ia dormir e pronto. Aí um dia eu já tava deitado, com o olho fechando, e inventei de te perguntar uma coisa que dava tranquilamente pra perguntar no outro dia.\n\nA verdade é que eu nem queria saber a resposta naquela hora kkkkk. Queria que vc ficasse mais um pouquinho.",
      "E aí vc respondia.\n\nEu lia, começava a digitar, apagava e ia lá em cima ler de novo. Às vezes nem tinha nada demais. Era só vc falando do seu dia, do jeito que vc fala msm.\n\nFoi aí que eu percebi uma coisa muito besta. Se acontecesse alguma coisa engraçada cmg amanhã, eu já sabia pra quem eu ia querer contar primeiro.",
      "No outro dia\n\nO pior é que quando chegava o outro dia eu podia finalmente fazer aquela pergunta. E cadê que eu lembrava qual era? kkkkk\n\nEu lembrava de vc. Da pergunta eu não faço ideia até hj.",
      "Capítulo 2 · A parte que eu queria ver\n\nEnquanto eu fazia isso aqui eu fiquei imaginando vc abrindo o livro. Será que vc ia ler tudo certinho ou ia apertar todos os botões primeiro?\n\nEu ia falar pra vc ir na ordem. Mas se fosse eu já tinha apertado tudo faz tempo.",
      "Um bilhete no meio\n\nSe eu tiver aí do seu lado agr, olha pra mim um pouquinho.\n\nSe eu tiver com aquela cara de quem tá esperando vc terminar de ler pra perguntar se gostou, pode rir kkkkk. Eu sabia.",
      "Última página, por enquanto\n\nA parte que eu mais gostei foi a da pergunta que eu esqueci. Pq eu ainda faço isso. Até pra terminar esse bilhete eu tô arrumando assunto.\n\nEnfim, amor. Quando vc puder, me conta como foi seu dia? Quero saber até da parte que vc acha que não tem nada demais."
    ];
    function openBook(edition, source) {
      renderEdition(edition);
      opener = source;
      $("cover").hidden = $("library").hidden = $("jogo").hidden = true;
      $("reader").hidden = false;
      $("close").focus();
      window.Journal?.open(edition);
      window.Binding?.open(pages, edition.since);
      $("reader").scrollIntoView({block:"start"});
    }
    $("read-notes").onclick = () => {
      $("envelope").close();
      openBook({format:"entre-paginas-v1",title:"Só mais cinco minutinhos",pages:notes}, $("letter"));
    };
    function turn(index) {
      if (index < 0 || index >= pages.length) return;
      const direction = Math.sign(index - current);
      const previous = pages[current];
      current = index;
      const paragraph = document.createElement("p");
      paragraph.textContent = pages[index];
      $("book").replaceChildren($("book").children[0], paragraph);
      $("position").textContent = (index + 1) + " de " + pages.length;
      $("prev").disabled = index === 0;
      $("next").disabled = index === pages.length - 1;
      if (!$("reader").hidden) {
        $("book").scrollIntoView?.({block: "start"});
        window.Binding?.turn(index, direction, previous);
      }
    }
    $("jump").onchange = () => turn(Number($("jump").value));
    $("prev").onclick = () => turn(current - 1);
    $("next").onclick = () => turn(current + 1);
    $("size").onclick = () => {
      const enlarged = $("reader").classList.toggle("enlarged");
      $("size").setAttribute("aria-pressed", String(enlarged));
    };
    window.addEventListener("keydown", event => {
      if ($("reader").hidden || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key !== "Escape" && (event.target === $("jump") || event.target.closest?.("#keepsakes"))) return;
      if (event.key === "ArrowRight") turn(current + 1);
      if (event.key === "ArrowLeft") turn(current - 1);
      if (event.key === "Escape") $("close").onclick();
    });
    function clearBook() {
      readGeneration++;
      window.Journal?.clear();
      window.Binding?.clear();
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
      current = 0;
      pages = edition.pages;
      turn(0);
    }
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
      $("play").focus({preventScroll:true});
    }
    function home() {
      if (location.hash === "#jogo") location.hash = "";
      else showHome();
    }
    $("close").onclick = () => {
      home();
      opener.focus();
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
    // Read the data section as plain text. Never insert imported markup into the DOM.
    function parseBook(raw) {
      const text = raw.replace(/^\uFEFF/, "").trimStart();
      if (!text.startsWith("<")) return JSON.parse(text);
      const marker = "<script>const edition=";
      const at = text.indexOf(marker);
      const end = text.indexOf(";const pictures=", at + marker.length);
      if (at < 0 || end < 0) throw Error();
      return JSON.parse(text.slice(at + marker.length, end));
    }
    $("file").onchange = async () => {
      const f = $("file").files[0];
      if (!f) return;
      const generation = ++readGeneration;
      $("notice").textContent = "Lendo a edição…";
      try {
        if (f.size > 5000000) {
          $("notice").textContent = "Selecione um livro HTML ou JSON de até 5 MB.";
          $("file").value = "";
          return;
        }
        const page = await f.text();
        if (generation !== readGeneration) return;
        openBook(parseBook(page), $("file"));
      } catch {
        if (generation !== readGeneration) return;
        $("notice").textContent =
          "Selecione o arquivo JSON ou o livro HTML original de Entre páginas (até 5 MB).";
        $("file").value = "";
      }
    };

})();
