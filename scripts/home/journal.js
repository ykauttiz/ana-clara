"use strict";
(() => {
  const $ = id => document.getElementById(id);
  const panel = $("keepsakes");
  let urls = [], current = 0, deck = [], step = 0, score = 0;
  function emptyAlbum() {
    $("print").replaceChildren();
    urls.forEach(item => URL.revokeObjectURL(item.url));
    urls = [];
    $("media-pick").value = "";
    $("media-position").textContent = "";
    $("photo-controls").hidden = true;
  }
  function display(i) {
    current = (i + urls.length) % urls.length;
    const item = urls[current];
    const media = document.createElement(item.video ? "video" : "img");
    if (item.video) {
      media.controls = true;
      media.playsInline = true;
    } else media.alt = "Foto escolhida para o álbum";
    media.src = item.url;
    media.onerror = () => {
      if (media.isConnected) $("media-position").textContent = "Formato indisponível. Tente outra foto ou vídeo.";
    };
    $("print").replaceChildren(media);
    $("media-position").textContent = (current + 1) + " de " + urls.length;
    $("photo-controls").hidden = false;
    window.ObservatoryMotion?.animate(media,[{opacity:.3,transform:"rotate(-3deg) scale(.95)"},{opacity:1,transform:"none"}],{duration:390});
  }
  $("media-pick").onchange = e => {
    const files = Array.from(e.target.files);
    emptyAlbum();
    urls = files.filter(f=>/^(image\/(jpeg|png|webp|gif|avif)|video\/(mp4|webm|quicktime))$/.test(f.type))
      .slice(0,24).map(f=>({url:URL.createObjectURL(f),video:f.type.startsWith("video/")}));
    if (urls.length) display(0);
    else $("media-position").textContent = "Escolha fotos ou vídeos compatíveis.";
  };
  $("older").onclick = () => display(current-1);
  $("newer").onclick = () => display(current+1);
  $("forget").onclick = emptyAlbum;
  function ask() {
    $("answers").replaceChildren();
    $("explain").textContent = "";
    $("continue-quiz").hidden = true;
    if (step === deck.length) {
      $("question").textContent = "Fim da rodada · " + score + " de " + step + " acertos";
      $("continue-quiz").textContent = "Jogar outra vez";
      $("continue-quiz").hidden = false;
      $("continue-quiz").focus();
      return;
    }
    const [q,a,b,c,right,note] = deck[step];
    $("question").textContent = (step+1) + " / " + deck.length + " · " + q;
    [a,b,c].forEach((answer,i)=>{
      const button = document.createElement("button");
      button.textContent = answer;
      button.onclick = () => {
        for (const el of $("answers").children) el.disabled = true;
        if (i===right) score++;
        $("answers").children[right].classList.add("correct");
        $("explain").textContent = (i===right?"Acertou! ":"Era “"+[a,b,c][right]+"”. ")+note;
        $("continue-quiz").textContent = step===deck.length-1?"Ver resultado":"Próxima pergunta";
        $("continue-quiz").hidden = false;
        $("continue-quiz").focus();
      };
      $("answers").append(button);
    });
  }
  $("continue-quiz").onclick=()=>{
    if(step===deck.length) step=score=0;
    else step++;
    ask();
    $("answers").firstElementChild?.focus();
  };
  function clear(){
    emptyAlbum();
    panel.querySelectorAll("details").forEach(item=>item.open=false);
    panel.hidden = true;
    $("timeline").replaceChildren();
    $("answers").replaceChildren();
    $("question").textContent = $("explain").textContent = "";
    deck = []; step = score = 0;
  }
  window.Journal = {clear, open(edition){
    clear();
    const entries = Array.isArray(edition.timeline) ? edition.timeline.slice(0,100) : [];
    for(const entry of entries){
      if(!Array.isArray(entry))continue;
      const [date,title,page] = entry;
      if(![date,title].every(s=>typeof s==="string" && s.length<=100) ||
        !Number.isInteger(page) || page<1 || page>edition.pages.length) continue;
      const link = document.createElement("button");
      const label = document.createElement("strong");
      label.textContent = date;
      link.append(label,document.createTextNode(title));
      link.onclick = () => {
        $("dates").open = false;
        $("jump").value = String(page-1);
        $("jump").onchange();
        $("book").focus({preventScroll:true});
      };
      $("timeline").append(link);
    }
    $("dates").hidden = !$("timeline").childElementCount;
    deck = Array.isArray(edition.quiz) ? edition.quiz.slice(0,25).filter(row =>
      Array.isArray(row) && row.length===6 && [0,1,2].includes(row[4]) &&
      [0,1,2,3,5].every(i=>typeof row[i]==="string" && row[i].length<=300)) : [];
    $("remember").hidden = !deck.length;
    if(deck.length) ask();
    panel.hidden = false;
  }};
  panel.addEventListener("toggle",e=>{
    if(!e.target.open) e.target.querySelector("video")?.pause();
    else for(const d of panel.querySelectorAll("details"))if(d!==e.target)d.open=false;
  },true);
})();
