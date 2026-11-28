/* Symbolic artwork, not an astronomical reconstruction. */
(function(root){
  "use strict";
  const config = {
    id: "anapolis-first-night",
    title: "Constelação da primeira noite",
    eyebrow: "EXPEDIÇÃO II · A NOITE EM ANÁPOLIS",
    heading: "Atlas celeste.",
    location: "Anápolis, Goiás",
    coordinates: "16.328° S · 48.953° W",
    tagline: "Onde tudo começou",
    description: "Um mapa inspirado na noite em que nossos caminhos se cruzaram, em Anápolis. Toque nas estrelas para revelar a constelação que guarda o início de tudo.",
    completionTitle: "Constelação revelada",
    completionText: "As estrelas agora desenham a memória da noite em que tudo começou.",
    stars: [
      {x:50,y:32,label:"Encontro",note:"O ponto onde dois caminhos se encontram."},
      {x:28,y:19,label:"Começo",note:"Toda história começa com uma pequena página."},
      {x:15,y:43,label:"Descoberta",note:"Há beleza nas coisas que descobrimos aos poucos."},
      {x:50,y:78,label:"Memória",note:"Um lugar para guardar o que foi especial."},
      {x:85,y:43,label:"Caminho",note:"Cada descoberta abre uma nova possibilidade."},
      {x:72,y:19,label:"Esperança",note:"O céu guarda espaço para as próximas páginas."}
    ],
    connections:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0]]
  };
  config.stars.forEach(Object.freeze);
  config.connections.forEach(Object.freeze);
  Object.freeze(config.stars); Object.freeze(config.connections);
  root.AtlasConfig = Object.freeze(config);
  if(typeof module==="object" && module.exports)module.exports=root.AtlasConfig;
})(globalThis);
