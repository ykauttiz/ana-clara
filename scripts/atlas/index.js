"use strict";
(() => {
  const config = AtlasConfig;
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
  let visible = true, raf = 0, last = 0, w = 0, h = 0, particles = [];
  const globalReduced = () => media.matches || !!window.ObservatoryMotion?.reduced();
  const reduced = () => manual || globalReduced();
  let completionAnimation;
  $("atlas-eyebrow").textContent = config.eyebrow;
  $("atlas-heading").textContent = config.heading;
  $("atlas-coordinates").textContent = config.coordinates;
  $("sky-location").textContent = config.location;
  $("sky-tagline").textContent = config.tagline;
  $("completion-location").textContent = config.location + " · " + config.tagline;
  $("atlas-name").textContent = config.title;
  $("atlas-location").textContent = config.location;
  $("atlas-description").textContent = config.description;
  $("completion-title").textContent = config.completionTitle;
  $("completion-text").textContent = config.completionText;
  $("meter").max = config.stars.length;
  const ns = "http://www.w3.org/2000/svg";
  const lines = config.connections.map(([a,b]) => {
    const p = config.stars[a], q = config.stars[b];
    const line = document.createElementNS(ns,"line");
    for (const [k,v] of Object.entries({x1:p.x,y1:p.y,x2:q.x,y2:q.y,pathLength:1}))line.setAttribute(k,v);
    line.setAttribute("class","constellation-line");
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
    const b=document.createElement("button"); b.type="button"; b.className="star-entry";
    const icon=document.createElement("span");icon.className="entry-mark";icon.setAttribute("aria-hidden","true");icon.textContent="✧";
    const name=document.createElement("span");name.textContent=star.label;
    b.append(icon,name);b.addEventListener("click",()=>discover(i));$("star-list").append(b);return b;
  });
  function save(){ObservatoryCore.write(key,{selected:[...selected],quality,manual});}
  function render(message=""){
    const done = selected.size === config.stars.length;
    $("meter").value=selected.size;
    $("count").textContent=selected.size+" / "+config.stars.length;
    $("message").textContent=message || (done?config.completionTitle:selected.size+" de "+config.stars.length+" estrelas descobertas.");
    $("completion").hidden=!done;
    if(!done && completionAnimation){completionAnimation.cancel();completionAnimation=null;}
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
    selected.add(i);save();
    const star=config.stars[i];
    const done = selected.size===config.stars.length;
    render(star.label+" — "+star.note+(done?" · "+config.completionTitle+".":""));
    if(fresh && done){
      document.dispatchEvent(new Event("observatory:achievement"));
      if(!reduced())completionAnimation=window.ObservatoryMotion?.animate($("completion"),[{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"translateY(0)"}],{duration:550,easing:"ease-out"});
    }
    if(fresh&&!reduced())window.ObservatoryMotion?.animate(buttons[i],[{opacity:.6},{opacity:1}],{duration:260,easing:"ease-out"});
  }
  function draw(t){
    if(!ctx||!w||!h)return;
    ctx.clearRect(0,0,w,h);
    for(const p of particles){
      ctx.globalAlpha=.28+.42*(1+Math.sin(t/1600+p.phase))/2;
      ctx.fillStyle="#fce6d1";ctx.beginPath();ctx.arc(p.x*w,p.y*h,p.r,0,Math.PI*2);ctx.fill();
    }
    ctx.globalAlpha=1;
  }
  function resize(){
    if(!ctx)return;
    const box=sky.getBoundingClientRect();w=box.width;h=box.height;
    const profile=ObservatoryCore.atlasQuality(quality,w,devicePixelRatio||1);
    canvas.width=Math.round(w*profile.dpr);canvas.height=Math.round(h*profile.dpr);
    ctx.setTransform(profile.dpr,0,0,profile.dpr,0,0);
    particles=Array.from({length:profile.particles},(_,i)=>({x:((i*73+17)%997)/997,y:((i*137+41)%991)/991,r:.5+(i%4)*.27,phase:i*1.7}));
    draw(0);
  }
  function tick(t){
    raf=0;if(reduced()||!visible||document.hidden)return;
    if(t-last>32){draw(t);last=t;}
    raf=requestAnimationFrame(tick);
  }
  function sync(){
    if(reduced() && completionAnimation){completionAnimation.cancel();completionAnimation=null;}
    document.documentElement.classList.toggle("paused",reduced());
    sky.classList.toggle("offscreen",!visible||document.hidden);
    $("pause").disabled=globalReduced();
    $("pause").title=globalReduced()?"Efeitos reduzidos pela preferência global":"";
    $("pause").textContent=reduced()?"Movimento reduzido":"Pausar movimento";
    $("pause").setAttribute("aria-pressed",String(reduced()));
    if(raf)cancelAnimationFrame(raf);raf=0;last=0;draw(0);
    if(!reduced()&&visible&&!document.hidden&&ctx)raf=requestAnimationFrame(tick);
  }
  $("pause").onclick=()=>{if(globalReduced())return;manual=!manual;save();sync();};
  $("quality").value=quality;
  $("quality").onchange=()=>{quality=$("quality").value;save();resize();};
  $("reset").onclick=()=>{selected.clear();save();render();};
  $("clear").onclick=()=>{
    if(!confirm("Apagar as descobertas e preferências do Atlas neste aparelho?"))return;
    selected.clear();quality="auto";manual=false;$("quality").value=quality;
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
