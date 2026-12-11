"use strict";
(() => {
  const config = window.AtlasConfig;
  const $ = id => document.getElementById(id);
  const sky = $("sky"), canvas = $("canvas"), ctx = canvas.getContext("2d");
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  const key = "atlas-celeste-v2:" + config.id;
  const previous = ObservatoryCore.read("atlas-celeste-v1", {}) || {};
  const saved = ObservatoryCore.read(key, {}) || {};
  const validQuality = value => ["auto","low","high"].includes(value);
  let quality = validQuality(saved.quality) ? saved.quality : validQuality(previous.quality) ? previous.quality : "auto";
  let manual = typeof saved.manual === "boolean" ? saved.manual : previous.manual === true;
  let selected = new Set(ObservatoryCore.validIds(saved.selected, config.stars.length));
  let visible = true, raf = 0, last = 0, w = 0, h = 0, budget = 0, pulse;
  const journal = $("journal");
  const globalReduced = () => media.matches || !!window.ObservatoryMotion?.reduced();
  const reduced = () => manual || globalReduced();
  $("atlas-name").textContent = config.title;
  $("atlas-eyebrow").textContent = config.eyebrow;
  $("atlas-location").textContent = config.location;
  $("atlas-coordinates").textContent = config.coordinates;
  $("atlas-subtext").textContent = config.subtext;
  $("atlas-description").textContent = config.description;
  $("completion-title").textContent = config.completionTitle;
  $("completion-text").textContent = config.completionText;
  $("meter").max = config.stars.length;
  const ns = "http://www.w3.org/2000/svg";
  const lines = config.connections.map(([a,b], index) => {
    const p = config.stars[a], q = config.stars[b];
    const line = document.createElementNS(ns,"line");
    for (const [k,v] of Object.entries({x1:p.x,y1:p.y,x2:q.x,y2:q.y,pathLength:1}))line.setAttribute(k,v);
    line.setAttribute("class","constellation-line");
    line.style.setProperty("--line-order",index);
    $("connections").append(line);
    return line;
  });
  const buttons = config.stars.map((star,i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "star";
    b.style.setProperty("--x",star.x+"%"); b.style.setProperty("--y",star.y+"%");
    b.textContent = "✦"; b.setAttribute("aria-label",star.label);
    b.title = star.label;
    b.addEventListener("click",()=>discover(i));
    $("stars").append(b);
    return b;
  });
  const entries = config.stars.map((star,i)=>{
    const b=document.createElement("button"); b.type="button"; b.className="star-entry quiet";
    const icon=document.createElement("span");icon.className="entry-mark";icon.setAttribute("aria-hidden","true");icon.textContent="✧";
    const name=document.createElement("span");name.textContent=star.label;
    b.append(icon,name);b.addEventListener("click",()=>discover(i));$("star-list").append(b);return b;
  });
  function save(){ObservatoryCore.write(key,{selected:[...selected],quality,manual});}
  function stopReveal(){
    pulse?.cancel();
    pulse=undefined;
    sky.classList.remove("revealing");
    journal.classList.remove("revealing");
  }
  function canAnimate(){return !reduced()&&!document.hidden;}
  function render(message=""){
    const done = selected.size === config.stars.length;
    $("meter").value=selected.size;
    $("count").textContent=selected.size+" / "+config.stars.length;
    $("message").textContent=message || selected.size+" de "+config.stars.length+" estrelas descobertas.";
    $("completion").hidden=!done;
    sky.classList.toggle("complete",done);
    buttons.forEach((b,i)=>b.setAttribute("aria-pressed",String(selected.has(i))));
    entries.forEach((b,i)=>{
      b.setAttribute("aria-pressed",String(selected.has(i)));
      b.firstChild.textContent=selected.has(i)?"✦":"✧";
    });
    lines.forEach((line,i)=>{
      const [a,b]=config.connections[i];
      line.classList.toggle("revealed",selected.has(a)&&selected.has(b));
    });
  }
  function discover(i){
    const fresh=!selected.has(i);
    if(fresh){selected.add(i);save();}
    const star=config.stars[i];
    const finished=fresh&&selected.size===config.stars.length;
    render(finished ? config.completionTitle+"." : star.label+" — "+star.note);
    $("sky-note").textContent = finished ? "Seis estrelas. Um coração." : star.label + " · " + star.note;
    if(!fresh||!canAnimate())return;
    stopReveal();
    if(finished){
      fly();
      sky.classList.add("revealing");
      journal.classList.add("revealing");
    }else if(visible){
      pulse=window.ObservatoryMotion?.animate(buttons[i],[{opacity:.65},{opacity:1}],{duration:230,easing:"ease-out"});
    }
  }
  const flight = ctx && window.NightFlight(ctx);
  let clock = 0, start = -1, tx = 0, ty = 0, dx = 0, dy = 0;
  function fly() {
    if (!canAnimate()) return;
    start = clock;
    $("fly").textContent = "Reiniciar voo";
    sky.scrollIntoView?.({block:"nearest",behavior:"smooth"});
  }
  $("fly").onclick = fly;
  sky.addEventListener("pointermove", e => {
    if (reduced() || e.pointerType === "touch") return;
    const box = sky.getBoundingClientRect();
    tx = (e.clientX - box.left) / box.width - .5;
    ty = (e.clientY - box.top) / box.height - .5;
  });
  sky.addEventListener("pointerleave", () => { tx = ty = 0; });
  function draw(t){
    if(!flight||!w||!h)return;
    if (reduced() || (start >= 0 && clock - start >= 4600)) {
      start = -1;
      $("fly").textContent = "Voar entre as estrelas";
    }
    const p = start < 0 ? 0 : (clock - start) / 4600;
    dx += (tx-dx)*.085; dy += (ty-dy)*.085;
    flight(w,h,clock/1000,p,reduced()?0:dx,reduced()?0:dy,budget);
    const depth = Math.sin(Math.PI*p)**2;
    const transform = depth ? "perspective(900px) rotateX("+depth*36+"deg) rotateZ("+depth*(-12)+"deg) scale("+(1-depth*.21)+")" : "";
    $("stars").style.transform = $("connections").style.transform = transform;
  }
  function resize(){
    if(!ctx)return;
    const box=sky.getBoundingClientRect();w=box.width;h=box.height;
    const profile=ObservatoryCore.atlasQuality(quality,w,devicePixelRatio||1);
    canvas.width=Math.round(w*profile.dpr);canvas.height=Math.round(h*profile.dpr);
    ctx.setTransform(profile.dpr,0,0,profile.dpr,0,0);
    budget=profile.particles;
    draw(0);
  }
  function tick(t){
    raf=0;if(reduced()||!visible||document.hidden)return;
    if(t-last>(quality==="low"?48:24)){if(last)clock+=Math.min(66,t-last);draw(t);last=t;}
    raf=requestAnimationFrame(tick);
  }
  function sync(){
    document.documentElement.classList.toggle("paused",reduced());
    sky.classList.toggle("offscreen",!visible||document.hidden);
    if(!canAnimate())stopReveal();
    else if(!visible){pulse?.cancel();pulse=undefined;}
    $("fly").disabled=reduced() || !flight;
    $("pause").disabled=globalReduced();
    $("pause").title=globalReduced()?"Efeitos reduzidos pela preferência global":"";
    $("pause").textContent=reduced()?(globalReduced()?"Movimento reduzido":"Retomar movimento"):"Pausar movimento";
    $("pause").setAttribute("aria-pressed",String(reduced()));
    if(raf)cancelAnimationFrame(raf);raf=0;last=0;draw(0);
    if(canAnimate()&&visible&&ctx)raf=requestAnimationFrame(tick);
  }
  $("pause").onclick=()=>{if(globalReduced())return;manual=!manual;save();sync();};
  $("quality").value=quality;
  $("quality").onchange=()=>{quality=$("quality").value;save();resize();};
  $("reset").onclick=()=>{stopReveal();start=-1;$("fly").textContent="Voar entre as estrelas";$("sky-note").textContent="";draw(0);selected.clear();save();render();};
  $("clear").onclick=()=>{
    if(!confirm("Apagar as descobertas e preferências do Atlas neste aparelho?"))return;
    stopReveal();start=-1;$("fly").textContent="Voar entre as estrelas";$("sky-note").textContent="";draw(0);selected.clear();quality="auto";manual=false;$("quality").value=quality;
    ObservatoryCore.remove("atlas-celeste-v1");ObservatoryCore.remove(key);
    render();resize();sync();
  };
  document.addEventListener("observatory:motion",sync);
  media.addEventListener?.("change",sync);
  document.addEventListener("visibilitychange",sync);
  if("ResizeObserver" in window)new ResizeObserver(resize).observe(sky);
  else window.addEventListener("resize",resize);
  if("IntersectionObserver" in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();}).observe(sky);
  resize();render();sync();
})();
