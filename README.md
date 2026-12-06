<img src="assets/volume5/book1.webp" alt="Capa ilustrada de Entre páginas" width="180">

# Entre páginas — Rosa & Papel

Uma pequena biblioteca interativa em português. Na capa, abra a carta e leia seis páginas. Depois, escolha entre 36 perguntas, desafios e ideias de encontros. Na enseada, sete janelas acesas guiam um barco até o cais. No Arcade, cada jogo concluído deixa uma marca no livro. No Atlas, seis estrelas desenham a constelação da primeira noite em Anápolis.

**[Abrir o presente](https://ykauttiz.github.io/ana-clara/)** · [Catálogo dos 16 jogos](docs/guide.md) · [Atlas celeste](https://ykauttiz.github.io/ana-clara/atlas.html)

<img src="docs/capa.png" alt="Capa da edição em uma tela de celular" width="240"> <img src="docs/atlas.png" alt="Seis estrelas conectadas no Atlas em uma tela de celular" width="240">

## Volume VI · Dias de guardar

Na capa, **[Valendo um sorvete?](https://ykauttiz.github.io/ana-clara/#race-title)** é uma partida de matemática em cinco rodadas no mesmo aparelho. Cada participante tem uma tentativa por rodada. A trilha registra os acertos e o placar aceita empate.

O leitor permite escolher fotos e vídeos da sessão. Edições com datas ou perguntas também ganham uma linha do tempo e um jogo de memória sobre a história. O Atlas inclui seis pontos luminosos em órbita durante o voo.

## Volume V · A época das cartas

A capa de linho se abre em perspectiva. No celular, deslize a folha para virar. No computador, use as setas ou o seletor de página. O leitor oferece letra de forma e manuscrita, tamanho maior e tema noturno. A fonte [Caveat](assets/fonts/caveat-OFL.txt) acompanha o site.

No **Piano de estrelas**, repita quatro sequências de luzes ou toque livremente com os números de 1 a 5. O som é opcional. A **[Travessia das lanternas](https://ykauttiz.github.io/ana-clara/arcade.html#g15)** permite tocar na faixa de água para mover o barco. Alinhe-o com a luz antes de avançar a onda. Os modos por turno e em movimento compartilham o mesmo percurso.

<img src="docs/travessia.png" alt="Barco na enseada com farol e seis luzes para recolher" width="280">

## Olha o céu comigo?

A capa alterna entre o caderno, a flor e o bilhete. Em **Abrir a carta**, escolha **Ler o primeiro capítulo** para abrir a edição pública. Arquivos de edições pessoais continuam separados.

O curta de 12 segundos usa a mesma projeção em perspectiva do Atlas, com uma trilha instrumental original. No Atlas, escolha **Voar entre as estrelas** ou descubra os seis pontos para iniciar o voo. A pausa e a preferência de movimento reduzido mantêm a figura fixa. O desenho é simbólico.

As composições do Canva e os 16 [ícones Lucide](assets/icons/LICENSE) são servidos localmente. O vídeo usa MP4 ou WebM conforme o navegador. Consulte o [guia](docs/guide.md) para os comandos de leitura e jogos.

## Explorar

- **Entre nós** — três montes de doze cartas, embaralhados sem repetição até o fim de cada rodada. As respostas ficam na conversa de vocês.
- **Edição pessoal** — selecione um arquivo local na capa. Vire as páginas com as setas, amplie a letra ou pressione Escape para fechar.

- **Arcade** — encontre um jogo por nome ou categoria. Visite História, Álbum e Jardim para reunir os selos da Trilha do leitor.
- **Atlas celeste** — descubra as estrelas com toque, mouse ou teclado. O coração é uma ilustração simbólica inspirada em Anápolis. O progresso fica no navegador.
- **Leitor local** — abra uma edição JSON ou um livro HTML compatível com título e páginas de texto. O conteúdo fica na memória da aba. O [guia](docs/guide.md#leitor-de-edições) inclui um exemplo e instruções para edições antigas.
- **Aparência** — alterne entre papel e noite e ajuste o movimento. As fontes Fraunces e Inter são servidas localmente. As licenças acompanham os arquivos em [assets/fonts](assets/fonts).

## Executar e verificar

Abra a capa diretamente ou execute `python -m http.server 8000` na pasta do projeto e acesse `http://localhost:8000`. O site usa HTML, CSS e JavaScript nativos.

Com Node.js 20+ e Python no PATH, execute na raiz do projeto:

```sh
npm ci
npm run check
npm test
npx playwright install --with-deps
npm run test:browser
```

O CI roda os testes de interface em Chromium, Firefox e WebKit e guarda capturas e relatórios de acessibilidade como artefatos. Os cenários incluem conclusão dos jogos, recarga, preferências, leitura local e navegação por teclado.

## Manutenção

Os [tokens visuais](styles/tokens.css) definem a paleta e as fontes. A [configuração do Atlas](scripts/atlas/config.js) reúne a narrativa, as posições e as conexões. Preserve a ordem das estrelas ao ajustar o desenho para manter o progresso das edições existentes.

Consulte [arquitetura](docs/architecture.md), [engenharia](docs/engineering.md), [decisões de pesquisa](docs/research.md) e [resultados da auditoria](docs/audit.md). A demonstração é pública. Mantenha edições pessoais, fotos e conversas fora do Git. A licença geral do projeto ainda não foi definida.
