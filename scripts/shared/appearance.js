/* One appearance preference across all public pages. */
(function () {
  "use strict";
  const key = "entre-paginas-appearance-v1";
  const core = window.ObservatoryCore;
  const control = document.getElementById("theme");
  const legacy = core.read("entre-paginas-arcade-v2", {}) || {};
  let evening = core.read(key, legacy.evening === true ? "night" : "paper") === "night";
  function render() {
    document.body.classList.toggle("evening", evening);
    document.documentElement.style.colorScheme = evening ? "dark" : "light";
    control.textContent = evening ? "Tema claro" : "Tema noturno";
    control.setAttribute("aria-pressed", String(evening));
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = evening ? "#261d25" : "#fff8f5";
  }
  control.addEventListener("click", () => {
    evening = !evening;
    core.write(key, evening ? "night" : "paper");
    render();
  });
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) { evening = core.read(key, "paper") === "night"; render(); }
  });
  render();
  core.write(key, evening ? "night" : "paper");
})();
