"use strict";
(() => {
  const $ = id => document.getElementById(id);
  const leaf = $("turning"), jump = $("jump"), book = $("book");
  const photos = ["volume5/book2", "paper/rosa", "paper/envelope", "paper/cais",
    "paper/jardim", "paper/observatorio", "paper/livro", "volume5/scene1"];
  const captions = ["", "uma flor pra marcar a página", "pra abrir quando der saudade",
    "sem pressa de chegar", "guardei essa pra vc", "olha pra cima", "mais uma página?", "a gente ainda tem tempo"];
  let animation, count = 0, origin;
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
    $("memory-art").src = i===count-1 && i>0 ? "assets/volume5/book3.webp" : "assets/"+photos[i%photos.length]+".webp";
    $("margin-note").textContent = i===count-1 && i>0 ? "até a próxima carta" : captions[i%captions.length];
  }
  window.Binding = {
    open(pages) {
      count = pages.length;
      pages.forEach((text,i)=>{
        const first = text.split("\n")[0];
        jump.add(new Option(String(i+1)+(first.length<=44?" · "+first:""), String(i)));
      });
      show(0);
      flip("open");
    },
    turn(i,direction,oldText) {
      show(i);
      if(direction) flip(direction>0?"forward":"back",oldText);
    },
    clear() {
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
