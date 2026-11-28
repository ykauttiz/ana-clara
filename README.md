<div align="center">

<img src="assets/book-cover.svg" alt="Entre páginas — capa de livro em rosa, flores e envelope" width="320">

# Entre páginas · Observatório

**Uma experiência digital para explorar, jogar e descobrir.**

Um universo ilustrado em que pequenas histórias, jogos de navegador e animações cinematográficas compartilham a mesma identidade visual.

[Explorar experiências](#experiências) · [Começar agora](#começar-agora) · [Documentação](#documentação) · [Reportar problema](https://github.com/ykauttiz/ana-clara/issues/new)

<img src="https://img.shields.io/badge/HTML5-F6D1AD?style=flat-square&amp;logo=html5&amp;logoColor=111727" alt="HTML5"> <img src="https://img.shields.io/badge/CSS3-B9C5E0?style=flat-square&amp;logo=css&amp;logoColor=111727" alt="CSS3"> <img src="https://img.shields.io/badge/JavaScript-E9B3AA?style=flat-square&amp;logo=javascript&amp;logoColor=111727" alt="JavaScript"> <img src="https://img.shields.io/badge/Canvas_2D-54445D?style=flat-square" alt="Canvas 2D"> <img src="https://img.shields.io/badge/Runtime-sem_dependências-29354D?style=flat-square" alt="Runtime sem dependências">

<sub>Creative development · Design editorial · Interação local · Idealização: <a href="https://github.com/ykauttiz">Kauê Igor — ykauttiz</a></sub>

</div>

---

## Visão geral

**Edição de engenharia 2.0** — a experiência pública agora possui ativos separados por ambiente, funções compartilhadas e verificações de desenvolvimento, preservando a identidade editorial e a biblioteca de jogos.

Entre páginas é uma aplicação web estática, criada para reunir uma narrativa visual e desafios interativos sem exigir uma conta, um backend ou uma etapa de compilação para a demonstração pública. A estética parte de uma enseada noturna: um farol, cartas, estrelas e páginas de um livro ilustrado.

<div align="center">

| **16** | **2** | **6** | **3** |
| :---: | :---: | :---: | :---: |
| Minijogos no arcade | Desafios adicionais | Estrelas no Atlas | Modos gráficos |

</div>

> [!NOTE]
> Esta é a documentação da demonstração pública. Edições particulares são distribuídas separadamente e não devem ser adicionadas ao repositório.

## Experiências

<table>
<tr>
<td width="43%" align="center"><img src="assets/book-cover.svg" width="290" alt="Capa editorial em rosa e papel."></td>
<td valign="middle">
<strong>01 / OBSERVATÓRIO</strong>
<h3>O começo da expedição</h3>
Uma abertura editorial com partículas, farol animado, efeitos de profundidade, transições e um desafio de sete luzes. A capa também dá acesso ao leitor de edições locais.
<br><br>
<a href="index.html">Ver implementação →</a>
</td>
</tr>
<tr>
<td width="43%"><img src="assets/atlas-paper.svg" alt="Ilustração vetorial do Atlas Celeste."></td>
<td valign="middle">
<strong>02 / ATLAS CELESTE</strong>
<h3>Um céu de descobertas</h3>
Seis estrelas interativas, constelação construída ao explorar, renderização procedural em Canvas 2D, até 110 partículas e três modos gráficos. O movimento pode ser reduzido ou pausado.
<br><br>
<a href="atlas.html">Ver implementação →</a>
</td>
</tr>
<tr>
<td width="43%"><img src="assets/arcade-paper.svg" alt="Ilustração de cartas e peças de jogos."></td>
<td valign="middle">
<strong>03 / ARCADE</strong>
<h3>Pequenas aventuras</h3>
Dezesseis jogos, busca por nome, filtros, conquistas locais e tema noturno. Explore quebra-cabeças, labirintos, memória, ritmo, narrativa e uma travessia de barco.
<br><br>
<a href="arcade.html">Ver implementação →</a>
</td>
</tr>
</table>

<sub>As artes são ilustrações vetoriais próprias, não capturas de tela. Os links de implementação abrem o código no GitHub.</sub>

### Biblioteca de jogos

<details>
<summary><strong>Ver todos os 16 jogos do arcade</strong></summary>

| # | Jogo | Mecânica |
| --: | --- | --- |
| 01 | Entre as páginas | Quiz |
| 02 | Pares de impressão | Memória |
| 03 | Gravura partida | Quebra-cabeça |
| 04 | Trilha do leitor | Exploração |
| 05 | Constelação | Sequência |
| 06 | Luz fugidia | Atenção |
| 07 | Palavra na margem | Caça-palavras |
| 08 | O que é, o que é? | Adivinhação |
| 09 | Labirinto do cais | Navegação |
| 10 | Entrega no bosque | Aventura |
| 11 | Jardim de tinta | Ordenação |
| 12 | Pulso do farol | Ritmo |
| 13 | Páginas soltas | Cronologia |
| 14 | Trinca de tipos | Combinação |
| 15 | Sessão da meia-noite | Narrativa de escolhas |
| 16 | Travessia das lanternas | Navegação em faixas |

[Leia as regras e consulte as rotas dos jogos →](docs/guide.md#catálogo-de-jogos)

</details>

Além do arcade, **Luzes da enseada** e **Atlas Celeste** são desafios independentes, com seus próprios objetivos.

## Começar agora

Não é necessário instalar pacotes JavaScript. Para executar, utilize Git, um navegador atualizado e, opcionalmente, Python para servir os arquivos via HTTP.

**1. Clone o projeto.**

```bash
git clone https://github.com/ykauttiz/ana-clara.git
cd ana-clara
```

**2. Inicie um servidor local.**

Windows:

```powershell
py -m http.server 8000
```

Linux e macOS:

```bash
python3 -m http.server 8000
```

**3. Abra uma experiência no navegador.**

| Ambiente | URL local |
| --- | --- |
| Observatório | [localhost:8000](http://localhost:8000/) |
| Arcade | [localhost:8000/arcade.html](http://localhost:8000/arcade.html) |
| Atlas Celeste | [localhost:8000/atlas.html](http://localhost:8000/atlas.html) |

Também é possível abrir `index.html` diretamente; o servidor HTTP é preferível para testes de navegação e armazenamento.

<details>
<summary><strong>Publicação estática e GitHub Pages</strong></summary>

O projeto é compatível com hospedagem estática. O endereço previsto quando o Pages estiver configurado é [ykauttiz.github.io/ana-clara](https://ykauttiz.github.io/ana-clara/). A disponibilidade desse endereço não foi confirmada nesta revisão.

Consulte [o guia de publicação](docs/guide.md#publicação). Não publique edições pessoais por esse caminho.

</details>

## Direção visual — Rosa & papel

A capa, as cartas do arcade, o mapa celeste e o jardim foram redesenhados em SVG e estão disponíveis em `assets/`. As quatro ilustrações são servidas localmente, sem dependências externas. A capa utiliza carregamento prioritário e os cartões usam carregamento sob demanda. A experiência pública mantém o conteúdo pessoal separado.

A interface pública utiliza uma camada editorial compartilhada (`styles/base.css`) em creme, rosa antigo e vinho. Os ambientes preservam as mecânicas originais, com tipografia serifada, superfícies discretas, navegação responsiva e efeitos contidos. O tema claro e noturno é compartilhado por todas as páginas e preservado ao navegar.

| Elemento | Token |
| --- | --- |
| Papel | `#FFF8F5` |
| Tinta | `#442D38` |
| Rosa de destaque | `#A43E60` |
| Rosa suave | `#F7E7E9` |
| Noite | `#261D25` |

Referências: [Obys Design Books](https://tympanus.net/codrops/2026/01/12/obys-design-books-turning-a-reading-list-into-a-tactile-web-library/), [MERSI](https://tympanus.net/codrops/2026/07/27/between-print-and-digital-the-making-of-mersis-website/) e [movimento acessível](https://web.dev/learn/accessibility/motion). A direção visual é uma interpretação própria. Edições particulares permanecem fora do Git.

### Consistência visual

Todas as rotas públicas utilizam o mesmo cabeçalho, navegação, rodapé, tipografia, superfícies, botões, indicadores de foco e espaçamentos. O tema é armazenado na chave `entre-paginas-appearance-v1`; os jogos mantêm o progresso em chave separada. A cena do Atlas conserva o fundo celeste como parte da ilustração, não como um tema de interface diferente. O leitor hospeda a edição local em um iframe isolado, sem modificar o estilo interno do arquivo importado.

## Movimento editorial

A edição utiliza moldura de livro, selo ilustrado, barra de leitura, entrada escalonada, cartões animados, partículas breves em interações, celebração de conquistas, perspectiva suave no desktop e órbitas no Atlas. O controle de efeitos é global e persistente, respeita o sistema operacional e não condiciona a navegação. Os efeitos são decorativos e não substituem mensagens de estado.

## Edição editorial · A primeira noite

O Atlas apresenta uma constelação simbólica de Anápolis, Goiás: seis estrelas formam um coração que se revela por etapas. Não é uma reconstrução astronômica. A configuração central fica em `scripts/atlas/config.js` e inclui título, subtítulo, localização, coordenadas de referência da cidade (16.328° S · 48.953° W), descrição, estrelas, conexões e mensagem final. As linhas são reveladas progressivamente e a conclusão tem uma transição opcional; o progresso tem chave própria, independente do mapa anterior, e as preferências gráficas são reaproveitadas. A capa, os jogos e o Atlas utilizam uma paleta editorial mais neutra, superfícies com menos contornos e filtros de categoria no Arcade.

[Abrir site](https://ykauttiz.github.io/ana-clara/) · [Constelação](https://ykauttiz.github.io/ana-clara/atlas.html)

## Engenharia

### Organização do código

A aplicação carrega uma folha comum (`styles/base.css`) e uma folha específica por página. Os scripts ficam em diretórios por responsabilidade. O código continua usando scripts clássicos com ordem explícita para preservar a execução direta por arquivo local; não é uma migração para ES modules. Quatro testes estruturais verificam os links locais, as folhas de estilo, a ordem do núcleo e a ausência de scripts/estilos antigos na raiz.


```mermaid
flowchart LR
    A["Observatório"] --> B["Arcade"]
    A --> C["Atlas Celeste"]
    A --> D["Leitor local"]
    B --> E["15 jogos + travessia"]
    A --> I["core.js"]
    B --> I
    C --> I
    I --> F["localStorage"]
    C --> G["Canvas 2D"]
    D --> H["iframe sandbox"]
```

| Camada | Tecnologia / responsabilidade |
| --- | --- |
| Interface | HTML semântico, CSS responsivo e fontes de sistema |
| Movimento | CSS keyframes, transforms, Web Animations e View Transition API |
| Cena procedural | Canvas 2D, requestAnimationFrame, ResizeObserver |
| Interação | JavaScript nativo, botões e rotas por fragmento |
| Núcleo compartilhado | core.js: armazenamento seguro contra falhas, busca, validação de IDs e regras de grade |
| Estado | localStorage para preferências e conquistas não sensíveis |
| Leitor | iframe isolado, restrições de recursos e verificação de formato |

O Atlas adapta sua quantidade de partículas e resolução de renderização. A cena interrompe o loop quando sai da área visível, a aba fica oculta ou a redução de movimento está ativada. APIs opcionais possuem caminhos alternativos quando não estão disponíveis.

<details>
<summary><strong>Estrutura dos principais arquivos</strong></summary>

```text
ana-clara/
├── index.html, arcade.html, atlas.html
├── assets/                 # Ilustrações SVG
├── enseada.svg              # Gravura usada pelo quebra-cabeça
├── styles/
│   ├── base.css            # Tokens, cabeçalho, rodapé, controles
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

</details>

[Detalhes de arquitetura, movimento, paleta, desempenho e testes →](docs/engineering.md)

## Desenvolvimento e testes

A revisão de estabilidade acrescenta testes de navegação, tema, responsividade, leitor local, persistência, travessia e Atlas em Chromium com Playwright. Para rodar localmente (Python e Node disponíveis): `npm install --no-save --package-lock=false @playwright/test@1.56.1 @axe-core/playwright@4.10.2`, `npx playwright install chromium firefox webkit` e `npm run test:browser`. Consulte o CI para resultados. A edição pública não exige dependências de runtime.

A aplicação continua sem dependências JavaScript de runtime. Node.js 20+ é necessário apenas para executar as verificações de desenvolvimento; não é preciso instalar pacotes.

```bash
npm run check
npm test
```

Os testes unitários cobrem oito cenários: armazenamento indisponível e JSON inválido, persistência, IDs, busca sem acentos, troca de luz, movimento em grade, adjacência e orçamento gráfico. Além disso, 15 testes de conclusão exercitam todos os jogos convencionais em um DOM simulado; a travessia em tempo real ainda necessita de teste de navegador. O GitHub Actions executa os dois comandos em pushes para `main` e pull requests. Consulte [Quality checks](https://github.com/ykauttiz/ana-clara/actions/workflows/quality.yml) para resultados reais.

### Mudanças de engenharia

- CSS e JavaScript separados do HTML nas três páginas.
- Núcleo compartilhado sem dependências e proteção contra falhas de armazenamento.
- Seleção de luz sem repetição imediata e movimentação em grade sem atravessar bordas.
- Caça-palavras aceita seleção em ambas as direções.
- Preservação de foco em controles durante a reconstrução de jogos.
- Preferência de redução de movimento do sistema tem prioridade.
- Leitor cancela seleções antigas e inclui política de conteúdo antes do HTML importado.
- Cenas da capa pausadas fora da tela e quando a aba fica oculta.

A refatoração não implica cobertura de testes E2E de todos os jogos. O leitor continua destinado exclusivamente a edições confiáveis.

## Documentação

[Mapa da arquitetura e guia de manutenção](docs/architecture.md)

| Guia | Conteúdo |
| --- | --- |
| [Guia de exploração](docs/guide.md) | Catálogo completo, controles, leitor local, persistência e publicação |
| [Manual de engenharia](docs/engineering.md) | Design, animações, arquitetura, acessibilidade, validação e segurança |
| [Histórico de alterações](https://github.com/ykauttiz/ana-clara/commits/main/) | Evolução rastreável do código |
| [Issues](https://github.com/ykauttiz/ana-clara/issues) | Problemas e propostas técnicas |

## Qualidade e privacidade

A auditoria de compatibilidade executa Chromium, Firefox e WebKit em jobs separados. Capturas de tela em 390 e 1440 px nos dois temas e relatórios axe são gerados como artefatos do CI; achados graves/críticos bloqueiam a verificação. Consulte o resultado efetivo no workflow. Isso não substitui testes em aparelhos físicos ou auditoria manual WCAG.

> [!IMPORTANT]
> O repositório é público e não possui autenticação de visitantes. Não envie conversas, fotografias particulares, credenciais ou edições pessoais ao Git. O leitor local deve receber apenas HTML de origem confiável; seu isolamento não é garantia absoluta contra documentos maliciosos.

A implementação contempla navegação por teclado em componentes principais, controles por toque, redução de movimento, armazenamento com tratamento de falhas e layouts responsivos. A conformidade WCAG integral e as métricas de desempenho ainda precisam de auditoria.

| Verificação | Situação documentada |
| --- | --- |
| Sintaxe dos scripts da aplicação | Verificação de compilação JavaScript realizada durante a refatoração |
| Núcleo compartilhado | 8 casos executados em ambiente JavaScript |
| Jogos convencionais | 15 fluxos de conclusão executados em DOM simulado |
| CI | Workflow configurado; consultar o resultado real |
| Catálogo de jogos | Conferido com o código |
| Testes E2E dos ambientes | 12 cenários aprovados anteriormente em Chromium; matriz ampliada nesta revisão |
| Publicação online | Não confirmada nesta revisão |
| Métricas reais em aparelhos físicos | Pendentes |

## Roadmap

- [x] Capa cinematográfica, leitor local e desafio de luzes
- [x] Arcade com 16 jogos, busca, conquistas e tema noturno
- [x] Atlas Celeste e qualidade gráfica adaptativa
- [x] Identidade visual e documentação modular
- [x] Refatoração de ativos e núcleo compartilhado
- [ ] Suíte de regressão automatizada para todos os jogos
- [x] CI de sintaxe e testes unitários configurado
- [x] Verificação automatizada de referências locais
- [ ] Auditoria manual de acessibilidade e Core Web Vitals
- [ ] Novos cenários ilustrados e experiências de movimento
- [ ] Avaliação de 3D real com fallback leve

O roadmap contém propostas, não promessas de funcionalidades já disponíveis.

## Contribuição

Ao sugerir melhorias, utilize uma branch dedicada, mantenha as alterações pequenas e verificáveis e descreva como testar. Não inclua informações pessoais em issues, pull requests, exemplos, screenshots ou logs.

**Licença:** não foi identificado um arquivo LICENSE na auditoria anterior. A visibilidade pública do código não significa autorização irrestrita de reutilização; consulte o mantenedor.

## Referências de documentação

Esta estrutura foi elaborada a partir de práticas de documentação do [GitHub](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes), da curadoria [Awesome README](https://github.com/matiassingers/awesome-readme) e da organização visual de [Excalidraw](https://github.com/excalidraw/excalidraw), [React Three Fiber](https://github.com/pmndrs/react-three-fiber) e [Animate.css](https://github.com/animate-css/animate.css). As referências técnicas de implementação estão no [manual de engenharia](docs/engineering.md#referências-técnicas).

---

<div align="center">

✦

**Cada página, uma descoberta.**

Idealizado por <a href="https://github.com/ykauttiz"><strong>Kauê Igor</strong></a> · Entre páginas

[Voltar ao início](#entre-páginas--observatório)

</div>
