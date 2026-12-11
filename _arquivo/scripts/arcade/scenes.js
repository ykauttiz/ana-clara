"use strict";
(() => {
  const scenes = [
    ["volume5/scene1","Respostas",3,"✧"],
    ["paper/cartas","Pares",3,"♧"],
    ["paper/cais","Peças no lugar",4,"◇"],
    ["paper/biblioteca","Selos",3,"✉"],
    ["volume5/scene3","Estrelas",5,"✦"],
    ["volume5/scene1","Luzes",5,"☼"],
    ["paper/rosa","Letras",4,"R"],
    ["volume5/scene4","Pistas",3,"?"],
    ["paper/cais","Rota","", "⛵"],
    ["volume5/scene2","Correio","", "✉"],
    ["paper/jardim","Jardim",4,"✿"],
    ["volume5/scene1","Batidas",4,"♫"],
    ["paper/biblioteca","Capítulos",3,"❧"],
    ["paper/cartas","Trinca",3,"◇"],
    ["volume5/scene5","Cenas",2,"▷"]
  ];
  window.GameScene = (id, area, state) => {
    const {stage,matched,tiles,visits,pos,key,story,selected,won}=state;
    const [art,title,total,glyph]=scenes[id];
    const count = [stage,matched.length/2,tiles.filter((v,i)=>v===i).length,visits.length,
      stage,stage,selected<0?0:1,stage+1,0,0,stage,stage,stage,selected<0?0:1,stage][id];
    const n=won?total:count;
    const scene=document.createElement("div");
    scene.className="game-panorama";
    const photo=id===14&&stage ? (story.startsWith("No bosque")?"volume5/scene2":"volume5/scene1") : art;
    scene.style.backgroundImage='url("assets/'+photo+'.webp")';
    if(["volume5/scene2","volume5/scene3","volume5/scene4"].includes(photo))scene.classList.add("pan-right");
    const text=document.createElement("span");
    text.className="scene-score";
    text.textContent=won?"Concluído":id===8?"Linha "+(1+Math.floor(pos/4))+" de 4":id===9?(key?"Carta a caminho":"Encontre a carta"):id===6?(selected<0?"Encontre ROSA":"Escolha a última letra"):id===13?(selected<0?"Forme uma trinca":"Escolha a vizinha"):title+" · "+n+" / "+total;
    scene.append(text);
    const track=document.createElement("div");
    track.className="scene-track";
    track.setAttribute("aria-hidden","true");
    const symbols=id===10?["·","·","♧","☘","✿"]:id===12?["I","II","III"]:id===6?[..."ROSA"]:null;
    const length=id===10?1:(total||1);
    for(let i=0;i<length;i++){
      const item=document.createElement("i");
      item.textContent=id===10?symbols[n]:symbols?.[i]||glyph;
      item.className=(won||i<n||!total?"lit":"dim");
      if(id===10)item.style.fontSize=(1.1+n*.45)+"rem";
      if(id===8||id===9)track.style.left=(7+pos%4*22)+"%";
      if(id===4)item.style.translate="0 "+[0,-16,-6,-26,-13][i]+"px";
      item.style.animationDelay=(i*42)+"ms";
      track.append(item);
    }
    scene.append(track);
    area.prepend(scene);
  };

  window.Sea = screen => {
    const canvas = screen.querySelector("canvas"), ctx = canvas.getContext("2d");
    if (!ctx) return {stop(){},update(){}};
    let frame=0,last=0,phase=0,visible=true,finished=false,stopped=false;
    function paint() {
      const w=canvas.width,h=canvas.height;
      ctx.clearRect(0,0,w,h);
      const shade=ctx.createLinearGradient(0,0,0,h);
      shade.addColorStop(0,"#193c4b30");shade.addColorStop(1,"#082638ac");
      ctx.fillStyle=shade;ctx.fillRect(0,0,w,h);
      for(let i=0;i<260;i++) {
        const y=((i*173)%263)/263,x=((i*67.81-phase*(11+40*y))%w+w)%w;
        ctx.strokeStyle=Math.abs(x-w*.44)<w*.105?"#ffddb076":"#daefef47";
        ctx.lineWidth=.65+1.4*y;
        ctx.beginPath();
        ctx.moveTo(x,y*h+Math.sin(phase+i)*2);
        ctx.quadraticCurveTo(x+9,y*h+Math.cos(phase*2+i)*3,x+8+24*y,y*h);
        ctx.stroke();
      }
      if(finished)return;
      const boat=screen.querySelector(".sailboat");
      const y=(boat.offsetTop+boat.offsetHeight*.89)*h/canvas.clientHeight;
      for(let i=0;i<32;i++){
        const u=(i/32+phase*.72)%1;
        ctx.fillStyle="rgba(255,242,212,"+(.72*(1-u))+")";
        ctx.beginPath();ctx.arc(w*(.115-u*.12),y+Math.sin(i*9)*u*15,1+u*2,0,Math.PI*2);ctx.fill();
      }
    }
    function tick(t) {
      if(t-last>=33){phase+=Math.min(t-last,60)/1000;last=t;paint();}
      frame=requestAnimationFrame(tick);
    }
    function sync(){
      cancelAnimationFrame(frame);
      if(stopped||document.hidden||!visible)return;
      paint();
      if(!ObservatoryMotion.reduced())frame=requestAnimationFrame(tick);
    }
    const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();});
    observer.observe(screen);
    document.addEventListener("observatory:motion",sync);
    document.addEventListener("visibilitychange",sync);
    sync();
    return {
      update(n,hit) {
        finished=n===6;
        screen.querySelectorAll(".beacons i").forEach((p,i)=>p.classList.toggle("lit",i<n));
        if(hit)ObservatoryMotion.animate(screen.querySelector(".beacons i:nth-child("+n+")"),[
          {transform:"scale(2.6)",boxShadow:"0 0 26px 8px #ffe594"},{transform:"scale(1)"}
        ],{duration:760});
        if(ObservatoryMotion.reduced())paint();
      },
      stop(){stopped=true;observer.disconnect();cancelAnimationFrame(frame);
        document.removeEventListener("observatory:motion",sync);
        document.removeEventListener("visibilitychange",sync);}
    };
  };
})();
