const $ = (id) => document.getElementById(id);
    let hits = 0,
      target = 0, readGeneration = 0;
    function clearBook() {
      readGeneration++;
      $("book").removeAttribute("srcdoc");
    }
    function localLinks() {
      document.addEventListener("click", (e) => {
        const a = e.target.closest('a[href^="#"]');
        if (!a || e.defaultPrevented) return;
        e.preventDefault();
        window.location.hash = a.getAttribute("href");
      });
    }
    function board() {
      const grid = $("field");
      grid.replaceChildren();
      $("score").textContent =
        hits === 7 ? "O barco chegou ao cais." : hits + " de 7 luzes";
      if (hits === 7) return;
      for (let i = 0; i < 12; i++) {
        const b = document.createElement("button");
        b.textContent = i === target ? "✴" : "·";
        b.classList.toggle("lit", i === target);
        b.setAttribute(
          "aria-label",
          "Janela " + (i + 1) + (i === target ? " acesa" : ""),
        );
        b.onclick = () => {
          if (i !== target) return;
          hits++;
          target = ObservatoryCore.nextIndex(target, 12);
          board();
          if (hits < 7) grid.children[target].focus();
          else $("restart").focus();
        };
        grid.append(b);
      }
    }
    function start() {
      hits = 0;
      target = Math.floor(Math.random() * 12);
      $("cover").hidden = true;
      $("library").hidden = true;
      $("reader").hidden = true;
      clearBook();
      $("jogo").hidden = false;
      board();
      $("field").children[target].focus();
    }
    $("jump").onclick = (e) => {
      e.preventDefault();
      start();
    };
    $("play").onclick = start;
    $("restart").onclick = start;
    function home() {
      $("cover").hidden = false;
      $("library").hidden = false;
      $("reader").hidden = true;
      $("jogo").hidden = true;
      clearBook();
      $("file").value = "";
      $("play").focus();
    }
    $("close").onclick = home;
    $("back").onclick = home;
    $("file").onchange = async () => {
      const f = $("file").files[0];
      if (!f) return;
      const generation = ++readGeneration;
      $("notice").textContent = "Lendo a edição…";
      try {
        if (f.size > 1e7) throw Error();
        const page = await f.text();
        if (generation !== readGeneration) return;
        if (!page.includes("entre-paginas-v1")) throw Error();
        // The policy precedes any imported markup; avoid parsing the file in
        // the parent document, where an inert parse can still load resources.
        const policy = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; form-action 'none'; base-uri 'none'; frame-src 'none'; connect-src 'none'; object-src 'none'";
        const prefix = '<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="' + policy + '"><meta name="referrer" content="no-referrer">';
        const shim = "<script>(" + localLinks.toString() + ")()<" + "/script>";
        clearBook();
        $("book").srcdoc = prefix + shim + page;
        $("notice").textContent = "";
        $("cover").hidden = true;
        $("library").hidden = true;
        $("jogo").hidden = true;
        $("reader").hidden = false;
        $("close").focus();
      } catch {
        if (generation !== readGeneration) return;
        $("notice").textContent =
          "Selecione o arquivo HTML da edição Entre páginas.";
      }
    };

(() => {
 const root=document.documentElement, toggle=document.getElementById("motion"), scene=document.querySelector(".scene"), art=document.querySelector(".art"), media=matchMedia("(prefers-reduced-motion: reduce)");
 let manual=ObservatoryCore.read("observatorio-reduced",0)===1;
 const reduced=()=>manual||media.matches;
 function sync(){toggle.disabled=media.matches;toggle.title=media.matches?"Movimento reduzido pelo sistema":"";root.classList.toggle("still",reduced());toggle.setAttribute("aria-pressed",String(reduced()));toggle.textContent=reduced()?"Efeitos reduzidos":"Reduzir efeitos";if(reduced()){art.style.removeProperty("--rx");art.style.removeProperty("--ry")}}
 toggle.onclick=()=>{if(media.matches){toggle.title="O sistema está configurado para reduzir movimento.";return}manual=!manual;ObservatoryCore.write("observatorio-reduced",manual?1:0);sync()};if(media.addEventListener)media.addEventListener("change",sync);sync();
 const dust=document.getElementById("dust");for(let i=0;i<24;i++){const p=document.createElement("span");p.className="dust";p.style.cssText="--x:"+(i*37%99)+"%;--y:"+(i*19%78)+"%;--t:"+(3+i%6)+"s;--d:-"+(i%7)+"s";dust.append(p)}
 if("IntersectionObserver" in window){root.classList.add("motion-ready");const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}})},{threshold:.12});document.querySelectorAll(".observe").forEach(e=>observer.observe(e))}
 if(matchMedia("(hover:hover) and (pointer:fine)").matches){scene.addEventListener("pointermove",e=>{if(reduced())return;const r=scene.getBoundingClientRect();art.style.setProperty("--rx",((.5-(e.clientY-r.top)/r.height)*5)+"deg");art.style.setProperty("--ry",(((e.clientX-r.left)/r.width-.5)*7)+"deg")});scene.addEventListener("pointerleave",()=>{art.style.removeProperty("--rx");art.style.removeProperty("--ry")})}
 if("IntersectionObserver" in window){new IntersectionObserver(([entry])=>scene.classList.toggle("scene-paused",!entry.isIntersecting)).observe(scene)}
 document.addEventListener("visibilitychange",()=>root.classList.toggle("tab-hidden",document.hidden));
 function transition(fn){return !reduced()&&typeof document.startViewTransition==="function"?document.startViewTransition(fn):fn()}
 for(const id of ["jump","play","back","close","restart"]){const b=document.getElementById(id), original=b.onclick;if(original)b.onclick=e=>{e.preventDefault();transition(()=>original.call(b,e))}}
})();
