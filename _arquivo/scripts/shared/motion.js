(() => {
  "use strict";
  const root = document.documentElement;
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  const key = "observatorio-reduced";
  const button = document.getElementById("motion");
  const art = document.querySelector(".scene .art");
  let manual = ObservatoryCore.read(key, 0) === 1;
  let effect;
  const running = new Set();
  const reduced = () => manual || media.matches;
  window.ObservatoryMotion = Object.freeze({ reduced, animate });

  function animate(element, frames, options) {
    if (reduced() || document.hidden || !element?.animate) return;
    const animation = element.animate(frames, options);
    running.add(animation);
    const release = () => running.delete(animation);
    animation.addEventListener("finish", release, { once: true });
    animation.addEventListener("cancel", release, { once: true });
    return animation;
  }

  function stopAnimations() {
    for (const animation of running) animation.cancel();
    running.clear();
  }

  function clearEffect() {
    effect?.remove();
    effect = undefined;
  }

  function resetArt() {
    art?.style.removeProperty("--rx");
    art?.style.removeProperty("--ry");
  }

  function sync() {
    root.classList.toggle("motion-off", reduced());
    if (button) {
      button.disabled = media.matches;
      button.textContent = reduced() ? "Efeitos reduzidos" : "Reduzir efeitos";
      button.setAttribute("aria-pressed", String(reduced()));
      button.title = media.matches ? "Preferência de movimento do sistema" : "";
    }
    if (reduced()) {
      stopAnimations();
      clearEffect();
      resetArt();
    }
    document.dispatchEvent(new Event("observatory:motion"));
  }

  button?.addEventListener("click", () => {
    if (media.matches) return;
    manual = !manual;
    ObservatoryCore.write(key, manual ? 1 : 0);
    sync();
  });
  media.addEventListener?.("change", sync);
  window.addEventListener("storage", event => {
    if (event.key !== key && event.key !== null) return;
    manual = ObservatoryCore.read(key, 0) === 1;
    sync();
  });

  document.addEventListener("observatory:achievement", () => {
    if (reduced() || document.hidden) return;
    const target = document.querySelector(".game-sheet:not([hidden]), #jogo:not([hidden])");
    if (!target) return;
    clearEffect();
    const box = target.getBoundingClientRect();
    const burst = document.createElement("span");
    burst.className = "motion-sparkle";
    burst.setAttribute("aria-hidden", "true");
    burst.style.left = box.left + box.width / 2 + "px";
    burst.style.top = Math.max(24, Math.min(innerHeight - 24, box.top + 56)) + "px";
    for (let i = 0; i < 5; i++) {
      const dot = document.createElement("i");
      const angle = i * Math.PI * 2 / 5;
      dot.style.setProperty("--dx", Math.cos(angle) * 28 + "px");
      dot.style.setProperty("--dy", Math.sin(angle) * 28 + "px");
      burst.append(dot);
    }
    document.body.append(burst);
    effect = burst;
    setTimeout(() => {
      if (effect === burst) clearEffect();
    }, 550);
  });

  if (art && matchMedia("(hover:hover) and (pointer:fine)").matches) {
    art.parentElement.addEventListener("pointermove", event => {
      if (reduced() || document.hidden || event.pointerType === "touch") return;
      const box = art.parentElement.getBoundingClientRect();
      if (!box.width || !box.height) return;
      art.style.setProperty("--rx", (0.5 - (event.clientY - box.top) / box.height) * 2 + "deg");
      art.style.setProperty("--ry", ((event.clientX - box.left) / box.width - 0.5) * 3 + "deg");
    }, { passive: true });
    art.parentElement.addEventListener("pointerleave", resetArt);
  }

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) return;
    stopAnimations();
    clearEffect();
    resetArt();
  });
  sync();
})();
