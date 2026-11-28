/* Symbolic artwork, not an astronomical reconstruction. */
(function(root){
  "use strict";
  const config = {
    id: "anapolis-first-night",
    title: "Constelação da primeira noite",
    eyebrow: "EXPEDIÇÃO II · A NOITE EM ANÁPOLIS",
    location: "Anápolis, Goiás",
    coordinates: "16.328° S · 48.953° W",
    description: "Um mapa inspirado na noite em que nossos caminhos se cruzaram, em Anápolis. Toque nas estrelas para revelar a constelação que guarda o início de tudo.",
    completionTitle: "Constelação revelada",
    completionText: "As estrelas agora desenham a memória da noite em que tudo começou.",
    subtext: "Anápolis, Goiás · Onde tudo começou",
    stars: [
      {x:50,y:36,label:"Encontro",note:"O instante em que dois caminhos se cruzaram."},
      {x:31,y:23,label:"Primeira luz",note:"O começo, antes de sabermos que era um começo."},
      {x:19,y:47,label:"Descoberta",note:"Uma noite que ganhou um lugar próprio na memória."},
      {x:51,y:78,label:"Memória",note:"O ponto para onde o olhar volta quando pensa naquela noite."},
      {x:82,y:44,label:"Caminho",note:"O fio que liga aquela noite às páginas que vieram depois."},
      {x:69,y:20,label:"Horizonte",note:"Tudo o que ainda não estava escrito."}
    ],
    connections:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0]]
  };
  config.stars.forEach(Object.freeze);
  config.connections.forEach(Object.freeze);
  Object.freeze(config.stars); Object.freeze(config.connections);
  root.AtlasConfig = Object.freeze(config);
  if(typeof module==="object" && module.exports)module.exports=root.AtlasConfig;
})(globalThis);
