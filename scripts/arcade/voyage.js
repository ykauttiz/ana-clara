"use strict";
function startVoyage(host, onWin) {
  let lane = 1,
    stars = 0,
    target = 0,
    progress = 0,
    frame = 0,
    previous = 0,
    ended = false;
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  let manual = true; // Start in the predictable, untimed mode.
  let disposed = false;
  const track = [0, 2, 1, 2, 0, 1];
  let turn = 0;
  host.innerHTML =
    '<p>Guie o barco até a faixa da lanterna. Recolha seis luzes para acender o farol. Use os botões ou as setas para cima e para baixo.</p><div class="sailing" tabindex="0" aria-label="Travessia em três faixas"><div class="horizon"></div><div class="waterlines"></div><div class="lantern">✧</div><div class="sailboat"><svg viewBox="0 0 70 60" aria-hidden="true"><path fill="#ffdcac" d="M34 3v38H5z"/><path fill="#df9a8c" d="M37 10v31h24z"/><path fill="#f7dbc4" d="M4 44h62l-11 12H15z"/></svg></div></div><p class="voyage-status" role="status"></p><div class="row"><button data-dir="-1">↑ Subir</button><button data-dir="1">↓ Descer</button><button class="mode"></button><button class="advance">Avançar onda</button></div><button class="reset-voyage">Recomeçar</button>';
  const boat = host.querySelector(".sailboat"),
    light = host.querySelector(".lantern"),
    screen = host.querySelector(".sailing"),
    status = host.querySelector(".voyage-status"),
    mode = host.querySelector(".mode"),
    advance = host.querySelector(".advance");
  function paint() {
    boat.style.top = lane * 31 + 3 + "%";
    light.style.top = target * 31 + 6 + "%";
    light.style.left = 91 - 78 * progress + "%";
    screen.classList.toggle("still", manual);
  }
  function describe(extra = "") {
    status.textContent = ended
      ? "Farol aceso. As seis luzes chegaram ao cais!"
      : (extra ? extra + " " : "") +
        stars +
        "/6 luzes · Barco na faixa " +
        (lane + 1) +
        " · Lanterna na faixa " +
        (target + 1);
  }
  function arrive() {
    const hit = lane === target;
    if (hit) stars++;
    if (stars === 6) {
      ended = true;
      light.hidden = true;
      host.classList.add("arrived");
      host.querySelectorAll("[data-dir], .advance, .mode").forEach(button => { button.disabled = true; });
      onWin();
      host.querySelector(".reset-voyage").focus();
    }
    turn++;
    target = track[turn % track.length];
    progress = 0;
    describe(hit ? "Luz recolhida." : "Outra lanterna vem aí.");
    paint();
  }
  function tick(time) {
    if (disposed || !host.isConnected || ended || manual || document.hidden) { frame = 0; return; }
    const delta = previous ? Math.min(time - previous, 85) : 0;
    previous = time;
    if (!document.hidden) {
      progress += delta / 3300;
      if (progress >= 1) arrive();
      else paint();
    }
    if (!ended) frame = requestAnimationFrame(tick);
  }
  function modeChanged() {
    cancelAnimationFrame(frame);
    previous = 0;
    mode.textContent = manual ? "Jogar em movimento" : "Jogar por turnos";
    advance.hidden = !manual;
    mode.disabled = ended || media.matches || !!window.ObservatoryMotion?.reduced();
    if (!disposed && !manual && !ended && !document.hidden) frame = requestAnimationFrame(tick);
    paint();
  }
  function steer(d) {
    if (ended) return;
    lane = Math.max(0, Math.min(2, lane + d));
    paint();
    describe();
  }
  host
    .querySelectorAll("[data-dir]")
    .forEach((b) => (b.onclick = () => steer(Number(b.dataset.dir))));
  screen.onkeydown = (e) => {
    if (["ArrowUp", "ArrowDown"].includes(e.key)) {
      e.preventDefault();
      steer(e.key === "ArrowUp" ? -1 : 1);
    }
  };
  mode.onclick = () => {
    if (!ended && !media.matches && !window.ObservatoryMotion?.reduced()) {
      manual = !manual;
      modeChanged();
    }
  };
  advance.onclick = () => {
    if (manual && !ended) arrive();
  };
  function dispose() {
    disposed = true;
    cancelAnimationFrame(frame);
    document.removeEventListener("visibilitychange", modeChanged);
    document.removeEventListener("observatory:motion", motionChanged);
    media.removeEventListener?.("change", motionChanged);
  }
  function motionChanged() {
    if (media.matches || window.ObservatoryMotion?.reduced()) manual = true;
    modeChanged();
  }
  document.addEventListener("visibilitychange", modeChanged);
  document.addEventListener("observatory:motion", motionChanged);
  media.addEventListener?.("change", motionChanged);
  host.querySelector(".reset-voyage").onclick = () => {
    cancelAnimationFrame(frame);
    lane = 1; stars = 0; target = 0; progress = 0; turn = 0; previous = 0; ended = false;
    manual = true;
    light.hidden = false;
    host.classList.remove("arrived");
    host.querySelectorAll("[data-dir], .advance").forEach(button => { button.disabled = false; });
    describe(); modeChanged(); screen.focus({preventScroll:true});
  };
  modeChanged();
  describe();
  screen.focus({ preventScroll: true });
  return dispose;
}
