# Guia de exploração

[← Voltar ao README](../README.md) · [Guia de uso](guide.md) · [Engenharia](engineering.md)

Instruções para explorar a demonstração pública, entender a biblioteca de jogos e trabalhar com edições locais. As rotas indicadas são interativas quando abertas pelo servidor do site.

## Catálogo de jogos

### Arcade — 16 minijogos

| # | Jogo | Mecânica |
| ---: | --- | --- |
| 01 | [Entre as páginas](../arcade.html#g0) | Quiz de três perguntas sobre o observatório |
| 02 | [Pares de impressão](../arcade.html#g1) | Encontre os três pares de cartas |
| 03 | [Gravura partida](../arcade.html#g2) | Recomponha os quadrantes de uma ilustração |
| 04 | [Trilha do leitor](../arcade.html#g3) | Visite História, Álbum e Jardim |
| 05 | [Constelação](../arcade.html#g4) | Conecte estrelas na sequência indicada |
| 06 | [Luz fugidia](../arcade.html#g5) | Encontre a janela iluminada |
| 07 | [Palavra na margem](../arcade.html#g6) | Localize uma palavra escondida |
| 08 | [O que é, o que é?](../arcade.html#g7) | Descubra um objeto por pistas |
| 09 | [Labirinto do cais](../arcade.html#g8) | Navegue pelo labirinto até o farol |
| 10 | [Entrega no bosque](../arcade.html#g9) | Recolha uma carta e chegue à casa |
| 11 | [Jardim de tinta](../arcade.html#g10) | Organize as etapas de cultivo |
| 12 | [Pulso do farol](../arcade.html#g11) | Desafio de ritmo e intervalos |
| 13 | [Páginas soltas](../arcade.html#g12) | Ordene os capítulos da expedição |
| 14 | [Trinca de tipos](../arcade.html#g13) | Alinhe símbolos por trocas adjacentes |
| 15 | [Sessão da meia-noite](../arcade.html#g14) | Pequena narrativa de escolhas |
| 16 | [Travessia das lanternas](../arcade.html#g15) | Navegue em três faixas e recolha seis luzes |

### Além do arcade

| Experiência | Objetivo |
| --- | --- |
| Luzes da enseada | Encontrar sete janelas acesas na capa |
| Atlas Celeste | Descobrir seis estrelas, em qualquer ordem, e completar a constelação |

Os 16 jogos são contabilizados no progresso do arcade. Os dois desafios adicionais possuem escopos separados; a constelação do Atlas não aumenta o contador do arcade.

## Leitor de edições

O botão **Abrir meu livro** permite selecionar uma edição HTML compatível que já esteja no dispositivo. O leitor verifica o tamanho do arquivo (até 10.000.000 bytes) e procura o marcador `entre-paginas-v1`. Esses critérios são verificações de formato, não uma autenticação de origem.

O documento é renderizado em um iframe com sandbox, sem permissão de mesma origem. A política de conteúdo é inserida antes do HTML importado, sem análise prévia do documento no DOM da página principal. A política restringe vários tipos de recursos externos, mas não garante proteção absoluta contra navegação ou código malicioso. A edição não é enviada ao repositório pelo leitor.

- Abra somente edições de procedência confiável.
- Fechar o leitor descarta o documento carregado.
- O leitor público não oferece persistência das conquistas da edição importada.
- Para conservar o progresso de uma edição, abra o HTML diretamente em um navegador que permita o armazenamento local.
- O iframe não é uma garantia absoluta contra HTML malicioso.

## Aparência

O controle Tema noturno/Tema claro está disponível em todas as páginas públicas. A escolha é preservada entre rotas no mesmo navegador quando o armazenamento está disponível. O estilo interno de edições importadas não é alterado pelo leitor.

## Persistência

| Chave de armazenamento | Conteúdo |
| --- | --- |
| `entre-paginas-arcade-v2` | Jogos concluídos, paradas visitadas e tema |
| `atlas-celeste-v1` | Estrelas descobertas, qualidade e preferência de movimento |
| `observatorio-reduced` | Preferência de efeitos da capa |

As páginas tratam falhas de acesso ao armazenamento. O progresso depende do navegador, da origem e do dispositivo; não existe sincronização entre contas. A opção de limpar progresso no arcade não apaga automaticamente o Atlas ou o progresso de uma edição pessoal.

## Publicação

O projeto é compatível com hospedagem estática, incluindo GitHub Pages.

Endereço previsto quando Pages estiver habilitado: [ykauttiz.github.io/ana-clara](https://ykauttiz.github.io/ana-clara/). O estado do deployment precisa ser conferido nas configurações do GitHub.

Para publicar:

1. Abra **Settings → Pages** no repositório.
2. Selecione **Deploy from a branch**.
3. Selecione `main` e a pasta `/ (root)`.
4. Salve e confira o deployment.
5. Teste os três ambientes pelo endereço publicado.

Publique somente os arquivos da demonstração pública.
