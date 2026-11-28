"use strict";
const main=document.querySelector("main"),visits=[],artImages=["enseada.svg"];
const names=[...games.map(g=>g[0]),"Travessia das lanternas"];
const stamps={historia:["História","A lanterna do cais se apaga. Uma leitora encontra o mapa que leva às seis luzes da enseada."],album:["Álbum","Uma gravura do cais no fim da tarde."],jardim:["Jardim","Entre os canteiros da enseada crescem flores que abrem ao anoitecer."]};
const key="entre-paginas-arcade-v2";
const saved=ObservatoryCore.read(key,{})||{};
const completed=new Set(ObservatoryCore.validIds(saved.completed,names.length));
if(Array.isArray(saved.visits))visits.push(...new Set(saved.visits.filter(v=>Object.hasOwn(stamps,v))));
function save(){ObservatoryCore.write(key,{completed:[...completed],visits})}
function markComplete(i){const fresh=!completed.has(i);completed.add(i);save();if(fresh)document.dispatchEvent(new Event("observatory:achievement"))}
function el(tag,txt,parent,cls){const n=document.createElement(tag);if(txt)n.textContent=txt;if(cls)n.className=cls;if(parent)parent.append(n);return n}
function link(txt,hash,parent,cls){const a=el("a",txt,parent,cls);a.href="#"+hash;return a}
function button(txt,parent,action){const b=el("button",txt,parent);b.type="button";b.onclick=action;return b}
let dispose = () => {};
function route(){
const id=location.hash.slice(1);dispose();dispose=()=>{};main.replaceChildren();
if(Object.hasOwn(stamps,id)){if(!visits.includes(id)){visits.push(id);save()}link("← Jogos","menu",main,"back");const sheet=el("article","",main,"story-sheet");el("p","Entre páginas · Coleção de selos",sheet,"eyebrow");el("h1",stamps[id][0],sheet);el("p",stamps[id][1],sheet);const img=el("img","",sheet);img.src={historia:"assets/book-cover.svg",album:"enseada.svg",jardim:"assets/garden-paper.svg"}[id];img.alt={historia:"Capa de livro rosa",album:"Gravura da enseada",jardim:"Ramo de flores em papel"}[id];img.loading="lazy";return}
if(/^g(?:[0-9]|1[0-5])$/.test(id)){const i=Number(id.slice(1));link("← Jogos","menu",main,"back");el("h1",names[i],main);if(completed.has(i))el("p","✓ Concluído anteriormente",main,"eyebrow");const area=el("section","",main,"panel game-sheet");area.tabIndex=-1;el("p",games[i]?.[1]||"Recolha seis lanternas com o barco.",area);button("Começar",area,()=>{if(i===15)dispose=startVoyage(area,()=>markComplete(i));else {playGame(i,area,{visits},()=>markComplete(i));area.focus({preventScroll:true})}});return}
const cover=el("section","",main,"arcade-cover");const intro=el("div","",cover);el("p","Uma coleção de pequenas aventuras",intro,"eyebrow");el("h1","Arcade da enseada",intro);el("p","Escolha uma pequena aventura. Explore no seu ritmo, sem prazo.",intro,"lead");const illustration=el("img","",cover);illustration.src="assets/arcade-paper.svg";illustration.alt="Cartas e peças de jogos em tons de rosa";illustration.width=480;illustration.height=260;
const panel=el("section","",main,"arc-progress");panel.setAttribute("aria-label","Progresso");
el("strong",completed.size+" de "+names.length+" jogos concluídos",panel);const meter=el("progress","",panel);meter.max=names.length;meter.value=completed.size;meter.setAttribute("aria-label","Jogos concluídos");
const label=el("label","Encontrar jogo",panel);const filter=el("input","",label);filter.type="search";filter.placeholder="Digite um nome";
const row=el("div","",panel,"row");let onlyUnfinished=false;const toggle=button("Só não concluídos",row,()=>{onlyUnfinished=!onlyUnfinished;toggle.setAttribute("aria-pressed",String(onlyUnfinished));applyFilter()});toggle.setAttribute("aria-pressed","false");
const reset=button("Limpar progresso",row,()=>{if(confirm("Limpar as conquistas e visitas neste aparelho?")){completed.clear();visits.length=0;save();route();main.focus()}});
const empty=el("p","Nenhum jogo encontrado.",panel);empty.setAttribute("role","status");empty.hidden=true;
const categories=["História","Memória","Lógica","Exploração","Lógica","Atenção","Lógica","História","Exploração","Exploração","Lógica","Atenção","História","Lógica","História","Exploração"];
const categoryLabel=el("label","Categoria",panel);const category=el("select","",categoryLabel);for(const name of ["Todas",...new Set(categories)]){const option=el("option",name,category);option.value=name;}
const grid=el("div","",main,"grid");const tiles=names.map((name,i)=>{const a=link("","g"+i,grid,"tile");a.dataset.done=String(completed.has(i));const numeral=el("i",String(i+1).padStart(2,"0"),a,"game-number");numeral.setAttribute("aria-hidden","true");const words=el("div","",a,"game-words");el("strong",name,words);el("small",categories[i]+" · "+(completed.has(i)?"Concluído":"Jogar"),words);el("span",completed.has(i)?"✓":"↗",a,"game-arrow");return a});
const normalize=ObservatoryCore.normalize;
function applyFilter(){let visible=0;tiles.forEach((tile,i)=>{tile.hidden=(onlyUnfinished&&completed.has(i))||(category.value!=="Todas"&&categories[i]!==category.value)||!normalize(names[i]).includes(normalize(filter.value.trim()));if(!tile.hidden)visible++});empty.hidden=visible!==0}
filter.addEventListener("input",applyFilter);category.addEventListener("change",applyFilter);
el("h2","Paradas da caça ao tesouro",main);const stops=el("div","",main,"row");Object.entries(stamps).forEach(([id,[title]])=>link((visits.includes(id)?"✓ ":"")+title,id,stops,"action"))
}
document.querySelector(".skip-link").addEventListener("click",event=>{event.preventDefault();main.focus();});
window.addEventListener("hashchange",()=>{route();window.scrollTo(0,0);main.focus({preventScroll:true})});route();
