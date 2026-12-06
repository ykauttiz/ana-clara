"use strict";
(() => {
  const decks = [
    [
      "Se hoje virasse uma foto, qual pedacinho do dia você guardaria?",
      "Qual mania minha você já consegue imitar?",
      "Que lugar comum ficou especial depois que a gente passou por lá?",
      "Se a gente abrisse um café, que nome teria o prato da casa?",
      "Qual foi a última coisa que você viu e pensou em me mostrar?",
      "Qual música você colocaria nos créditos do nosso dia?",
      "Qual detalhe pequeno faz você se sentir bem recebido?",
      "O que você adoraria me ensinar numa tarde livre?",
      "Qual detalhe de uma manhã comum você acha que eu ainda não reparei?",
      "Que música faria a gente cantar a parte errada com toda a certeza do mundo?",
      "Se uma carta chegasse daqui a um ano, qual seria a primeira frase?",
      "Qual lembrança merece virar uma página dobrada no cantinho?"
    ],
    [
      "Desenha o outro sem olhar pro papel. Agora assina a obra.",
      "Escolham um objeto por perto e inventem um comercial de quinze segundos.",
      "Cada um fala uma palavra por vez até sair uma história de três frases.",
      "Cantarole uma música. A outra pessoa tem três tentativas pra acertar.",
      "Façam uma foto de duas sombras formando um desenho.",
      "Tentem falar a mesma cor no três. Depois tentem uma fruta.",
      "Invente um título de filme. A outra pessoa improvisa o trailer.",
      "Em trinta segundos, encontrem três coisas que tenham a mesma cor.",
      "Desenhem a mesma estrela com a mão que vocês menos usam. Troquem os desenhos.",
      "Cada um inventa um nome de esmalte pra cor da roupa do outro.",
      "Contem uma história em inglês usando só cinco palavras cada um.",
      "Batam um ritmo na mesa. Quem acertar escolhe a próxima música."
    ],
    [
      "Façam uma caminhada curta. A cada esquina, alternem quem escolhe o caminho.",
      "Montem uma playlist de seis faixas, três de cada um. Escutem na ordem.",
      "Escolham uma receita simples e inventem um nome de restaurante pra ela.",
      "Visitem uma livraria e escolham um livro pro outro só pela capa.",
      "Façam um piquenique em casa com o que tiver na cozinha.",
      "Vejam o pôr do sol e deem nomes às cores antes que elas mudem.",
      "Cada um escolhe um vídeo curto que sempre faz rir. Sessão dupla!",
      "Escrevam um bilhete pro próximo mês e guardem dentro de um livro.",
      "Escolham dois sabores de sorvete um pro outro. Vale trocar no meio.",
      "Tomem café juntos vendo a cidade acordar. Cada um traz uma coisa pra dividir.",
      "Tentem manter uma bola no ar por dez toques sem deixar cair.",
      "Separem duas folhas, escrevam por cinco minutos e troquem as cartas."
    ]
  ];
  const byId = id => document.getElementById(id);
  const buttons = Array.from(byId("decks").children);
  let active = 0;
  const piles = decks.map(() => []);
  const last = [];
  function draw() {
    const pile = piles[active];
    if (!pile.length) {
      pile.push(...decks[active]);
      for (let i = pile.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pile[i], pile[j]] = [pile[j], pile[i]];
      }
      if (pile.at(-1) === last[active]) pile.unshift(pile.pop());
    }
    last[active] = pile.pop();
    byId("number").textContent = buttons[active].textContent + " · " +
      (decks[active].length - pile.length) + " / " + decks[active].length;
    const card = document.createElement("span");
    card.textContent = last[active];
    byId("prompt").replaceChildren(card);
  }
  buttons.forEach((button, index) => {
    button.onclick = () => {
      buttons[active].setAttribute("aria-pressed", "false");
      active = index;
      button.setAttribute("aria-pressed", "true");
      draw();
    };
  });
  byId("letter").onclick = () => byId("envelope").showModal();
  byId("draw").onclick = draw;
  draw();
})();
