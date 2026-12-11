# Auditoria da edição de novembro

A revisão partiu de `ef0bcb9`. O [PR #9](https://github.com/ykauttiz/ana-clara/pull/9) reuniu o redesign do #6 e a narrativa do #8. Sete arquivos exigiram conciliação. O identificador da edição e a ordem das seis estrelas foram preservados para manter as descobertas existentes.

| Prioridade | Achado e correção | Evidência |
| --- | --- | --- |
| P1 | O leitor executava HTML local identificado por uma sequência de texto. A edição JSON versionada agora passa por validação de tamanho e estrutura e é renderizada com textContent. | Testes de leitura válida, HTML rejeitado, cancelamento e marcação apresentada como texto. |
| P2 | Abrir a rota de um jogo era insuficiente para comprovar a vitória. | 38 cenários por navegador. O Arcade inclui o percurso até a vitória nos 16 títulos. |
| P2 | Havia duas entradas equivalentes para as luzes na capa. | A segunda entrada leva diretamente ao Atlas. |
| P3 | As ferramentas de teste eram instaladas a cada execução sem lockfile. | Dependências de desenvolvimento fixadas e instalação pelo npm ci. |

## Validação

[Execução do GitHub Actions no commit da consolidação](https://github.com/ykauttiz/ana-clara/actions/runs/46191337708). Os quatro jobs passaram, incluindo Chromium, Firefox e WebKit. A suíte Node tem 43 testes. As capturas no README vieram de Chromium a 390 × 844 px. O axe avaliou as três páginas nos dois temas, em duas larguras. Os testes de layout cobrem sete larguras entre 320 e 1440 px.

## Capa em laboratório

Uma execução móvel do Lighthouse 12.8.2 por versão, em servidor HTTP local, no mesmo ambiente. Os números servem para comparação pontual. O INP de visitantes reais permanece sem medição.

| Indicador | Antes | Depois |
| --- | ---: | ---: |
| Desempenho | 100 | 99 |
| Acessibilidade automatizada | 100 | 100 |
| Boas práticas | 100 | 100 |
| SEO | 100 | 100 |
| LCP | 1,2 s | 1,9 s |
| CLS | 0 | 0 |

O LCP aumentou 0,7 s nessa amostra após a mudança visual. Para novos ajustes na capa, use 2,5 s como limite inicial de laboratório e repita as medições antes de atribuir a diferença a um recurso específico.
