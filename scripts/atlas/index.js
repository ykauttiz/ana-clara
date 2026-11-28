"use strict";
(()=>{
const $=id=>document.getElementById(id), sky=$("sky"), canvas=$("canvas"),ctx=canvas.getContext("2d"),media=matchMedia("(prefers-reduced-motion: reduce)"),key="atlas-celeste-v1";
const points=[[22,27,"Aurora","O começo de uma pequena expedição."],[45,17,"Norte","Um ponto de referência no céu."],[74,29,"Vela","Uma luz para seguir na travessia."],[79,56,"Maré","Cada onda desenha um caminho."],[55,72,"Cais","Um lugar tranquilo para chegar."],[25,58,"Farol","A última luz da enseada."]];
let selected=new Set(),quality="auto",manual=false,visible=true,raf=0,w=0,h=0,particles=[],last=0;
const traces=new Map(), pulses=new Set();
const saved=ObservatoryCore.read(key,{})||{};selected=new Set(ObservatoryCore.validIds(saved.selected,6));if(["auto","low","high"].includes(saved.quality))quality=saved.quality;manual=saved.manual===true;
function save(){ObservatoryCore.write(key,{selected:[...selected],quality,manual})}
const reduced=()=>manual||media.matches;
function update(message){$("meter").value=selected.size;$("message").textContent=message|| (selected.size===6?"Constelação completa. Todas as luzes foram descobertas.":selected.size+" de 6 estrelas descobertas.");buttons.forEach((b,i)=>b.setAttribute("aria-pressed",String(selected.has(i))));save();draw(performance.now())}
const buttons=points.map(([x,y,name,note],i)=>{
  const b=document.createElement("button");
  b.type="button";
  b.className="star";
  b.style.setProperty("--x",x+"%");
  b.style.setProperty("--y",y+"%");
  b.style.setProperty("--twinkle-offset",(-i*.85)+"s");
  b.textContent="✦";
  b.setAttribute("aria-label",name);
  b.setAttribute("aria-pressed","false");
  b.onclick=()=>{
    const animate=!selected.has(i)&&!reduced()&&visible&&!document.hidden;
    if(animate){
      const previous=(i+points.length-1)%points.length, next=(i+1)%points.length;
      const now=performance.now();
      if(selected.has(previous))traces.set(previous,now);
      if(selected.has(next))traces.set(i,now);
      window.ObservatoryMotion?.celebrate(sky,b);
      if(b.animate){
        const pulse=b.animate([
          {transform:"translate(-50%,-50%) scale(1)"},
          {transform:"translate(-50%,-50%) scale(1.22)"},
          {transform:"translate(-50%,-50%) scale(1)"},
        ],{duration:420,easing:"ease-out"});
        pulses.add(pulse);
        pulse.onfinish=pulse.oncancel=()=>pulses.delete(pulse);
      }
    }
    selected.add(i);
    update(name+" — "+note+" "+selected.size+"/6"+(selected.size===6?" · Constelação completa!":""));
  };
  $("stars").append(b);
  return b;
});
function resize(){if(!ctx)return;const rect=sky.getBoundingClientRect();w=rect.width;h=rect.height;const profile=ObservatoryCore.atlasQuality(quality,w,devicePixelRatio||1),dpr=profile.dpr;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);const n=profile.particles;particles=Array.from({length:n},(_,i)=>({x:((i*73+17)%997)/997,y:((i*137+41)%991)/991,r:.5+(i%4)*.38,p:i*1.7}));draw(performance.now())}
function draw(t){
  if(!ctx||!w||!h)return;
  ctx.clearRect(0,0,w,h);
  const phase=reduced()?0:t;
  for(const p of particles){
    ctx.globalAlpha=.35+.3*(1+Math.sin(phase/1300+p.p))/2;
    ctx.fillStyle="#ffe4bc";
    ctx.beginPath();
    ctx.arc(p.x*w,p.y*h,p.r,0,Math.PI*2);
    ctx.fill();
  }
  ctx.globalAlpha=1;
  ctx.strokeStyle="#f6cfa9a0";
  ctx.lineWidth=1.5;
  for(let i=0;i<points.length;i++){
    const j=(i+1)%points.length;
    if(!selected.has(i)||!selected.has(j))continue;
    const start=traces.get(i);
    const progress=start===undefined?1:Math.min(1,Math.max(0,(t-start)/550));
    const reach=1-(1-progress)**3;
    if(progress===1)traces.delete(i);
    const [fromX,fromY]=points[i], [toX,toY]=points[j];
    ctx.beginPath();
    ctx.moveTo(fromX*w/100,fromY*h/100);
    ctx.lineTo((fromX+(toX-fromX)*reach)*w/100,(fromY+(toY-fromY)*reach)*h/100);
    ctx.stroke();
  }
}
function tick(t){raf=0;if(reduced()||!visible||document.hidden)return;if(t-last>32){draw(t);last=t}raf=requestAnimationFrame(tick)}
function stopDiscoveries(){
  traces.clear();
  for(const pulse of pulses)pulse.cancel();
  pulses.clear();
  sky.querySelector(".motion-sparks")?.remove();
}
function sync(){
  const paused=reduced(), offscreen=!visible||document.hidden;
  document.documentElement.classList.toggle("paused",paused);
  sky.classList.toggle("offscreen",offscreen);
  window.ObservatoryMotion?.sync();
  $("pause").disabled=media.matches;
  $("pause").title=media.matches?"Movimento reduzido pelo sistema":"";
  $("pause").textContent=paused?"Movimento reduzido":"Pausar movimento";
  $("pause").setAttribute("aria-pressed",String(paused));
  if(raf)cancelAnimationFrame(raf);
  raf=0;
  if(paused||offscreen)stopDiscoveries();
  draw(performance.now());
  if(!paused&&!offscreen&&ctx)raf=requestAnimationFrame(tick);
}
$("pause").onclick=()=>{if(media.matches)return;manual=!manual;save();sync()};$("quality").value=quality;$("quality").onchange=()=>{quality=$("quality").value;save();resize()};
$("reset").onclick=()=>{selected.clear();stopDiscoveries();update()};$("clear").onclick=()=>{selected.clear();stopDiscoveries();quality="auto";manual=false;$("quality").value=quality;update();ObservatoryCore.remove(key);resize();sync()};
if(media.addEventListener)media.addEventListener("change",sync);document.addEventListener("visibilitychange",sync);if("ResizeObserver"in window)new ResizeObserver(resize).observe(sky);else window.addEventListener("resize",resize);if("IntersectionObserver"in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(sky);resize();update();sync();
})();
