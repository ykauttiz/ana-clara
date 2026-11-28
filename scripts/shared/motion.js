"use strict";
(() => {
  const root = document.documentElement;
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = matchMedia("(hover: hover) and (pointer: fine)");
  const arcade = document.body.classList.contains("arcade-page");
  const reveal = ".library > h2, .atlas-notes > *, .arc-progress, .tile";
  const cards = ".chapter, .tile";
  let target, coordinates, frame = 0;
  const reduced = () => media.matches || root.classList.contains("motion-off") ||
    root.classList.contains("still") || root.classList.contains("paused");
  const enabled = () => !document.hidden && !reduced();

  function resetTilt() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    if (target) {
      target.classList.remove("motion-tilt");
      for (const name of ["--tilt-x", "--tilt-y", "--glare-x", "--glare-y"]) target.style.removeProperty(name);
      target = null;
    }
  }

  function sync() {
    root.classList.toggle("motion-off", media.matches ||
      (arcade && ObservatoryCore.read("observatorio-reduced", 0) === 1));
    if (!enabled()) {
      resetTilt();
      document.querySelectorAll(".motion-sparks").forEach(burst => burst.remove());
    }
  }

  const observer = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
    for (const {target: element, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      if (enabled()) element.classList.add("motion-reveal");
      element.dataset.motionSeen = "true";
      observer.unobserve(element);
    }
  }, {threshold: .1}) : null;

  function observe() {
    if (!observer) return;
    observer.disconnect();
    document.querySelectorAll(reveal).forEach(element => {
      if (!element.dataset.motionSeen) observer.observe(element);
    });
  }

  document.addEventListener("pointermove", event => {
    if (!enabled() || !pointer.matches || event.pointerType === "touch") return;
    const card = event.target.closest(cards);
    if (target !== card) resetTilt();
    if (!card) return;
    target = card;
    coordinates = [event.clientX, event.clientY];
    if (!frame) frame = requestAnimationFrame(() => {
      frame = 0;
      if (!enabled() || !target?.isConnected) return resetTilt();
      const {left, top, width, height} = target.getBoundingClientRect();
      if (!width || !height) return;
      const x = Math.max(-.5, Math.min(.5, (coordinates[0] - left) / width - .5));
      const y = Math.max(-.5, Math.min(.5, (coordinates[1] - top) / height - .5));
      target.style.setProperty("--tilt-x", (-y * 6) + "deg");
      target.style.setProperty("--tilt-y", (x * 8) + "deg");
      target.style.setProperty("--glare-x", (x * 55) + "%");
      target.style.setProperty("--glare-y", (y * 55) + "%");
      target.classList.add("motion-tilt");
    });
  }, {passive: true});
  document.addEventListener("pointerout", event => {
    if (target?.contains(event.target) && !target.contains(event.relatedTarget)) resetTilt();
  });
  document.addEventListener("animationend", event => {
    if (event.animationName === "folio-enter") event.target.classList.remove("motion-reveal");
    if (event.animationName === "filter-in") event.target.classList.remove("motion-filter");
  });
  document.addEventListener("visibilitychange", sync);
  media.addEventListener?.("change", sync);
  pointer.addEventListener?.("change", resetTilt);
  window.addEventListener("storage", event => {
    if (event.key === "observatorio-reduced" || event.key === null) sync();
  });

  function celebrate(host, origin) {
    if (!enabled() || !host?.isConnected) return;
    host.querySelector(".motion-sparks")?.remove();
    const burst = document.createElement("span");
    burst.className = "motion-sparks";
    burst.setAttribute("aria-hidden", "true");
    if (origin) {
      burst.style.left = origin.style.getPropertyValue("--x");
      burst.style.top = origin.style.getPropertyValue("--y");
    }
    for (let i = 0; i < 10; i++) {
      const spark = document.createElement("span");
      const angle = i * 2 * Math.PI / 10, distance = 24 + i % 3 * 14;
      spark.textContent = i % 2 ? "✧" : "✦";
      spark.style.setProperty("--spark-x", Math.round(Math.cos(angle) * distance) + "px");
      spark.style.setProperty("--spark-y", Math.round(Math.sin(angle) * distance) + "px");
      burst.append(spark);
    }
    host.append(burst);
    setTimeout(() => burst.remove(), 800);
  }

  window.ObservatoryMotion = { observe, celebrate, reduced, sync };
  sync();
  root.classList.add("motion-enhanced");
  observe();
})();
