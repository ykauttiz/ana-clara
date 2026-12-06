"use strict";
(() => {
  const $ = id => document.getElementById(id);
  const keys = Array.from($("keyboard").children);
  const notes = [261.63,293.66,329.63,392,440];
  const status = $("tune-status");
  let audio, enabled = false, sequence = [], pos = 0, listening = false;
  const timers = new Set();
  function later(fn,ms){
    const t=setTimeout(()=>{timers.delete(t);fn();},ms);
    timers.add(t);
  }
  function stop(){
    timers.forEach(clearTimeout);timers.clear();
    keys.forEach(k=>k.classList.remove("playing"));
    pos=0;listening=false;
  }
  function light(i) {
    const k=keys[i];
    k.classList.add("playing");
    later(()=>k.classList.remove("playing"),360);
    if(!enabled)return;
    const osc=audio.createOscillator(), gain=audio.createGain(), t=audio.currentTime;
    osc.frequency.value=notes[i];gain.gain.setValueAtTime(0,t);
    gain.gain.linearRampToValueAtTime(.11,t+.024);
    gain.gain.exponentialRampToValueAtTime(.0001,t+.78);
    osc.connect(gain).connect(audio.destination);osc.start(t);osc.stop(t+.8);
  }
  function show(){
    stop();listening=true;$("melody").textContent="";
    status.textContent="Rodada "+(sequence.length-2)+" de 4 · Agora escute ou observe.";
    $("listen").textContent="Repetir sequência";
    sequence.forEach((i,j)=>later(()=>{
      light(i);$("melody").textContent+=keys[i].textContent+" ";
    },280+j*640));
    later(()=>{listening=false;status.textContent="Sua vez · "+sequence.length+" notas.";$("melody").textContent="";},320+sequence.length*640);
  }
  function play(i) {
    if(listening)return;
    light(i);
    const list=($("melody").textContent+" "+keys[i].textContent).trim().split(/\s+/);
    $("melody").textContent=list.slice(-8).join(" ");
    if(!sequence.length)return;
    if(i!==sequence[pos]){
      pos=0;status.textContent="Quase! Repita desde o início ou ouça de novo.";
      $("melody").textContent="";return;
    }
    if(++pos!==sequence.length)return;
    if(sequence.length===6){
      status.textContent="As seis notas certinhas! Agora inventem uma música.";
      $("listen").textContent="Nova melodia";sequence=[];pos=0;return;
    }
    status.textContent="Acertou! Mais uma nota.";listening=true;
    sequence.push(Math.floor(Math.random()*5));later(show,950);
  }
  keys.forEach((k,i)=>{ k.onclick=()=>play(i); k.setAttribute("aria-keyshortcuts",String(i+1)); });
  $("listen").onclick=()=>{
    if(!sequence.length)sequence=[0,2,3];
    show();
  };
  function free(){
    stop();sequence=[];$("listen").textContent="Começar melodia";
    status.textContent="Piano livre · Use as teclas de 1 a 5.";$("melody").textContent="";
  }
  $("free").onclick=free;
  $("sound").onclick=async()=>{
    try{
      if(!audio)audio=new AudioContext();
      if(!enabled)await audio.resume();
      enabled=!enabled;
      $("sound").textContent=enabled?"Desativar som":"Ativar som";
      $("sound").setAttribute("aria-pressed",String(enabled));
    }catch{status.textContent="Som indisponível. Você pode jogar pelas luzes.";}
  };
  document.querySelector(".duet").addEventListener("keydown",e=>{
    if(!e.repeat&&/^[1-5]$/.test(e.key)&&!e.altKey&&!e.ctrlKey&&!e.metaKey)play(Number(e.key)-1);
  });
  new MutationObserver(()=>{if($("library").hidden)free();}).observe($("library"),{attributes:true,attributeFilter:["hidden"]});
  document.addEventListener("visibilitychange",()=>{if(document.hidden&&listening)free();});
  $("letter").addEventListener("click",free);
})();
