"use strict";
(() => {
  const $ = id => document.getElementById(id);
  const names = ["Rosa","Lua"];
  let round, points, locked, answer;
  function render() {
    locked = false;
    const player = round%2, level = Math.floor(round/2);
    const a = 3+Math.floor(Math.random()*7), b = 2+Math.floor(Math.random()*7);
    const bonus = 1+Math.floor(Math.random()*9);
    answer = [a+b, a+b+bonus, a*b, a*b+bonus, a*b-bonus][level];
    const formula = [a+" + "+b, a+" + "+b+" + "+bonus, a+" × "+b,
      a+" × "+b+" + "+bonus, a+" × "+b+" − "+bonus][level];
    $("race-label").textContent = "Rodada "+(level+1)+" de 5 · Vez de "+names[player];
    $("sum").textContent = formula+" = ?";
    $("handover").hidden = true;
    $("choices").replaceChildren();
    const slot = Math.floor(Math.random()*3);
    [0,1,2].forEach(i=>{
      const option = document.createElement("button");
      const value = i===slot?answer:answer+(i<slot?-1:1)*(Math.abs(slot-i)+level);
      option.textContent = value;
      option.onclick=()=>{
        if(locked)return;
        locked = true;
        if(value===answer) points[player]++;
        $("sum").textContent = formula+" = "+answer;
        $("race-label").textContent = value===answer?"Acertou! Um ponto pra "+names[player]+".":"Quase! Confiram a conta.";
        round++;
        update();
        $("choices").replaceChildren();
        if(round===10){
          $("race-label").textContent = points[0]===points[1]?"Empate!":names[points[0]>points[1]?0:1]+" venceu!";
          $("new-race").focus();
          document.dispatchEvent(new Event("observatory:achievement"));
        } else {
          $("handover").hidden = false;
          $("handover").textContent = "Passar para "+names[round%2];
          $("handover").focus();
        }
      };
      $("choices").append(option);
    });
    $("choices").firstElementChild.focus({preventScroll:true});
  }
  function update(){
    points.forEach((n,i)=>{
      $("runner"+i).style.setProperty("--goal",n*18+"%");
      $("points"+i).textContent = names[i]+" · "+n;
    });
  }
  $("new-race").onclick = () => {
    round=0; points=[0,0];
    $("new-race").textContent = "Recomeçar duelo";
    update();render();
  };
  $("handover").onclick=render;
})();
