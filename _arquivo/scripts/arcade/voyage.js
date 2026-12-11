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
  let manual = true;
  let disposed = false;
  const track = [0, 2, 1, 2, 0, 1];
  let turn = 0;
  host.innerHTML =
    '<p>Guie o barco até a faixa da lanterna. Recolha seis luzes para acender o farol. Toque em uma faixa da água ou use as setas. Avance a onda quando estiver alinhado.</p><div class="sailing" role="group" tabindex="0" aria-label="Travessia em três faixas"><div class="horizon"><span class="beam"></span><div class="beacons" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div></div><div class="channel"><canvas width="940" height="320" aria-hidden="true"></canvas><div class="lantern" aria-hidden="true">✦</div><div class="sailboat"><svg viewBox="0 0 126 108" aria-hidden="true"><defs><linearGradient id="linen"><stop stop-color="#fffbee"/><stop offset=".58" stop-color="#f2ddb2"/><stop offset="1" stop-color="#b99977"/></linearGradient></defs><path d="M56 5v84M15 78L56 8l56 70" stroke="#45312c" stroke-width="2" fill="none"/><path fill="url(#linen)" d="M53 11Q21 40 12 74L53 78ZM60 16Q89 43 109 77L60 73Q71 41 60 16"/><path fill="#ad493f" d="M56 4L32 9l24 6z"/><path fill="#faf0d5" d="M35 81l10-9h23l9 9z"/><path fill="#433231" d="M7 80Q63 87 120 77L98 96H26Z"/><path fill="#bf7251" d="M9 83Q64 91 116 80L111 85Q66 97 15 88Z"/><path d="M15 99Q40 95 62 99T115 98" stroke="#fff4de" stroke-width="3" fill="none"/></svg></div></div></div><p class="voyage-status" role="status"></p><div class="row"><button data-dir="-1">↑ Subir</button><button data-dir="1">↓ Descer</button><button class="mode"></button><button class="advance">Avançar onda</button></div><button class="reset-voyage">Recomeçar</button>';
  const boat = host.querySelector(".sailboat"),
    light = host.querySelector(".lantern"),
    screen = host.querySelector(".sailing"),
    status = host.querySelector(".voyage-status"),
    mode = host.querySelector(".mode"),
    advance = host.querySelector(".advance");
  const sea=window.Sea?.(screen);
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
    sea?.update(stars,hit);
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
  screen.onclick = e => {
    const water=screen.querySelector(".channel");
    const rect=water.getBoundingClientRect();
    if(e.clientY>=rect.top && e.clientY<=rect.bottom)steer(Math.floor((e.clientY-rect.top)/rect.height*3)-lane);
  };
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
    sea?.stop();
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
    light.hidden = false;
    sea?.update(0,false);
    host.classList.remove("arrived");
    host.querySelectorAll("[data-dir], .advance").forEach(button => { button.disabled = false; });
    describe();
    modeChanged();
    screen.focus({ preventScroll: true });
  };
  modeChanged();
  describe();
  screen.focus({ preventScroll: true });
  return dispose;
}
