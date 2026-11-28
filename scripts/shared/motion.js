/* Shared, optional motion. Functional content never depends on animation. */
(() => {
  "use strict";
  const root = document.documentElement;
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  const key = "observatorio-reduced";
  const button = document.getElementById("motion");
  let manual = ObservatoryCore.read(key, 0) === 1;
  const reduced = () => manual || media.matches;
  let scrollFrame = 0;
  let effects = [];
  const running = new Set();
  function animate(element, frames, options) {
    if (reduced() || document.hidden || !element?.animate) return;
    const animation = element.animate(frames, options);
    running.add(animation);
    const release = () => running.delete(animation);
    animation.addEventListener('finish', release, {once:true});
    animation.addEventListener('cancel', release, {once:true});
    return animation;
  }
  function stopAnimations() {
    for (const animation of running) animation.cancel();
    running.clear();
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
      effects.forEach(node => node.remove());
      effects = [];
      document.querySelectorAll(".art").forEach(el => {
        el.style.removeProperty("--rx"); el.style.removeProperty("--ry");
      });
    }
    document.dispatchEvent(new Event("observatory:motion"));
  }
  window.ObservatoryMotion = Object.freeze({reduced, animate});
  button?.addEventListener("click", () => {
    if (media.matches) return;
    manual = !manual;
    ObservatoryCore.write(key, manual ? 1 : 0);
    sync();
  });
  media.addEventListener?.("change", sync);
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) {
      manual = ObservatoryCore.read(key, 0) === 1; sync();
    }
  });
  function progress() {
    scrollFrame = 0;
    const bar = document.querySelector(".page-progress span");
    const range = root.scrollHeight - root.clientHeight;
    if (bar) bar.style.transform = "scaleX(" + (range > 0 ? Math.max(0,Math.min(1,root.scrollTop/range)) : 0) + ")";
  }
  function requestProgress() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(progress);
  }
  window.addEventListener("scroll", requestProgress, {passive:true});
  window.addEventListener("resize", requestProgress);
  if ("ResizeObserver" in window) new ResizeObserver(requestProgress).observe(document.body);
  function sparkle(x,y,celebration=false) {
    if (reduced() || document.hidden || !Number.isFinite(x) || !Number.isFinite(y)) return;
    const node = document.createElement("span");
    node.className = "motion-sparkle" + (celebration ? " celebration" : "");
    node.setAttribute("aria-hidden","true");
    node.style.left = x+"px"; node.style.top = y+"px";
    const count = celebration ? 10 : 4;
    for (let i=0;i<count;i++) {
      const dot=document.createElement("i");
      const angle=i*Math.PI*2/count;
      const distance=celebration?48+(i%3)*15:22;
      dot.style.setProperty("--dx",Math.cos(angle)*distance+"px");
      dot.style.setProperty("--dy",Math.sin(angle)*distance+"px");
      dot.style.setProperty("--turn",(i*71)+"deg");
      node.append(dot);
    }
    effects = effects.filter(el=>el.isConnected);
    while(effects.length>=6) effects.shift().remove();
    effects.push(node); document.body.append(node);
    setTimeout(()=>{node.remove();effects=effects.filter(el=>el!==node)},850);
  }
  document.addEventListener("click", event => {
    if (!event.detail || !event.target.closest?.("button:not(:disabled), .chapter, .tile")) return;
    if (!event.target.closest?.(".game-sheet button, #field button, .sky .star")) return;
    sparkle(event.clientX,event.clientY);
  });
  document.addEventListener("observatory:achievement", () => {
    const target = document.querySelector(".game-sheet:not([hidden]), #jogo:not([hidden]), #sky");
    if (!target) return;
    const box=target.getBoundingClientRect();
    sparkle(box.left+box.width/2,Math.max(40,Math.min(innerHeight-40,box.top+70)),true);
  });
  // Reveal only visible, newly inserted cards. No initial opacity hiding.
  const seen = new WeakSet();
  const observer = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
    for(const entry of entries) if(entry.isIntersecting){
      observer.unobserve(entry.target);
      if (!reduced() && !document.hidden) animate(entry.target,[{opacity:.45,translate:"0 12px"},{opacity:1,translate:"0 0"}],{duration:500,delay:Math.min(160,Number(entry.target.dataset.motionOrder||0)*35),easing:"cubic-bezier(.22,1,.36,1)"});
    }
  },{threshold:.08}) : null;
  function scan(){
    if(!observer)return;
    document.querySelectorAll(".chapter,.tile,.story-sheet").forEach((el,i)=>{
      if(seen.has(el))return;
      seen.add(el);el.dataset.motionOrder=String(i%5);observer.observe(el);
    });
  }
  const main=document.querySelector("main");
  if(main && observer) new MutationObserver(records=>{
    if(records.some(record=>Array.from(record.addedNodes).some(node=>node.nodeType===1&&(node.matches?.(".chapter,.tile,.story-sheet")||node.querySelector?.(".chapter,.tile,.story-sheet")))))scan();
  }).observe(main,{childList:true,subtree:true});
  const scene=document.querySelector(".scene"), art=scene?.querySelector(".art");
  if(scene && art && matchMedia("(hover:hover) and (pointer:fine)").matches) {
    scene.addEventListener("pointermove",event=>{
      if(reduced())return;
      const r=scene.getBoundingClientRect();
      if(!r.width||!r.height)return;
      art.style.setProperty("--rx",((.5-(event.clientY-r.top)/r.height)*5)+"deg");
      art.style.setProperty("--ry",(((event.clientX-r.left)/r.width-.5)*7)+"deg");
    });
    scene.addEventListener("pointerleave",()=>{art.style.removeProperty("--rx");art.style.removeProperty("--ry")});
  }
  document.addEventListener("visibilitychange",()=>{
    root.classList.toggle("tab-hidden",document.hidden);
    if (document.hidden) { stopAnimations(); effects.forEach(el=>el.remove()); effects=[]; }
  });
  sync();scan();requestProgress();
})();
