# Arquitetura e manutenção

[README](../README.md) · [Engenharia](engineering.md) · [Guia](guide.md)

## Responsabilidades

- `styles/base.css`: única fonte de tokens visuais, temas, controles, tipografia e componentes compartilhados.
- `styles/{home,arcade,atlas}.css`: apenas layouts e interações de cada ambiente.
- `scripts/shared/`: armazenamento, regras puras, preferências de aparência.
- `scripts/home/`: capa, leitor e desafio de luzes.
- `scripts/arcade/`: navegação, 15 jogos convencionais e travessia.
- `scripts/atlas/`: constelação e renderização Canvas.

As páginas HTML permanecem na raiz para preservar URLs e GitHub Pages. Scripts clássicos são carregados em ordem explícita, sem bundler; o núcleo vem antes de seus consumidores. Uma futura migração a ES modules exigiria revisar a abertura via file://.

## Como modificar

1. Identifique o ambiente e altere a folha ou script correspondente.
2. Se a mudança é comum a todos, altere somente o componente em base.css ou o núcleo compartilhado.
3. Rode `npm run check` e `npm test` com Node.js 20+.
4. Teste o navegador e verifique o resultado do CI antes da integração.

## Referências

- [Organização do CSS — MDN](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Organizing)
- [Módulos JavaScript — MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)
- [CI para Node.js — GitHub](https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs)

Nenhuma edição particular deve entrar no repositório público.

## Movimento compartilhado

`styles/base.css` define os efeitos comuns e `scripts/shared/motion.js` controla a preferência global, barra de leitura, partículas temporárias e revelação de cartões. Os ambientes preservam suas animações específicas, sem dependências de runtime. A travessia inicia por turnos e permite ativar movimento quando a preferência de acessibilidade permite.

## Auditoria de compatibilidade

O CI usa matriz Chromium/Firefox/WebKit, com capturas e relatórios axe. A preferência global cancela também animações programáticas ativas; o modo local do Atlas não pode contradizê-la. A travessia reinicia seu próprio estado sem acumular controladores. Referências: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Playwright Browsers](https://playwright.dev/docs/browsers), [web.dev animations](https://web.dev/articles/animations-guide).

## Constelação simbólica de Anápolis

`config.js` contém metadados, seis pontos e conexões. O controlador cria botões acessíveis e linhas SVG independentes do canvas decorativo. A chave `atlas-celeste-v2:anapolis-first-night` evita misturar descobertas da edição anterior; as preferências gráficas antigas são reaproveitadas. A constelação é artística, não um mapa astronômico.

A configuração é a fonte dos textos exibidos, inclusive localização e coordenadas de referência da cidade. A conclusão é anunciada pelo status acessível e recebe uma transição breve apenas quando a última estrela é descoberta; o efeito é cancelado ao reduzir o movimento ou reiniciar.
