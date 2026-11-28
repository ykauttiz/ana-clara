# Entre páginas · Observatório

Um site estático com dezesseis minijogos no arcade, uma brincadeira de luzes na capa e um leitor para edições portáteis de Entre páginas. Abra index.html ou use a publicação do GitHub Pages.

## Leitura pessoal

Em **Abrir meu livro**, selecione o HTML de uma edição recebida. A leitura acontece no navegador, dentro de um quadro isolado. Fechar o livro descarta esse quadro; o leitor público não guarda o progresso da edição importada. Para guardar suas conquistas, abra a edição diretamente num navegador que permita armazenamento local.

## Código

index.html contém a capa e o leitor. arcade.html oferece navegação pelos jogos, games.js contém as regras, voyage.js anima a travessia e arcade.css contém os estilos. A gravura original é servida pelo próprio repositório. A interface acompanha a preferência de movimento reduzido, incluindo um modo por turnos para a travessia.

Somente conteúdo de demonstração deve entrar neste repositório público. O código não inclui edições pessoais, exportações ou arquivos de conversa.

## Arcade atualizado

A biblioteca oferece busca por nome, filtro de jogos não concluídos, tema claro/noturno e progresso salvo localmente quando o navegador permite armazenamento. Nenhuma informação pessoal é necessária. O progresso pode ser apagado pela interface.

## Segurança das edições

Abra somente arquivos HTML de origem confiável. O leitor usa um iframe isolado, mas não deve ser tratado como proteção absoluta contra HTML malicioso. A edição pessoal deve ser compartilhada diretamente e não incluída no repositório ou no GitHub Pages. Não há autenticação de usuários configurada neste site público.

## Referências técnicas

- https://web.dev/articles/animations-guide — animações eficientes.
- https://web.dev/learn/accessibility/motion — movimento reduzido.
- https://developer.mozilla.org/en-US/docs/Web/API/HTMLIFrameElement/srcdoc — isolamento de documentos importados.
- https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/about-privately-published-github-pages-sites — requisitos de acesso privado.

## Capa cinematográfica

A capa oferece entrada escalonada, partículas, profundidade com ponteiro em desktop, revelação por IntersectionObserver e View Transition API quando disponível. Os efeitos respeitam a preferência do sistema e o controle manual. Não há bibliotecas externas. A edição pessoal permanece fora do repositório público.

Referências: https://tympanus.net/codrops/tag/scroll/ · https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API/Using · https://web.dev/articles/animations-guide

## Atlas celeste

`atlas.html` é uma experiência autônoma, integrada à capa. A constelação possui seis estrelas acessíveis, descoberta em qualquer ordem, progresso local, três níveis de qualidade, Canvas 2D adaptativo, animações de interação e cena em camadas. A animação é pausada fora da área visível, com a aba oculta ou com movimento reduzido. A atualização não envia dados pessoais.

### Pesquisa de movimento

- [Storytelling em camadas — Codrops](https://tympanus.net/codrops/2026/04/20/interactive-storytelling-for-the-web-building-immersive-stories-with-timelines-3d-and-layered-scenes/)
- [Scroll-driven animations — MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations/Timelines)
- [Animações eficientes — web.dev](https://web.dev/articles/animations-guide)
- [View Transition API — MDN](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API)

A sintaxe dos scripts foi verificada. A validação visual e a medição em aparelhos físicos são etapas separadas; não pressupor FPS ou desempenho medido.
