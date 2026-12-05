"use strict";
(() => {
  const { animate, reduced } = window.ObservatoryMotion;
  const find = selector => document.querySelector(selector);
  const ease = "cubic-bezier(.22,.75,.23,1)";
  const letter = find("#envelope");
  const stack = find(".stack");
  let deal;
  function turnCard() {
    deal?.cancel();
    deal = animate(stack, [
      { transform: "perspective(900px) rotateY(-38deg) rotateZ(-4deg) translateY(-8px)", opacity: .45 },
      { transform: "perspective(900px) rotateY(3deg) rotateZ(1deg)", offset: .72 },
      { transform: "none", opacity: 1 }
    ], {duration: 490, easing: ease});
  }
  find("#draw").addEventListener("click", turnCard);
  find("#decks").addEventListener("click", e => {
    if (e.target.closest("button")) turnCard();
  });

  find("#letter").addEventListener("click", () => {
    letter.scrollTop = 0;
    animate(letter, [
      { clipPath: "inset(45% 14% 45% 14% round 10px)", opacity: .25 },
      { clipPath: "inset(0% 0% 0% 0% round 10px)", opacity: 1 }
    ], {duration: 580, easing: ease});
    letter.querySelectorAll("p, h2").forEach((part, i) => {
      animate(part, [{opacity: 0, transform: "translateY(15px)"}, {opacity: 1, transform: "none"}],
        {duration: 380, delay: 130 + i * 58, fill: "backwards", easing: ease});
    });
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (!reduced()) animate(entry.target, [
          {opacity: .3, transform: "translateY(18px)"},
          {opacity: 1, transform: "none"}
        ], {duration: 600, easing: ease});
      }
    }, {threshold: .12});
    document.querySelectorAll("#duo, .night-strip, .chapter").forEach(el => observer.observe(el));
  }

  const folio = find(".folio");
  const pictures = [
    ["livro", "O livro", "Livro rosa com uma carta lacrada entre flores"],
    ["rosa", "A rosa", "Rosa seca apoiada nas páginas abertas"],
    ["envelope", "O bilhete", "Envelope aberto com selo de cera e bilhete"]
  ];
  let index = 0;
  let revision = 0;
  folio.onclick = async () => {
    const request = ++revision;
    index = (index + 1) % pictures.length;
    const [name, title, alt] = pictures[index];
    const next = new Image(480, 600);
    next.className = "art";
    next.alt = alt;
    next.src = "assets/paper/" + name + ".webp";
    try { await next.decode(); } catch { return; }
    if (revision !== request) return;
    const art = folio.querySelector(".art");
    art.src = next.src;
    art.alt = alt;
    find("#caption").textContent = "0" + (index + 1) + " / 03 · " + title;
    animate(art, [
      {opacity: .3, transform: "perspective(950px) rotateY(-35deg)"},
      {opacity: 1, transform: "perspective(950px) rotateY(0deg)"}
    ], {duration: 520, easing: ease});
  };

  const film = find("#film");
  const watch = find("#watch");
  watch.onclick = async () => {
    if (!film.paused) return film.pause();
    try {
      await film.play();
      film.scrollIntoView({block: "center", behavior: reduced() ? "instant" : "smooth"});
    } catch {
      watch.textContent = "Tentar novamente";
    }
  };
  film.onplay = () => { watch.textContent = "Pausar"; };
  film.onpause = () => { watch.textContent = film.ended ? "Ver de novo" : "Continuar"; };
  film.onended = () => { watch.textContent = "Ver de novo"; };
  new MutationObserver(() => {
    if (find("#library").hidden) film.pause();
  }).observe(find("#library"), {attributes: true, attributeFilter: ["hidden"]});
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) film.pause();
  });
  letter.addEventListener("beforetoggle", () => film.pause());
})();
