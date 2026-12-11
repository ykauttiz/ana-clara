# Arquitetura e manutenção

[README](../README.md) · [Engenharia](engineering.md) · [Guia](guide.md)

## Responsabilidades

- `styles/tokens.css`: fontes locais, temas e escalas visuais.
- `styles/base.css`: ordem de camadas, reset, tipografia e acessibilidade.
- `styles/components.css`: navegação, controles, cartões e superfícies compartilhadas.
- `styles/{home,arcade,atlas}.css`: apenas layouts e interações de cada ambiente.
- `scripts/shared/`: armazenamento, regras puras, preferências de aparência.
- `scripts/home/`: capa, leitor e desafio de luzes.
- `scripts/arcade/`: navegação, 15 jogos convencionais e travessia.
- `scripts/atlas/`: constelação e renderização Canvas.

As páginas HTML permanecem na raiz para preservar URLs e GitHub Pages. Scripts clássicos são carregados em ordem explícita, sem bundler; o núcleo vem antes de seus consumidores. Uma futura migração a ES modules exigiria revisar a abertura via file://.

## Como modificar

1. Identifique o ambiente e altere a folha ou script correspondente.
2. Se a mudança é comum a todos, altere o token em `tokens.css`, o componente em `components.css` ou o núcleo compartilhado.
3. Rode `npm run check` e `npm test` com Node.js 20+.
4. Teste o navegador e verifique o resultado do CI antes da integração.

## Referências

- [Organização do CSS — MDN](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Organizing)
- [Módulos JavaScript — MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)
- [CI para Node.js — GitHub](https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs)

Nenhuma edição particular deve entrar no repositório público.

## Movimento compartilhado

`styles/base.css` aplica a redução de movimento e `scripts/shared/motion.js` controla a preferência global, a perspectiva da capa e as partículas de conquista. Os ambientes preservam suas animações específicas, sem dependências de runtime. A travessia começa por turnos e oferece modo em movimento conforme a preferência de acessibilidade.

## Auditoria de compatibilidade

O CI usa Chromium, Firefox e WebKit, com capturas e relatórios axe. A preferência global cancela também animações programáticas ativas; o modo local do Atlas não pode contradizê-la. A Travessia reinicia o estado sem criar outro controlador.

## Constelação simbólica de Anápolis

`scripts/atlas/config.js` define os textos, seis estrelas e conexões. O controlador cria botões acessíveis e linhas SVG independentes do canvas decorativo. A chave `atlas-celeste-v2:anapolis-first-night` preserva as descobertas dessa edição por índice; as preferências gráficas da edição anterior são reaproveitadas. As linhas aparecem quando as duas pontas são descobertas. A revelação final não se repete ao recarregar e é instantânea com movimento reduzido. A constelação é artística, não um mapa astronômico.
