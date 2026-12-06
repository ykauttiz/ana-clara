"use strict";
(() => {
  const $ = id => document.getElementById(id);
  const leaf = $("turning"), jump = $("jump"), book = $("book");
  const photos = ["volume5/book2", "paper/rosa", "paper/envelope", "paper/cais",
    "paper/jardim", "paper/observatorio", "paper/livro", "volume5/scene1"];
  const captions = ["", "uma flor pra marcar a página", "pra abrir quando der saudade",
    "sem pressa de chegar", "guardei essa pra vc", "olha pra cima", "mais uma página?", "a gente ainda tem tempo"];
  let animation, count = 0, origin;
  let clock;
  function counter(since) {
    clearInterval(clock);
    $("together").hidden = true;
    if (typeof since !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}-03:00$/.test(since)) return;
    const start = Date.parse(since);
    if (!Number.isFinite(start) || start > Date.now()) return;
    const date = new Intl.DateTimeFormat("pt-BR", {
      dateStyle:"long", timeStyle:"short", timeZone:"America/Sao_Paulo"
    }).format(start);
    $("since").textContent = "Juntos desde " + date;
    function refresh() {
      const total = Math.floor((Date.now() - start) / 1000);
      const days = Math.floor(total / 86400);
      const time = [Math.floor(total/3600)%24,Math.floor(total/60)%60,total%60];
      $("elapsed").textContent = days + (days === 1 ? " dia · " : " dias · ") +
        time.map(n=>String(n).padStart(2,"0")).join(":");
    }
    refresh();
    $("together").hidden = false;
    clock = setInterval(refresh,1000);
  }
  function stop() {
    animation?.cancel();
    animation = null;
    leaf.hidden = true;
    leaf.firstElementChild.textContent = "";
    leaf.lastElementChild.textContent = "";
  }
  function flip(type, oldText = "") {
    stop();
    if (ObservatoryMotion.reduced() || document.hidden) return;
    const reverse = type === "back";
    leaf.hidden = false;
    leaf.className = type==="open"?"opening":type;
    leaf.firstElementChild.textContent = reverse || type === "open" ? "" : oldText;
    leaf.lastElementChild.textContent = reverse ? oldText : "";
    const frames = [
      {transform:"rotateY(0deg)"},
      {transform:"rotateY(-78deg)",offset:.46},
      {transform:"rotateY(-145deg)",offset:.78},
      {transform:"rotateY(-180deg)"}
    ];
    animation = ObservatoryMotion.animate(leaf,frames,{
      duration:type==="open"?1400:760, direction:reverse?"reverse":"normal",
      easing:"cubic-bezier(.32,.02,.18,1)"
    });
    if (!animation) return stop();
    const current = animation;
    current.onfinish = current.oncancel = () => { if (current===animation) stop(); };
  }
  function show(i) {
    jump.value = String(i);
    let active;
    for (const button of $("chapters").children) {
      button.removeAttribute("aria-current");
      if (Number(button.value) <= i) active = button;
    }
    active?.setAttribute("aria-current","true");
    $("memory-art").src = i===count-1 && i>0 ? "assets/volume5/book3.webp" : "assets/"+photos[i%photos.length]+".webp";
    $("margin-note").textContent = i===count-1 && i>0 ? "até a próxima carta" : captions[i%captions.length];
  }
  window.Binding = {
    open(pages, since) {
      counter(since);
      count = pages.length;
      pages.forEach((text,i)=>{
        const first = text.split("\n")[0];
        if (/^Capítulo \d+/i.test(first)) {
          const link = document.createElement("button");
          link.value = String(i);
          link.textContent = first.match(/\d+/)[0];
          link.title = first;
          link.setAttribute("aria-label",first);
          link.onclick = () => { jump.value = link.value; jump.onchange(); };
          $("chapters").append(link);
        }
        jump.add(new Option(String(i+1)+(first.length<=44?" · "+first:""), String(i)));
      });
      $("chapters").hidden = !$("chapters").childElementCount;
      show(0);
      flip("open");
    },
    turn(i,direction,oldText) {
      show(i);
      if(direction) flip(direction>0?"forward":"back",oldText);
    },
    clear() {
      counter();
      $("since").textContent = $("elapsed").textContent = "";
      $("chapters").replaceChildren();
      $("chapters").hidden = true;
      stop(); jump.replaceChildren(); count = 0; origin = null;
      $("margin-note").textContent = "";
    }
  };
  $("print-font").onclick = () => {
    const print = $("reader").classList.toggle("typeset");
    $("print-font").setAttribute("aria-pressed",String(print));
    $("print-font").textContent = print?"Letra à mão":"Letra de forma";
  };
  book.addEventListener("touchstart",e=>{origin=e.touches.length===1?e.touches[0]:null;},{passive:true});
  book.addEventListener("touchcancel",()=>{origin=null;});
  book.addEventListener("touchend",e=>{
    if(!origin)return;
    const end=e.changedTouches[0], x=end.clientX-origin.clientX, y=end.clientY-origin.clientY;
    origin=null;
    if(Math.abs(x)>60 && Math.abs(x)>2*Math.abs(y) && !window.getSelection()?.toString()) $(x<0?"next":"prev").click();
  },{passive:true});
})();
