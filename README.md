<div align="center">
  <img src="docs/banner.svg" alt="Entre páginas — Observatório. Céu estrelado, lua e farol na enseada." width="100%">
  <h1>Entre páginas · Observatório</h1>
  <p><strong>Uma pequena expedição digital entre histórias, luzes e descobertas.</strong></p>
  <p>Experiência web interativa · Creative development · Jogos de navegador</p>
  <p>
    <a href="index.html"><strong>Observatório</strong></a> &nbsp;·&nbsp;
    <a href="arcade.html"><strong>Arcade</strong></a> &nbsp;·&nbsp;
    <a href="atlas.html"><strong>Atlas Celeste</strong></a> &nbsp;·&nbsp;
    <a href="#-começando">Como executar</a> &nbsp;·&nbsp;
    <a href="#-privacidade">Privacidade</a>
  </p>
  <p>
    <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E8AD99?style=flat-square&amp;logo=html5&amp;logoColor=182034">
    <img alt="CSS3" src="https://img.shields.io/badge/CSS3-B9C5E0?style=flat-square&amp;logo=css&amp;logoColor=182034">
    <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F3D3AC?style=flat-square&amp;logo=javascript&amp;logoColor=182034">
    <img alt="16 jogos no arcade" src="https://img.shields.io/badge/Arcade-16_jogos-514359?style=flat-square">
    <img alt="Sem dependências de runtime" src="https://img.shields.io/badge/Runtime-sem_depend%C3%AAncias-29354D?style=flat-square">
  </p>
  <sub>Idealização e autoria do projeto: <a href="https://github.com/ykauttiz">ykauttiz</a> · Português brasileiro</sub>
</div>

---

## ✦ Visão geral

**Entre páginas** é uma experiência digital de estética editorial e atmosfera noturna. Em vez de concentrar tudo em uma página, o projeto reúne espaços que podem ser explorados independentemente: uma capa ilustrada, um arcade, um mapa de estrelas e um leitor de edições portáteis.

A proposta combina narrativa leve, ilustração vetorial, interação por toque e teclado, animações em camadas e pequenos desafios. Todo o código da experiência pública roda no navegador, sem instalação de pacotes JavaScript ou backend obrigatório.

> Explore no seu ritmo. Cada luz, página e pequeno desafio faz parte da mesma enseada.

| 16 jogos | 2 desafios adicionais | 6 estrelas | 3 modos gráficos |
| :---: | :---: | :---: | :---: |
| Arcade completo | Capa e Atlas | Constelação explorável | Automático, leve e alto |

**Escopo deste repositório:** somente a experiência pública de demonstração. As edições pessoais não fazem parte do código publicado.

## ✦ Índice

- [Experiências](#-experiências)
- [Catálogo de jogos](#-catálogo-de-jogos)
- [Direção artística](#-direção-artística)
- [Engenharia de movimento](#-engenharia-de-movimento)
- [Arquitetura](#-arquitetura)
- [Começando](#-começando)
- [Leitor de edições](#-leitor-de-edições)
- [Persistência](#-persistência)
- [Acessibilidade e desempenho](#-acessibilidade-e-desempenho)
- [Validação](#-validação)
- [Privacidade](#-privacidade)
- [Publicação](#-publicação)
- [Evolução do projeto](#-evolução-do-projeto)
- [Contribuição](#-contribuição)
- [Referências técnicas](#-referências-técnicas)

## ✦ Experiências

<table>
<tr>
<td width="44%" align="center">
<img src="enseada.svg" alt="Ilustração vetorial do farol sob a lua." width="270">
</td>
<td>
<h3>01 — O observatório de papel</h3>
A capa apresenta uma enseada ilustrada, um farol animado, partículas, efeitos de profundidade no desktop e uma introdução escalonada. Também oferece um leitor de arquivos HTML compatíveis e o desafio Luzes da enseada.
<br><br><a href="index.html"><strong>Ver código da experiência →</strong></a>
</td>
</tr>
<tr>
<td colspan="2">
<h3>02 — Arcade da enseada</h3>
Uma biblioteca de 16 minijogos com busca por nome, filtro de desafios pendentes, indicadores de conclusão, tema noturno e progresso local. Inclui História, Álbum e Jardim, integrados à caça ao tesouro.
<br><br><a href="arcade.html"><strong>Ver código do arcade →</strong></a>
</td>
</tr>
<tr>
<td colspan="2">
<h3>03 — Atlas Celeste</h3>
Uma cena procedural em Canvas 2D com lua, órbitas simuladas, seis estrelas interativas e uma constelação construída por descoberta. O visitante pode selecionar a qualidade gráfica, pausar efeitos e reiniciar a exploração.
<br><br><a href="atlas.html"><strong>Ver código do atlas →</strong></a>
</td>
</tr>
</table>

Os links acima apontam para os arquivos do GitHub. Para usar a experiência interativa, execute o site localmente ou acesse a publicação quando estiver ativa.

## ✦ Catálogo de jogos

### Arcade — 16 minijogos

| # | Jogo | Mecânica |
| ---: | --- | --- |
| 01 | [Entre as páginas](arcade.html#g0) | Quiz de três perguntas sobre o observatório |
| 02 | [Pares de impressão](arcade.html#g1) | Encontre os três pares de cartas |
| 03 | [Gravura partida](arcade.html#g2) | Recomponha os quadrantes de uma ilustração |
| 04 | [Trilha do leitor](arcade.html#g3) | Visite História, Álbum e Jardim |
| 05 | [Constelação](arcade.html#g4) | Conecte estrelas na sequência indicada |
| 06 | [Luz fugidia](arcade.html#g5) | Encontre a janela iluminada |
| 07 | [Palavra na margem](arcade.html#g6) | Localize uma palavra escondida |
| 08 | [O que é, o que é?](arcade.html#g7) | Descubra um objeto por pistas |
| 09 | [Labirinto do cais](arcade.html#g8) | Navegue pelo labirinto até o farol |
| 10 | [Entrega no bosque](arcade.html#g9) | Recolha uma carta e chegue à casa |
| 11 | [Jardim de tinta](arcade.html#g10) | Organize as etapas de cultivo |
| 12 | [Pulso do farol](arcade.html#g11) | Desafio de ritmo e intervalos |
| 13 | [Páginas soltas](arcade.html#g12) | Ordene os capítulos da expedição |
| 14 | [Trinca de tipos](arcade.html#g13) | Alinhe símbolos por trocas adjacentes |
| 15 | [Sessão da meia-noite](arcade.html#g14) | Pequena narrativa de escolhas |
| 16 | [Travessia das lanternas](arcade.html#g15) | Navegue em três faixas e recolha seis luzes |

### Além do arcade

| Experiência | Objetivo |
| --- | --- |
| Luzes da enseada | Encontrar sete janelas acesas na capa |
| Atlas Celeste | Descobrir seis estrelas, em qualquer ordem, e completar a constelação |

Os 16 jogos são contabilizados no progresso do arcade. Os dois desafios adicionais possuem escopos separados; a constelação do Atlas não aumenta o contador do arcade.

## ✦ Direção artística

A identidade visual utiliza uma linguagem de livro ilustrado, com contraste entre o céu noturno e elementos de papel. O sistema privilegia grandes títulos serifados, detalhes discretos em linhas, símbolos celestes e ilustrações originais.

| Cor | Referência | Uso |
| --- | --- | --- |
| Azul profundo | `#111727` | Fundo cinematográfico |
| Azul ardósia | `#242D48` | Profundidade e superfícies |
| Pêssego | `#F6D1AD` | Ações e destaques |
| Rosa antigo | `#E9B3AA` | Elementos editoriais |
| Marfim | `#F9EFDF` | Texto principal |
| Cinza azulado | `#B7BED1` | Texto secundário |

A tipografia utiliza Georgia e fontes de sistema, evitando a necessidade de buscar fontes externas durante a navegação.

## ✦ Engenharia de movimento

O movimento é utilizado para orientar a exploração, indicar mudanças e construir atmosfera.

| Técnica | Implementação atual |
| --- | --- |
| CSS keyframes | Farol, ondas, cintilação, partículas e lua |
| CSS transforms | Perspectiva do cenário e órbitas simuladas |
| Canvas 2D | Partículas procedurais e linhas da constelação |
| Web Animations API | Feedback animado ao descobrir uma estrela |
| View Transition API | Transições de estados da capa em navegadores compatíveis |
| IntersectionObserver | Revelação de elementos e pausa do Atlas fora da tela |
| ResizeObserver | Redimensionamento da superfície Canvas |
| requestAnimationFrame | Renderização do Atlas e travessia |
| CSS Scroll-driven Animations | Revelação de capítulos do Atlas quando suportada |
| prefers-reduced-motion | Redução de animações conforme a preferência do dispositivo |

### Qualidade adaptativa do Atlas

| Modo | Partículas | Escala máxima do Canvas |
| --- | ---: | ---: |
| Leve | 24 | 1× |
| Automático | 45 ou 80, conforme a largura da cena | 2× |
| Alto | 110 | 2× |

A rotina do Atlas limita as atualizações visuais a intervalos superiores a 32 ms e interrompe o loop quando a cena não está visível, a aba está oculta ou o movimento está reduzido. Isso descreve a implementação, não uma taxa de quadros medida.

O projeto não utiliza WebGL, Three.js ou GSAP no código atual. Esses recursos podem ser avaliados no futuro se houver benefícios claros.

## ✦ Arquitetura

```text
ana-clara/
├── index.html       # Capa, leitor local e Luzes da enseada
├── arcade.html      # Menu, rotas, busca e conquistas
├── arcade.css       # Estilos e temas do arcade
├── games.js         # Mecânicas dos 15 jogos convencionais
├── voyage.js        # Travessia em tempo real ou por turnos
├── atlas.html       # Cena Canvas e constelação interativa
├── enseada.svg      # Ilustração original da enseada
├── docs/
│   └── banner.svg   # Identidade editorial da documentação
├── .gitignore       # Exclusão de arquivos locais e privados
└── README.md        # Este guia
```

Árvore dos arquivos principais; não representa necessariamente todos os arquivos do repositório.

```mermaid
flowchart TD
    A["Observatório · index.html"] --> B["Arcade · arcade.html"]
    A --> C["Atlas · atlas.html"]
    A --> D["Leitor de edição local"]
    B --> E["games.js"]
    B --> F["voyage.js"]
    B --> G["arcade.css"]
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

## ✦ Começando

### 1. Clone o repositório

```bash
git clone https://github.com/ykauttiz/ana-clara.git
cd ana-clara
```

### 2. Execute

Para uma visualização rápida, abra `index.html` no navegador. Para testar de forma consistente, prefira um servidor HTTP local.

Windows, com Python instalado:

```powershell
py -m http.server 8000
```

Linux ou macOS:

```bash
python3 -m http.server 8000
```

### 3. Explore

| Ambiente | Endereço local |
| --- | --- |
| Observatório | <http://localhost:8000/> |
| Arcade | <http://localhost:8000/arcade.html> |
| Atlas Celeste | <http://localhost:8000/atlas.html> |

Não há necessidade de `npm install`, build ou configuração de variáveis de ambiente para a demonstração pública.

## ✦ Leitor de edições

O botão **Abrir meu livro** permite selecionar uma edição HTML compatível que já esteja no dispositivo. O leitor verifica o tamanho do arquivo (até 10.000.000 bytes) e procura o marcador `entre-paginas-v1`. Esses critérios são verificações de formato, não uma autenticação de origem.

O documento é renderizado em um iframe com sandbox, sem permissão de mesma origem, e recebe uma política de conteúdo que restringe vários tipos de recursos externos. A edição não é enviada ao repositório pelo leitor.

- Abra somente edições de procedência confiável.
- Fechar o leitor descarta o documento carregado.
- O leitor público não oferece persistência das conquistas da edição importada.
- Para conservar o progresso de uma edição, abra o HTML diretamente em um navegador que permita o armazenamento local.
- O iframe não é uma garantia absoluta contra HTML malicioso.

## ✦ Persistência

| Chave de armazenamento | Conteúdo |
| --- | --- |
| `entre-paginas-arcade-v2` | Jogos concluídos, paradas visitadas e tema |
| `atlas-celeste-v1` | Estrelas descobertas, qualidade e preferência de movimento |
| `observatorio-reduced` | Preferência de efeitos da capa |

As páginas tratam falhas de acesso ao armazenamento. O progresso depende do navegador, da origem e do dispositivo; não existe sincronização entre contas. A opção de limpar progresso no arcade não apaga automaticamente o Atlas ou o progresso de uma edição pessoal.

## ✦ Acessibilidade e desempenho

A implementação atual contempla layouts responsivos, botões nativos, indicadores de foco, textos alternativos, avisos com `role="status"`, modos de movimento reduzido e controles de qualidade no Atlas. A travessia oferece um modo por turnos.

Prioridades de manutenção:

- Garantir que informações importantes não dependam apenas de movimento ou cor.
- Preservar a navegação por teclado e controles utilizáveis por toque.
- Evitar carregamento de efeitos pesados sem necessidade.
- Interromper animações contínuas quando não forem necessárias.
- Verificar contraste, zoom e orientação de tela.
- Testar em dispositivos Android, iOS e computadores reais.

Não há declaração de conformidade integral com WCAG ou pontuação Lighthouse certificada.

## ✦ Validação

A sintaxe dos scripts da capa e do Atlas foi verificada em uma atualização anterior. Não há evidência, nesta documentação, de uma suíte E2E completa executada contra todas as páginas publicadas.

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

## ✦ Privacidade

> Este é um repositório público. O conteúdo de edições pessoais deve permanecer separado, em arquivos locais ou em hospedagem com controle de acesso efetivo.

Não adicione exportações de conversas, fotografias privadas, documentos pessoais, credenciais, e-mails de acesso ou dados de terceiros ao Git.

O `.gitignore` ajuda a evitar inclusões acidentais, mas não protege arquivos já versionados e não substitui a inspeção do diff antes de cada commit.

- Não há sistema de autenticação no site público.
- O progresso dos jogos é local, não um sistema de monitoramento de visitantes.
- Uma URL desconhecida não constitui proteção de acesso.
- Se uma edição for hospedada futuramente, todas as páginas, mídias e rotas alternativas devem ficar protegidas por autenticação e autorização verificadas.

## ✦ Publicação

O projeto é compatível com hospedagem estática, incluindo GitHub Pages.

Endereço previsto quando Pages estiver habilitado: [ykauttiz.github.io/ana-clara](https://ykauttiz.github.io/ana-clara/). O estado do deployment precisa ser conferido nas configurações do GitHub.

Para publicar:

1. Abra **Settings → Pages** no repositório.
2. Selecione **Deploy from a branch**.
3. Selecione `main` e a pasta `/ (root)`.
4. Salve e confira o deployment.
5. Teste os três ambientes pelo endereço publicado.

Publique somente os arquivos da demonstração pública.

## ✦ Evolução do projeto

### Implementado no código atual

- [x] Capa cinematográfica e ilustração vetorial
- [x] Arcade com 16 minijogos
- [x] Pesquisa, filtros e progresso local
- [x] Tema claro e noturno no arcade
- [x] Leitor local de edições compatíveis
- [x] Atlas Celeste com constelação e qualidade adaptativa
- [x] Controle de redução de movimento
- [x] Documentação editorial e banner próprio

### Roadmap — propostas, não recursos entregues

- [ ] Testes automatizados de regressão para todos os jogos
- [ ] Pipeline de integração contínua e verificação de links
- [ ] Auditoria de acessibilidade com tecnologias assistivas
- [ ] Medição de Core Web Vitals e desempenho em celulares reais
- [ ] Novos cenários ilustrados e animações narrativas
- [ ] Avaliação de 3D real com fallback leve
- [ ] Organização de CSS e JavaScript compartilhados
- [ ] Hospedagem autenticada de edições privadas, fora da publicação pública

### Histórico

A evolução pode ser acompanhada no [histórico de commits](https://github.com/ykauttiz/ana-clara/commits/main/).

## ✦ Contribuição

Para propor melhorias, utilize uma branch dedicada, mantenha o escopo claro e revise a experiência em dispositivos móveis. Dê preferência a componentes reutilizáveis, animações que respeitem as preferências de movimento e alterações que não exijam dependências sem justificativa.

Relate problemas por meio das [Issues do projeto](https://github.com/ykauttiz/ana-clara/issues), sem incluir dados pessoais, arquivos de edições privadas ou capturas que revelem informações particulares.

**Licenciamento:** não foi identificado um arquivo LICENSE na revisão. A disponibilidade pública do código não implica licença de redistribuição ou reutilização irrestrita. Consulte o mantenedor antes de reutilizar ou redistribuir materiais.

## ✦ Referências técnicas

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
