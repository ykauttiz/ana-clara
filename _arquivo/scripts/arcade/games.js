"use strict";
const games = [
  ["Entre as páginas", "Responda às três perguntas sobre o observatório."],
  ["Pares de impressão", "Vire duas cartas por vez para reunir os três pares."],
  [
    "Gravura partida",
    "Troque dois quadrantes de lugar até recompor a foto do cais.",
  ],
  [
    "Trilha do leitor",
    "Visite História, Álbum e Jardim no fim da lista de jogos. Depois volte e confira os três selos.",
  ],
  [
    "Constelação",
    "Ligue as estrelas na ordem de brilho indicada: 1, 2, 3, 4, 5.",
  ],
  [
    "Luz fugidia",
    "Encontre a luz que muda de janela depois de cada toque. Acerte cinco vezes.",
  ],
  [
    "Palavra na margem",
    "Ache ROSA em linha reta. Toque na primeira e na última letra.",
  ],
  [
    "O que é, o que é?",
    "Revele pistas até descobrir o objeto da sala de leitura.",
  ],
  [
    "Labirinto do cais",
    "Leve o barco ◇ até o farol ✴. Os quadrados escuros são rochas.",
  ],
  [
    "Entrega no bosque",
    "Recolha a carta ✉ antes de entrar na casa ⌂. Use as setas.",
  ],
  [
    "Jardim de tinta",
    "Escolha os cuidados na ordem certa para a semente florescer.",
  ],
  [
    "Pulso do farol",
    "Marque quatro batidas com intervalos próximos de um segundo. O primeiro toque inicia.",
  ],
  [
    "Páginas soltas",
    "Ordene a expedição: encontrar o mapa, fazer a travessia e chegar ao cais.",
  ],
  [
    "Trinca de tipos",
    "Troque duas casas vizinhas para alinhar três símbolos iguais.",
  ],
  [
    "Sessão da meia-noite",
    "Escolha um caminho para a protagonista de um pequeno filme de ficção.",
  ],
];
const shuffled = (values) => {
  const copy = [...values];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};
function playGame(id, area, progress, complete) {
  if (!Number.isInteger(id) || id < 0 || id >= games.length) throw new RangeError("Jogo inválido");
  let stage = 0,
    selected = -1,
    matched = [],
    won = false,
    pos = 0,
    key = false,
    last = 0;
  const deck = shuffled(["✿", "✿", "☾", "☾", "✦", "✦"]),
    tiles = [2, 0, 3, 1],
    match = ["✿", "☾", "✿", "☾", "✿", "◇", "◇", "◇", "☾"];
  const garden = ["Preparar a terra", "Plantar", "Regar", "Aguardar o broto"],
    chap = ["O mapa", "A travessia", "A chegada"];
  let target = Math.floor(Math.random() * 9),
    revealed = [],
    story = "";
  function draw(msg = "") {
    const focusIndex = Array.from(area.querySelectorAll("button")).indexOf(document.activeElement);
    area.replaceChildren();
    globalThis.GameScene?.(id,area,{stage,matched,tiles,visits:progress.visits,pos,key,story,selected,won});
    if (won) {
      const title = document.createElement("h2");
      title.textContent = "Página concluída";
      area.append(title);
    }
    const desc = document.createElement("p");
    desc.textContent = won
      ? story || "Mais uma marca no seu livro."
      : games[id][1];
    area.append(desc);
    const feedback = document.createElement("p");
    feedback.className = "feedback";
    feedback.setAttribute("role", "status");
    feedback.textContent = msg;
    const pad = document.createElement("div");
    pad.className = "row";
    if (id === 11 && !won) area.append(pad, feedback);
    else area.append(feedback, pad);
    function button(label, click, parent = pad) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.onclick = click;
      parent.append(b);
      return b;
    }
    button("Recomeçar", () => playGame(id, area, progress, complete), area);
    if (won) {
      const next = document.createElement("a");
      next.className = "text-link";
      next.textContent = "Próximo jogo →";
      next.href = "#g" + (id + 1);
      area.append(next);
      area.querySelector("button")?.focus({preventScroll:true});
      return;
    }
    function finish(text) {
      if (won) return;
      won = true;
      area.onkeydown = null;
      complete(id);
      draw(text || "Conquista registrada.");
    }
    function step(ok) {
      if (!ok) return draw("Tente outra vez.");
      stage++;
      draw("Isso!");
    }
    function grid(items, cols, act) {
      pad.className = "board";
      pad.style.setProperty("--cols", cols);
      items.forEach((v, i) => {
        const b = button(v, () => act(i));
        if (i === selected) b.classList.add("picked");
        if ([2,6,13].includes(id)) b.setAttribute("aria-pressed",String(i===selected));
      });
    }
    function options(list, act) {
      list.forEach((v, i) => button(v, () => act(i)));
    }
    function pair(i, action) {
      if (selected === -1) {
        selected = i;
        return draw("Escolha a segunda casa.");
      }
      const first = selected;
      selected = -1;
      if (first === i) return draw("Seleção cancelada.");
      action(first, i);
    }
    if (id === 0) {
      const questions = [
        ["O que ilumina a enseada?", "Um livro", "O farol", "Um barco"],
        ["O que guia uma travessia?", "Um mapa", "Um envelope", "Uma cadeira"],
        ["Onde atraca o barco?", "No bosque", "No jardim", "No cais"],
      ];
      const [q, ...opts] = questions[stage];
      desc.textContent = q;
      options(opts, (i) =>
        i !== [1, 0, 2][stage]
          ? step(false)
          : stage === 2
            ? finish()
            : step(true),
      );
    }
    if (id === 1) {
      grid(
        deck.map((v, i) =>
          matched.includes(i) || revealed.includes(i) ? v : "?",
        ),
        3,
        (i) => {
          if (matched.includes(i)) return;
          if (revealed.length === 2) revealed = [];
          if (revealed.includes(i)) return;
          revealed.push(i);
          if (revealed.length === 2 && deck[revealed[0]] === deck[i]) {
            matched.push(...revealed);
            revealed = [];
          }
          if (matched.length === 6) return finish();
          draw(
            revealed.length === 2 ? "Par diferente. Escolha outra carta." : "",
          );
        },
      );
      [...pad.children].forEach((b, i) => {
        b.setAttribute("aria-label", "Carta " + (i + 1) + ": " + b.textContent);
        b.setAttribute("aria-pressed", String(matched.includes(i) || revealed.includes(i)));
        if (matched.includes(i)) { b.disabled = true; b.setAttribute("aria-label", "Par encontrado: " + b.textContent); }
      });
    }
    if (id === 2) {
      grid(
        tiles.map((v) => String(v + 1)),
        2,
        (i) =>
          pair(i, (a, b) => {
            [tiles[a], tiles[b]] = [tiles[b], tiles[a]];
            tiles.every((v, j) => v === j) ? finish() : draw();
          }),
      );
      [...pad.children].forEach((b, i) => {
        b.setAttribute("aria-label", "Quadrante " + (i+1) + ", peça " + (tiles[i]+1));
        b.style.cssText +=
          ";aspect-ratio:1.78;background-image:url(" +
          artImages[0] +
          ");background-size:200% 200%;background-position:" +
          (tiles[i] % 2) * 100 +
          "% " +
          Math.floor(tiles[i] / 2) * 100 +
          "%;color:#fff;text-shadow:0 1px 4px black";
      });
    }
    if (id === 3) {
      const missing = ["historia", "album", "jardim"].filter(
        (v) => !progress.visits.includes(v),
      );
      for (const slug of missing) {
        const stop = document.createElement("a");
        stop.href = "#" + slug;
        stop.className = "text-link";
        stop.textContent = {historia:"História", album:"Álbum", jardim:"Jardim"}[slug];
        pad.append(stop);
      }
      button("Conferir selos", () =>
        missing.length
          ? draw("Ainda falta visitar: " + missing.join(", "))
          : finish(),
      );
    }
    if (id === 4) {
      grid(
        [3, 1, 5, 2, 4].map((n) => (n <= stage ? "★" : "☆ " + n)),
        3,
        (i) =>
          [3, 1, 5, 2, 4][i] !== stage + 1
            ? step(false)
            : stage === 4
              ? finish()
              : step(true),
      );
    }
    if (id === 5) {
      grid(
        Array.from({ length: 9 }, (_, i) => (i === target ? "✴" : "·")),
        3,
        (i) => {
          if (i !== target) return draw("Siga a luz.");
          if (++stage === 5) return finish();
          target = ObservatoryCore.nextIndex(target,9);
          draw(stage + " de 5");
        },
      );
    }
    if (id === 6) {
      grid(Array.from("LIVRROSACENATELAS"), 4, (i) =>
        pair(i, (a, b) =>
          (a === 4 && b === 7) || (a === 7 && b === 4)
            ? finish()
            : draw("Procure a palavra ROSA na mesma linha."),
        ),
      );
    }
    if (id === 7) {
      const hints = [
        "Guardo um lugar sem ocupar uma cadeira.",
        "Moro entre duas folhas.",
        "Ajudo a retomar uma leitura.",
      ];
      desc.textContent = hints[stage];
      if (stage < 2)
        button("Mais uma pista", () => {
          stage++;
          draw();
        });
      options(["Ingresso", "Marcador de página", "Envelope"], (i) =>
        i === 1 ? finish() : step(false),
      );
    }
    if (id === 8 || id === 9) {
      const blocks = id === 8 ? [1, 5, 9, 11] : [2, 6, 10],
        goal = 15;
      const map = document.createElement("div");
      map.setAttribute("role", "img");
      map.setAttribute("aria-label", "Posição: linha " + (Math.floor(pos/4)+1) + ", coluna " + (pos%4+1) + (id===9 ? (key ? ". Carta recolhida." : ". Carta na linha 3, coluna 1.") : "") + ". Destino: linha 4, coluna 4.");
      map.className = "board map-tiles " + (id === 9 ? "forest" : "harbor");
      map.style.setProperty("--cols", 4);
      area.insertBefore(map, pad);
      for (let i = 0; i < 16; i++) {
        const cell = document.createElement("span");
        cell.className = blocks.includes(i)
          ? "obstacle"
          : pos === i
            ? "traveler"
            : "ground";
        cell.textContent =
          pos === i
            ? "◇"
            : blocks.includes(i)
              ? "▰"
              : i === goal
                ? id === 8
                  ? "✴"
                  : "⌂"
                : id === 9 && i === 8 && !key
                  ? "✉"
                  : "·";
        map.append(cell);
      }
      function move(delta) {
        const next = ObservatoryCore.gridMove(pos,delta,4,4,blocks);
        if (next === pos)
          return draw("Caminho fechado.");
        pos = next;
        if (id === 9 && pos === 8) key = true;
        if (pos === goal && (id === 8 || key)) return finish();
        draw(
          key
            ? "Carta recolhida."
            : pos === goal
              ? "Pegue a carta primeiro."
              : "",
        );
      }
      ["↑", "←", "↓", "→"].forEach((v, i) =>
        button(v, () => move([-4, -1, 4, 1][i])).setAttribute("aria-label", ["Subir", "Esquerda", "Descer", "Direita"][i]),
      );
      area.onkeydown = (e) => {
        const delta = {
          ArrowUp: -4,
          ArrowDown: 4,
          ArrowLeft: -1,
          ArrowRight: 1,
        }[e.key];
        if (delta && !won) {
          e.preventDefault();
          move(delta);
          if (!won) area.focus();
        }
      };
      area.tabIndex = -1;
    }
    if (id === 10) {
      feedback.textContent =
        msg +
        " " +
        ["Terra seca", "Terra pronta", "Semente plantada", "Primeiras folhas"][
          stage
        ];
      options([garden[2], garden[0], garden[3], garden[1]], (i) =>
        [2, 0, 3, 1][i] !== stage
          ? step(false)
          : stage === 3
            ? finish()
            : step(true),
      );
    }
    if (id === 11) {
      button("Marcar batida", () => {
        const now = performance.now();
        if (last && Math.abs(now - last - 1000) > 350) stage = 0;
        last = now;
        if (++stage === 4) return finish();
        draw(stage + " de 4");
        area.querySelector(".row button")?.focus();
      });
    }
    if (id === 12) {
      options([chap[2], chap[0], chap[1]], (i) =>
        [2, 0, 1][i] !== stage
          ? step(false)
          : stage === 2
            ? finish()
            : step(true),
      );
    }
    if (id === 13) {
      grid(match, 3, (i) =>
        pair(i, (a, b) => {
          if (
            !ObservatoryCore.adjacent(a,b,3)
          )
            return draw("Escolha casas vizinhas.");
          [match[a], match[b]] = [match[b], match[a]];
          if (
            [
              [0, 1, 2],
              [3, 4, 5],
              [6, 7, 8],
              [0, 3, 6],
              [1, 4, 7],
              [2, 5, 8],
            ].some(
              ([x, y, z]) => match[x] === match[y] && match[y] === match[z],
            )
          )
            return finish();
          [match[a], match[b]] = [match[b], match[a]];
          draw("Essa troca não forma uma trinca.");
        }),
      );
    }
    if (id === 14) {
      desc.textContent =
        stage === 0
          ? "A projecionista encontra um rolo sem título. Onde começa o filme?"
          : story;
      options(
        stage === 0
          ? ["No cais", "No bosque"]
          : ["Seguir a luz", "Esperar o amanhecer"],
        (i) => {
          if (!stage) {
            story = i
              ? "No bosque, uma janela acende entre os galhos."
              : "No cais, uma lanterna pisca no convés.";
            stage++;
            return draw();
          }
          story +=
            " " +
            (i
              ? "Ao amanhecer, a cena ganha as cores de uma gravura."
              : "Na luz se revela uma pequena sala de cinema.");
          finish("Fim da sessão.");
        },
      );
    }
    if (focusIndex >= 0) {
      const nextButtons = area.querySelectorAll("button");
      const preferred = nextButtons[Math.min(focusIndex,nextButtons.length-1)];
      (preferred && !preferred.disabled ? preferred : Array.from(nextButtons).find(button => !button.disabled))?.focus({preventScroll:true});
    }
  }
  area.onkeydown = null;
  draw();
}
