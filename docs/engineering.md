# Manual de engenharia

[← Voltar ao README](../README.md) · [Guia de uso](guide.md) · [Engenharia](engineering.md)

Referência de arquitetura, design, movimento, validação e limites da implementação. Métricas propostas não são resultados certificados.

## Direção artística

Rosa & Papel segue a estética de um livro ilustrado. As gravuras são protagonistas; o índice usa numeração editorial e as superfícies se distinguem pelo tom em vez de molduras. `scripts/shared/appearance.js` mantém os temas entre páginas e abas. O Atlas preserva a cena celeste escura nos dois temas.

| Token | Claro | Noturno |
| --- | --- | --- |
| `--paper` | `#FAF6F1` | `#1D1721` |
| `--surface` | `#FFFAF6` | `#2A222F` |
| `--tint` | `#F1E4E7` | `#382C3D` |
| `--ink` | `#31242C` | `#FAECE7` |
| `--muted` | `#67505E` | `#CDB9C6` |
| `--accent` | `#873A55` | `#F4AFBF` |
| `--on-accent` | `#FFFAF6` | `#291A26` |
| `--rule` | `#DFCDD3` | `#503D51` |
| `--control-edge` | `#947082` | `#A58699` |

Referências para o sistema: [Letterform Archive](https://letterformarchive.org/news/the-new-face-of-letterform-archive/) para organizar a descoberta; [Utopia](https://utopia.fyi/) para escalas fluidas; [Material 3](https://m3.material.io/blog/tone-based-surface-color-m3) para superfícies tonais; e [WCAG 2.2](https://www.w3.org/TR/WCAG22/) para contraste e foco.

As ilustrações são SVGs locais. A capa tem dimensões declaradas e os cartões carregam imagens sob demanda. Fraunces é a serifa display e Inter é a sans de leitura e interface; os WOFF2 latinos vêm do Fontsource 5.3.0 e são servidos de `assets/fonts/` com as licenças SIL OFL, `font-display: swap` e fallback Georgia/sistema. O Fraunces normal tem preload nas três páginas. Não há requisições a provedores de fontes.

A cena, os cartões e o arcade têm ajustes responsivos. A preferência de redução de movimento é preservada. A edição pessoal continua fora do repositório público.

### Componentes e tema

O cabeçalho e rodapé, cartões, botões, campos, painéis, tabuleiros e indicadores de foco seguem os mesmos tokens CSS. A preferência de tema usa `entre-paginas-appearance-v1` e migra a opção noturna antiga do arcade. Edições HTML importadas permanecem isoladas e conservam seu próprio CSS.

- **Tokens**: escala de espaços de 8, 16 e 24 px, com seções fluidas de 32–52 e 48–96 px. Largura máxima de 73 rem e margem lateral fluida. Títulos, subtítulos e corpo têm escalas em `clamp()` com limites em rem.
- **Controles**: ação principal preenchida; ações secundárias com borda; preferências como botões de texto. Alvos principais de pelo menos 44 px, foco de 3 px e estado ativo que também muda um rótulo, traço ou símbolo.
- **Superfícies**: cartões de capítulos têm apenas a mídia em uma superfície tonal; catálogo do Arcade usa divisões leves; painéis só agrupam tarefas relacionadas. Raios de 10, 16 e 24 px; elevação reservada à cena.

## Engenharia de movimento

O movimento é utilizado para orientar a exploração, indicar mudanças e construir atmosfera.

| Técnica | Implementação atual |
| --- | --- |
| CSS keyframes | Faíscas breves em conquistas, ondas no modo em movimento e flutuação leve da lua |
| CSS transforms | Perspectiva discreta da capa com ponteiro preciso |
| Canvas 2D | Partículas procedurais de fundo do Atlas |
| SVG | Conexões da constelação e revelação final |
| Web Animations API | Pulso visual na primeira descoberta de cada estrela |
| IntersectionObserver | Pausa do Atlas fora da tela |
| ResizeObserver | Redimensionamento da superfície Canvas |
| requestAnimationFrame | Renderização do Atlas e da travessia |
| prefers-reduced-motion | O controle de efeitos nas três páginas e a preferência do sistema desativam a decoração animada; o Atlas também tem pausa independente |

Os efeitos decorativos usam `transform` e `opacity` e não ocupam espaço no fluxo. A Travessia começa por turnos, preserva o modo escolhido ao reiniciar e desativa a opção em tempo real enquanto a redução estiver ativa.

### Qualidade adaptativa do Atlas

| Modo | Partículas | Escala máxima do Canvas |
| --- | ---: | ---: |
| Leve | 24 | 1× |
| Automático | 45 ou 80, conforme a largura da cena | 2× |
| Alto | 110 | 2× |

A rotina do Atlas limita as atualizações visuais a intervalos superiores a 32 ms e interrompe o loop quando a cena não está visível, a aba está oculta ou o movimento está reduzido. Isso descreve a implementação, não uma taxa de quadros medida.

O projeto não utiliza WebGL, Three.js ou GSAP no código atual. Esses recursos podem ser avaliados no futuro se houver benefícios claros.

## Arquitetura

### Organização do código

A aplicação carrega uma folha comum (`styles/base.css`) e uma folha específica por página. Os scripts ficam em diretórios por responsabilidade. O código continua usando scripts clássicos com ordem explícita para preservar a execução direta por arquivo local; não é uma migração para ES modules. Quatro testes estruturais verificam os links locais, as folhas de estilo, a ordem do núcleo e a ausência de scripts/estilos antigos na raiz.


A edição 2.0 separa os ativos da capa, arcade e Atlas e concentra as funções de armazenamento, normalização de busca, validação de IDs, movimentação e qualidade adaptativa em `scripts/shared/core.js`. Os scripts mantêm execução nativa, sem bundler.

```text
ana-clara/
├── index.html, arcade.html, atlas.html
├── assets/                 # Ilustrações SVG
├── enseada.svg              # Gravura usada pelo quebra-cabeça
├── styles/
│   ├── tokens.css          # Fontes, cor, tipografia e escalas
│   ├── base.css            # Camadas, reset e acessibilidade
│   ├── components.css      # Navegação, cartões, controles e superfícies
│   ├── home.css            # Capa, leitor e luzes
│   ├── arcade.css          # Biblioteca e tabuleiros
│   └── atlas.css           # Cena celeste
├── scripts/
│   ├── shared/             # Núcleo e aparência
│   ├── home/index.js       # Capa e leitor
│   ├── arcade/             # Interface, jogos e travessia
│   └── atlas/index.js      # Constelação
├── tests/                  # Lógica, jogos e estrutura
├── docs/                   # Guias e ilustrações
├── .github/workflows/      # CI
├── package.json
└── README.md
```

Árvore dos arquivos principais; não representa necessariamente todos os arquivos do repositório.

```mermaid
flowchart TD
    A["Observatório · index.html"] --> B["Arcade · arcade.html"]
    A --> C["Atlas · atlas.html"]
    A --> D["Leitor de edição local"]
    B --> E["scripts/arcade/games.js"]
    B --> F["scripts/arcade/voyage.js"]
    B --> G["styles/arcade.css"]
    B --> H["localStorage"]
    C --> H
    C --> I["Canvas 2D"]
    A --> H
    D --> J["iframe sandbox"]
```

### Decisões de engenharia

- HTML, CSS e JavaScript nativos: execução sem etapa de compilação.
- Rotas por fragmento no arcade: navegação e links diretos para jogos.
- SVG e Canvas: ilustrações escaláveis e movimento procedural sem arquivos de vídeo pesados.
- Armazenamento local: persistência de estados não sensíveis, sem banco de dados.
- Melhoria progressiva: APIs de animação opcionais são detectadas antes do uso.
- Sem CDN de código, sem scripts de analytics e sem bibliotecas JavaScript externas nas páginas analisadas.

## Acessibilidade e desempenho

A implementação atual contempla layouts responsivos, botões nativos, indicadores de foco, textos alternativos, avisos com `role="status"`, modos de movimento reduzido e controles de qualidade no Atlas. A travessia oferece um modo por turnos e mantém o modo escolhido ao recomeçar.

Prioridades de manutenção:

- Garantir que informações importantes não dependam apenas de movimento ou cor.
- Preservar a navegação por teclado e controles utilizáveis por toque.
- Evitar carregamento de efeitos pesados sem necessidade.
- Interromper animações contínuas quando não forem necessárias.
- Verificar contraste, zoom e orientação de tela.
- Testar em dispositivos Android, iOS e computadores reais.

Não há declaração de conformidade integral com WCAG ou pontuação Lighthouse certificada.

## Validação

### Verificações automatizadas

Execute `npm run check` e `npm test` com Node.js 20+. O workflow `.github/workflows/quality.yml` automatiza esses comandos. A suíte `tests/core.test.cjs` cobre o núcleo compartilhado. Em DOM simulado, `tests/games.test.cjs` cobre os 15 fluxos de conclusão, a posição do placar no jogo de ritmo e a navegação por teclado no labirinto. As demais suítes verificam a travessia por turnos, o leitor local, as animações do Atlas, o atalho e os selos do Arcade, as preferências de movimento e os caminhos dos arquivos. Esses testes não substituem a verificação de interface em navegadores reais ou uma partida em tempo real da travessia.


O workflow também roda `npm run test:browser` com Playwright e Chromium, verificando as três páginas, os 16 jogos, persistência, busca, leitor local, Atlas, movimento e larguras de 320 a 1440 px.

### Checklist de regressão manual

| Área | Como verificar |
| --- | --- |
| Capa | Abrir a página, navegar para os ambientes e retornar |
| Luzes da enseada | Completar sete acertos e reiniciar |
| Arcade | Pesquisar, filtrar, jogar e confirmar uma conquista |
| Persistência | Recarregar a página e conferir o progresso |
| Atlas | Selecionar seis estrelas, trocar qualidade e reiniciar |
| Movimento | Ativar redução de movimento no sistema e nos controles |
| Leitor | Abrir uma edição confiável, fechar e voltar à capa |
| Responsividade | Conferir 320, 390, 768 e 1440 px |
| Console | Procurar erros e requisições inesperadas |
| Publicação | Confirmar que apenas conteúdo público foi incluído |

**Metas futuras de desempenho, ainda não medidas:** LCP ≤ 2,5 s, INP ≤ 200 ms e CLS ≤ 0,1. Essas metas não são resultados de testes.

## Privacidade

> Este é um repositório público. O conteúdo de edições pessoais deve permanecer separado, em arquivos locais ou em hospedagem com controle de acesso efetivo.

Não adicione exportações de conversas, fotografias privadas, documentos pessoais, credenciais, e-mails de acesso ou dados de terceiros ao Git.

O `.gitignore` ajuda a evitar inclusões acidentais, mas não protege arquivos já versionados e não substitui a inspeção do diff antes de cada commit.

- Não há sistema de autenticação no site público.
- O progresso dos jogos é local, não um sistema de monitoramento de visitantes.
- Uma URL desconhecida não constitui proteção de acesso.
- Se uma edição for hospedada futuramente, todas as páginas, mídias e rotas alternativas devem ficar protegidas por autenticação e autorização verificadas.

## Referências técnicas

| Referência | Aplicação |
| --- | --- |
| [Codrops](https://tympanus.net/codrops/) | Creative development e storytelling |
| [MDN — View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API) | Transições progressivas |
| [MDN — Web Animations API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API) | Animações controladas por JavaScript |
| [MDN — Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API) | Renderização procedural |
| [MDN — Scroll-driven animations](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations) | Movimento sincronizado com rolagem |
| [web.dev — High-performance CSS animations](https://web.dev/articles/animations-guide) | Desempenho de animações |
| [web.dev — Web Vitals](https://web.dev/articles/vitals) | Métricas de experiência |
| [W3C — WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Referência de acessibilidade |
| [MDN — iframe](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe) | Isolamento de documentos |
| [GitHub Docs — GitHub Pages](https://docs.github.com/en/pages) | Publicação estática |

---

<div align="center">
  <p>✧</p>
  <h3>O observatório permanece aberto.</h3>
  <p>Um projeto de <a href="https://github.com/ykauttiz"><strong>ykauttiz</strong></a>, construído para transformar pequenas interações em grandes descobertas.</p>
  <sub>Entre páginas · Observatório · Documentação da experiência pública</sub>
</div>
