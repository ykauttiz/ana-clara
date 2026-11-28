const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const core = require("../scripts/shared/core.js");
const source = fs.readFileSync(path.join(__dirname, "../scripts/arcade/games.js"), "utf8");

// Deterministic DOM double: tests game logic, not browser rendering.
function setup() {
  const document = {activeElement:null,createElement(tag){return new Element(tag)}};
  class Element {
    constructor(tag) {
      this.tagName=tag; this.children=[]; this.textContent=""; this.className="";
      this.classList={add(){},remove(){}};this.style={setProperty(){},cssText:""};this.attributes={};
    }
    append(...nodes){this.children.push(...nodes)}
    replaceChildren(...nodes){this.children=nodes}
    insertBefore(node,ref){this.children.splice(this.children.indexOf(ref),0,node)}
    setAttribute(key,value){this.attributes[key]=value}
    focus(){document.activeElement=this}
    querySelectorAll(selector){
      const all=this.children.flatMap(child=>[child,...child.querySelectorAll("*")]);
      return selector==="*"?all:selector==="button"?all.filter(child=>child.tagName==="button"):[];
    }
    querySelector(selector){
      if(selector===".row button")return this.children.find(child=>child.className==="row")?.querySelector("button");
      return this.querySelectorAll(selector)[0];
    }
  }
  const math=Object.create(Math);math.random=()=>0;
  let clock=0;
  const {games,playGame}=new Function("document","ObservatoryCore","artImages","Math","performance",source+"\nreturn {games,playGame};")(document,core,["enseada.svg"],math,{now:()=>clock+=1000});
  return {games,playGame,Element,document};
}
const cases=[
  ["Quiz",0,["O farol","Um mapa","No cais"]],
  ["Memória",1,[0,5,1,2,3,4]],
  ["Quebra-cabeça",2,[0,1,1,3,2,3]],
  ["Selos",3,["Conferir selos"],["historia","album","jardim"]],
  ["Constelação",4,["☆ 1","☆ 2","☆ 3","☆ 4","☆ 5"]],
  ["Luz",5,["✴","✴","✴","✴","✴"]],
  ["Caça-palavras em ordem inversa",6,[7,4]],
  ["Adivinhação",7,["Mais uma pista","Marcador de página"]],
  ["Labirinto",8,["↓","↓","↓","→","→","→"]],
  ["Entrega",9,["↓","↓","↓","→","→","→"]],
  ["Jardim",10,["Preparar a terra","Plantar","Regar","Aguardar o broto"]],
  ["Ritmo",11,["Marcar batida","Marcar batida","Marcar batida","Marcar batida"]],
  ["Cronologia",12,["O mapa","A travessia","A chegada"]],
  ["Trinca",13,[5,8]],
  ["Narrativa",14,["No bosque","Seguir a luz"]]
];
for(const [name,id,actions,visits=[]] of cases){
  test(name+" conclui uma vez",()=>{
    const {games,playGame,Element}=setup(), host=new Element("section");
    let completions=0;
    assert.equal(games.length,15);
    playGame(id,host,{visits},()=>completions++);
    for(const action of actions){
      const buttons=host.querySelectorAll("button");
      const button=typeof action==="number"?buttons[action]:buttons.find(b=>b.textContent===action);
      assert.ok(button,"Controle não encontrado: "+action);
      button.onclick();
    }
    assert.equal(completions,1);
  });
}

test("selecionar a mesma peça cancela sem concluir",()=>{
  const {playGame,Element}=setup(),host=new Element("section");let done=0;
  playGame(2,host,{visits:[]},()=>done++);
  host.querySelectorAll("button")[0].onclick();
  host.querySelectorAll("button")[0].onclick();
  assert.equal(done,0);
  assert.equal(host.querySelectorAll("button")[0].attributes["aria-pressed"],"false");
});

test("Pulso do farol mostra o placar depois do botão sem deslocar o alvo", () => {
  const {playGame, Element} = setup(), host = new Element("section");
  playGame(11, host, {visits: []}, () => {});
  for (const message of ["", "1 de 4", "2 de 4"]) {
    const row = host.children.find(child => child.className === "row");
    const feedback = host.children.find(child => child.className === "feedback");
    assert.ok(host.children.indexOf(row) < host.children.indexOf(feedback));
    assert.equal(feedback.attributes.role, "status");
    assert.equal(feedback.textContent, message);
    row.querySelector("button").onclick();
  }
});

test("Labirinto transfere o foco para Recomeçar ao terminar com as setas", () => {
  const { playGame, Element, document } = setup(), host = new Element("section");
  let completions = 0;
  playGame(8, host, { visits: [] }, () => completions++);
  const move = key => host.onkeydown({ key, preventDefault() {} });
  move("ArrowRight");
  assert.equal(document.activeElement, host);
  assert.equal(host.children.find(child => child.className === "feedback").textContent, "Caminho fechado.");
  for (const key of ["ArrowDown", "ArrowDown", "ArrowDown", "ArrowRight", "ArrowRight", "ArrowRight"]) move(key);
  assert.equal(completions, 1);
  assert.equal(document.activeElement.textContent, "Recomeçar");
  assert.equal(host.onkeydown, null);
});
