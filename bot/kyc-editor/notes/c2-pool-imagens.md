# C2 — pool de imagens candidatas (Wikimedia Commons)

Data: 2026-09-26 (UTC). Escopo: os **6 blocos novos** do redesenho do Campo 2 (14 blocos) — `controle-de-fluxo`, `strings-e-texto`, `funcoes`, `arquivos-e-io`, `iteradores-e-geradores`, `projeto-python`. Curadoria: sem build, sem commit; só os dois arquivos deste pool em `bot/kyc-editor/notes/`.

## Régua usada

- Fonte única: Wikimedia Commons. **Só domínio público (`Public domain`) ou `CC0`**; CC BY, CC BY-SA, GFDL, LGPL, GPL, "No restrictions" e "Copyrighted free use" ficaram fora.
- Só objeto, diagrama, planta, impresso e máquina. **Zero gente** (nem retrato, nem pessoa em cena); a conferência foi feita com folha de contato + visão, uma por bloco.
- `thumburl` é sempre a URL devolvida pela API (`action=query`, `prop=imageinfo`, `iiurlwidth=960`), nunca montada à mão. Arquivo menor que a largura pedida volta como URL ORIGINAL: aí pedi `iiurlwidth=500` para obter um caminho `/thumb/` de verdade. Em nenhum caso o caminho foi escrito à mão.
- User-Agent `know-your-cs/1.0 (edu)`; chamadas seriais com pausa ≥ 6s. O Commons devolveu 429 duas vezes durante a colheita (trânsito por IP): esperei 30–60s e retomei, tudo rechecado depois. O limite maior é o de download de arquivo ORIGINAL (arquivo menor que 960px), que responde 429 mesmo para um arquivo só; por isso as candidatas pequenas ficaram de fora do pool verificado (lista em "não verificadas").
- Cada `thumburl` do pool foi conferida com `curl -I` e o status está na coluna `http`.

## Como usar

`inline` entra no verbete (exibição inteira, `object-contain`, máx 560px); `covers` é capa 16:9 (`object-cover`, máx-height 280px) e precisa ser única no site. Toda entrada traz `credit` = "Via Wikimedia Commons" e `creditUrl` = `descriptionurl` da página do arquivo.

## controle-de-fluxo

### inline (7)

| arquivo no Commons | http | licença | dimensões | por que |
|---|---|---|---|---|
| `File:Standard Symbols for Process Charts (1), 1921.jpg` | 200 | Public domain | 557x1166 | Simbologia padrão de fluxograma impressa em 1921: mostra que a notação de decisão e repetição já era norma de engenharia antes de existir computador. |
| `File:Einseitige Auswahl.png` | 200 | Public domain | 600x400 | O caso mais simples de decisão: uma condição com duas saídas (sim/não) e um único caminho de ação, o if sem else do bloco. |
| `File:Zählschleife.png` | 200 | Public domain | 600x400 | Laço com contador: o corpo se repete enquanto a condição vale, exatamente o for/while que o degrau "Na prática" cobra. |
| `File:Structured program patterns he.png` | 200 | Public domain | 423x129 | Os padrões de controle da programação estruturada (sequência, seleção e repetição) lado a lado, o mapa mental do bloco inteiro. Rótulos em hebraico, o resto é neutro. |
| `File:Two-Way Branch.jpg` | 200 | Public domain | 447x247 | Bifurcação de duas vias em diagrama de bloco (Nassi-Shneiderman): a decisão desenhada como caixa que se divide, sem setas soltas. |
| `File:If-Then-Else-diagram.svg` | 200 | CC0 | 332x324 | If-then-else em UML: o caminho do sim e o do não lado a lado, com rótulos em inglês e sem dependência de idioma. |
| `File:Flowchart of a code health checker program.png` | 200 | CC0 | 706x905 | Fluxograma real de um verificador de código que o próprio autor marcou como tendo problemas: serve ao degrau "Armadilhas clássicas" como exercício de leitura. |

### covers (3)

| arquivo no Commons | http | licença | dimensões | por que |
|---|---|---|---|---|
| `File:Audit-flow.svg` | 200 | CC0 | 1255x875 | Fluxograma de auditoria em formato paisagem: caixas, laço de retorno e vias de decisão, a imagem que resume o assunto do bloco. |
| `File:Template edit request flowchart (part 2).svg` | 200 | CC0 | 2700x1600 | Fluxograma grande e limpo (2700x1600) com vários pontos de decisão, bom recorte 16:9 para capa. |
| `File:AHPJones04.png` | 200 | Public domain | 1200x595 | Hierarquia de decisão (AHP) em diagrama de árvore: escolher entre alternativas é o que o bloco ensina a programar. |

Notas de uso:

- `Structured program patterns he.png`: arquivo pequeno (423x129): no site a exibição fica ampliada, avaliar nitidez; rótulos em hebraico; o desenho é neutro, mas não serve para leitura de rótulo
- `Two-Way Branch.jpg`: arquivo pequeno (447x247): no site a exibição fica ampliada, avaliar nitidez
- `If-Then-Else-diagram.svg`: arquivo pequeno (332x324): no site a exibição fica ampliada, avaliar nitidez

Campos de cada candidata no JSON: `titulo`, `thumburl` (caminho exato da API, sem os parâmetros de rastreio `utm_*`), `thumburl_api_verbatim` (a string como a API devolveu), `descriptionurl`, `licenca` (LicenseShortName), `credit`, `porque`, `dimensoes`, `largura_pedida`, `http`.

## strings-e-texto

### inline (7)

| arquivo no Commons | http | licença | dimensões | por que |
|---|---|---|---|---|
| `File:Windows-1252-infobox.svg` | 200 | CC0 | 927x464 | Tabela de code page: byte de um lado, caractere do outro. É a ideia central de codificação que o bloco cobra, sem precisar decorar. |
| `File:Roadmap to Unicode BMP multilingual.svg` | 200 | Public domain | 900x550 | Mapa dos planos Unicode: mostra que o espaço de caracteres é dividido em blocos, o que explica por que acento e emoji têm números próprios. |
| `File:US ASCII Control Character Symbols.png` | 200 | Public domain | 1692x2182 | Os caracteres de controle do ASCII (NUL, LF, BEL) e o que cada um faz: o texto também carrega instruções. |
| `File:A Specimen by William Caslon.jpg` | 200 | Public domain | 2898x3807 | Espécime tipográfico de 1734: catálogo de formas letra por letra, o impresso que precedeu a fonte digital. |
| `File:Historic Cherokee printing press letters at New Echota in Gordon County, Georgia (9fb7abb0-05d3-415b-a671-839f2fd5505a).JPG` | 200 | Public domain | 2952x5248 | Tipos móveis fotografados de perto: cada caractere era uma peça física montada à mão antes de virar texto. |
| `File:Tipo.jpg` | 200 | Public domain | 697x797 | Medidas de tipo (corpo, altura, entrelinha): a régua que padroniza a letra impressa e que sobrevive na tipografia digital. |
| `File:Dot printer ASCII0x7C+.png` | 200 | Public domain | 640x288 | Amostra de impressora matricial: cada caractere é uma grade de pontos, a prova visual de que texto é código numérico. |

### covers (3)

| arquivo no Commons | http | licença | dimensões | por que |
|---|---|---|---|---|
| `File:USASCII code chart.svg` | 200 | Public domain | 5491x3746 | A tabela US-ASCII de 1967: 128 posições, o retrato canônico do que é codificar texto em bits. |
| `File:Weldon Spring letterpress (Unsplash).jpg` | 200 | CC0 | 5616x3744 | Oficina de letterpress em foto CC0 de alta resolução: tipos, bandeja e prensa, o assunto do bloco em uma imagem só. |
| `File:Woodstock typewriter, 1940s, daylight - keyboard.jpg` | 200 | CC0 | 2100x940 | Teclado de máquina de escrever dos anos 1940: cada tecla é um caractere da tabela, com a curiosidade de não existir tecla para o numeral 1. |

Campos de cada candidata no JSON: `titulo`, `thumburl` (caminho exato da API, sem os parâmetros de rastreio `utm_*`), `thumburl_api_verbatim` (a string como a API devolveu), `descriptionurl`, `licenca` (LicenseShortName), `credit`, `porque`, `dimensoes`, `largura_pedida`, `http`.

## funcoes

### inline (7)

| arquivo no Commons | http | licença | dimensões | por que |
|---|---|---|---|---|
| `File:Function machine2.svg` | 200 | Public domain | 191x189 | Máquina de função com rótulos neutros: entra x, a máquina aplica f, sai f(x). É o degrau "Por dentro" do bloco em uma figura. |
| `File:Function machine5.svg` | 200 | Public domain | 257x383 | Duas máquinas de função em série, a saída de uma alimentando a outra: composição de funções sem álgebra, só encaixe. |
| `File:Blackbox.svg` | 200 | Public domain | 315x55 | Caixa preta com uma entrada e uma saída: o argumento de que a função se define pela relação entrada-saída, não pelo miolo. |
| `File:Hash function long.svg` | 200 | Public domain | 610x390 | Função como mapeamento: entradas de tamanhos diferentes, saída de tamanho fixo. Fecha a ideia de contrato entre o que entra e o que sai. |
| `File:Call stack layout.svg` | 200 | Public domain | 684x558 | Pilha de chamadas com quadros nomeados: cada chamada empilha parâmetros e endereço de retorno, o que explica o "volta para onde". |
| `File:ProgramCallStack1.svg` | 200 | Public domain | 1582x1879 | A pilha de execução em detalhe (posição, parâmetros, retorno): a imagem de apoio quando a dúvida é quem chamou quem. |
| `File:Coffee machine 2022.jpg` | 200 | CC0 | 3876x5598 | Máquina de café fotografada de frente: objeto do mundo real com entrada e saída, âncora concreta para a abstração de função. |

### covers (3)

| arquivo no Commons | http | licença | dimensões | por que |
|---|---|---|---|---|
| `File:CPT partial functions.svg` | 200 | CC0 | 1151x408 | Diagrama de funções parciais com domínio e contradomínio em caixas: o formato paisagem de um diagrama de função de verdade. |
| `File:Position servo and signal flow graph.png` | 200 | CC0 | 3189x2101 | Grafo de fluxo de sinal (3189x2101): blocos que transformam entrada em saída, a mesma ideia de função aplicada a um sistema. |
| `File:Signal flow graph for a digital IIR Biquad.png` | 200 | CC0 | 1651x826 | Grafo de fluxo de sinal de um filtro digital: caixas, ganhos e realimentação, recorte 16:9 confortável para capa. |

Notas de uso:

- `Function machine2.svg`: arquivo pequeno (191x189): no site a exibição fica ampliada, avaliar nitidez
- `Function machine5.svg`: arquivo pequeno (257x383): no site a exibição fica ampliada, avaliar nitidez
- `Blackbox.svg`: arquivo pequeno (315x55): no site a exibição fica ampliada, avaliar nitidez

Campos de cada candidata no JSON: `titulo`, `thumburl` (caminho exato da API, sem os parâmetros de rastreio `utm_*`), `thumburl_api_verbatim` (a string como a API devolveu), `descriptionurl`, `licenca` (LicenseShortName), `credit`, `porque`, `dimensoes`, `largura_pedida`, `http`.

## arquivos-e-io

### inline (7)

| arquivo no Commons | http | licença | dimensões | por que |
|---|---|---|---|---|
| `File:Floppy disk internal diagram.svg` | 200 | Public domain | 544x1201 | Corte do disquete com as partes numeradas: mídia, cabeça e setores, o objeto físico por dentro do que hoje é um arquivo. |
| `File:Korsakov punch card.JPG` | 200 | Public domain | 541x612 | A ficha perfurada de Korsakov (1832): guardar dado em papel furado muito antes do cartão IBM, o ancestral do registro em arquivo. |
| `File:Uniservo I.png` | 200 | CC0 | 1200x1079 | Unidade de fita UNIVAC: o arquivo como rolo físico, onde ler e escrever era andar para a frente e para trás. |
| `File:IBM card storage.NARA.jpg` | 200 | Public domain | 3841x3033 | Depósito de cartões IBM em 1959: milhões de registros empilhados em caixas, o arquivo antes de ser digital. |
| `File:Randlochkarte.jpg` | 200 | Public domain | 855x596 | Cartão de borda perfurada: cada furo é um bit consultado com agulha, a busca por índice feita à mão. |
| `File:File cabinets improved by use of v-shaped block to hold file divider in place. Block suggested by Z. Brinkenhoff and made by J (8ae1247df4884b7c93ecd89fd2ffc6de).jpg` | 200 | Public domain | 1200x919 | Gaveta de arquivo aberta com pastas em pé: o móvel de escritório que deu nome ao "arquivo" de computador. |
| `File:Archivschrank.jpg` | 200 | Public domain | 1463x1084 | Armário de arquivo em desenho histórico: guardar por índice e recuperar por nome, o que um sistema de arquivos imita. |

### covers (3)

| arquivo no Commons | http | licença | dimensões | por que |
|---|---|---|---|---|
| `File:Blue-punch-card-front-horiz.png` | 200 | Public domain | 2232x1004 | Frente de um cartão perfurado IBM em formato horizontal: as colunas numeradas são a memória do arquivo impressa em papel. |
| `File:Unused punch card from UIC.jpg` | 200 | Public domain | 17835x7822 | Cartão perfurado virgem em resolução altíssima (17835x7822): o campo de escrita com as 80 colunas visíveis, recorte 16:9 perfeito. |
| `File:Four Floppy Disk Generations.png` | 200 | CC0 | 3500x1700 | Quatro gerações de disquete lado a lado (8, 5 1/4, 3 1/2 e alta capacidade): a linha do tempo física do armazenamento. |

Campos de cada candidata no JSON: `titulo`, `thumburl` (caminho exato da API, sem os parâmetros de rastreio `utm_*`), `thumburl_api_verbatim` (a string como a API devolveu), `descriptionurl`, `licenca` (LicenseShortName), `credit`, `porque`, `dimensoes`, `largura_pedida`, `http`.

## iteradores-e-geradores

### inline (7)

| arquivo no Commons | http | licença | dimensões | por que |
|---|---|---|---|---|
| `File:Conveyor system in a factory.jpg` | 200 | CC0 | 4000x3000 | Esteira de fábrica sem ninguém em cena: itens avançam um de cada vez, exatamente a ideia de produzir sob demanda em vez de tudo de uma vez. |
| `File:WMF Airflow ML Training Pipeline Architecture Diagram.jpg` | 200 | CC0 | 1411x959 | Diagrama de pipeline com etapas encadeadas: cada estágio entrega um item ao próximo, o desenho de um gerador em série. |
| `File:Ocean circulation conveyor belt.jpg` | 200 | Public domain | 730x476 | A "esteira transportadora" do oceano: o nome do fenômeno virou metáfora de fluxo contínuo, útil para fixar o conceito. |
| `File:Chassis elevateur bande graphe liaison schema cin.svg` | 200 | Public domain | 280x160 | Esquema cinemático de um mecanismo de esteira: peças, ligações e movimento passo a passo, sem foto e sem ruído visual. |
| `File:DynamoElectricMachinesEndViewPartlySection USP284110.png` | 200 | Public domain | 502x382 | Desenho de patente de um dínamo (século XIX): a máquina que gera sob demanda, a metáfora clássica de generator. |
| `File:Petroleum Pipeline Systems.gif` | 200 | Public domain | 593x441 | Sistema de dutos com estações de bombeio: fluxo contínuo pontuado por etapas, o mesmo padrão de um iterador que pausa e retoma. |
| `File:KUKA Industrial Robot KR10 SCARA.jpg` | 200 | Public domain | 250x350 | Braço robótico industrial: pega um item, entrega e volta para o próximo. Objeto concreto para o ciclo de iteração. |

### covers (3)

| arquivo no Commons | http | licença | dimensões | por que |
|---|---|---|---|---|
| `File:Generator im Lechmuseum 20240414.jpg` | 200 | CC0 | 6192x4128 | Gerador industrial de grande porte no museu (6192x4128): máquina, escala e a palavra "generator" na origem do conceito. |
| `File:Blueprint diagrams of coaling docktrestle, DL&W Railroad yard, Scranton, 1900-1906. "Elevation on Approach." (20603c0c-23b9-4be6-84c9-bf8476f33b63).jpg` | 200 | Public domain | 2048x1151 | Planta de uma linha de carga e descarga de carvão: esteira, trilho e etapas de produção desenhadas em projeto. |
| `File:1878 A-C Krebs=machine électrique à lumière.jpg` | 200 | Public domain | 1717x1160 | Ilustração técnica de 1878 de uma máquina elétrica de luz: gerar energia sob demanda em desenho de época. |

Notas de uso:

- `Chassis elevateur bande graphe liaison schema cin.svg`: arquivo pequeno (280x160): no site a exibição fica ampliada, avaliar nitidez
- `DynamoElectricMachinesEndViewPartlySection USP284110.png`: arquivo pequeno (502x382): no site a exibição fica ampliada, avaliar nitidez
- `KUKA Industrial Robot KR10 SCARA.jpg`: arquivo pequeno (250x350): no site a exibição fica ampliada, avaliar nitidez

Campos de cada candidata no JSON: `titulo`, `thumburl` (caminho exato da API, sem os parâmetros de rastreio `utm_*`), `thumburl_api_verbatim` (a string como a API devolveu), `descriptionurl`, `licenca` (LicenseShortName), `credit`, `porque`, `dimensoes`, `largura_pedida`, `http`.

## projeto-python

### inline (7)

| arquivo no Commons | http | licença | dimensões | por que |
|---|---|---|---|---|
| `File:Workbench (PSF)trans.png` | 200 | CC0 | 2168x2215 | Bancada com torno, serra e caixa de ferramentas: o "posto de trabalho" onde um projeto se monta, metáfora direta de ambiente de projeto. |
| `File:Toolbox (49985663631).jpg` | 200 | CC0 | 3485x2926 | Caixa de ferramentas de marceneiro fotografada: o que se leva para qualquer obra, igual às bibliotecas que todo projeto reusa. |
| `File:Industrial programmer's workplace.jpg` | 200 | Public domain | 2048x1536 | Posto de trabalho de programador: mesa, equipamento e o lugar onde o plano vira código. |
| `File:Queensland State Archives 1792 Blueprint for a seed cleaning machine June 1955.png` | 200 | Public domain | 720x947 | Planta de uma máquina de 1955: desenhar antes de construir, com medidas e partes nomeadas, o mesmo papel do README e do diagrama do projeto. |
| `File:Bungalow drawing -- Floor Plan MET DP804276.jpg` | 200 | CC0 | 3531x2375 | Planta baixa de edificação: o projeto visto de cima, cada peça no seu lugar, metáfora de arquitetura de diretórios. |
| `File:Guimarães castle inner blueprint 1.jpg` | 200 | Public domain | 1171x1221 | Planta histórica de 1877: o documento de projeto que sobrevive à obra e permite reconstruí-la depois, papel do repositório versionado. |
| `File:Music School in Mostar floor plan by Franz Vacek 1890 - Bosnia and Herzegovina-bs.png` | 200 | Public domain | 474x337 | Planta de edificação de 1890: medir, dividir e ordenar antes de construir, o esboço que o projeto do campo pede na primeira entrega. |

### covers (3)

| arquivo no Commons | http | licença | dimensões | por que |
|---|---|---|---|---|
| `File:Cocktail Construction Chart - NARA - 7035823.jpg` | 200 | Public domain | 6494x4438 | Prancha técnica em formato de projeto de engenharia, com desenho de conjunto e medidas: o tom de "documento de projeto" sem peso corporativo. |
| `File:Plans for Proposed Yosemite Bridges (36c5b990-c2b9-4451-85d7-02053ec7f022).tif` | 200 | Public domain | 21900x13515 | Prancha de projeto de pontes (21900x13515): linhas, cotas e carimbo, o desenho grande que abre qualquer portfólio. |
| `File:Pencil Sketch from John Muir's Alaska Notebooks.jpg` | 200 | Public domain | 2169x1337 | Página de caderno de campo a lápis: o rascunho que antecede o projeto, anotação e desenho na mesma folha. |

Notas de uso:

- `Music School in Mostar floor plan by Franz Vacek 1890 - Bosnia and Herzegovina-bs.png`: arquivo pequeno (474x337): no site a exibição fica ampliada, avaliar nitidez

Campos de cada candidata no JSON: `titulo`, `thumburl` (caminho exato da API, sem os parâmetros de rastreio `utm_*`), `thumburl_api_verbatim` (a string como a API devolveu), `descriptionurl`, `licenca` (LicenseShortName), `credit`, `porque`, `dimensoes`, `largura_pedida`, `http`.

## Rejeitadas na triagem (e por quê)

São 611 rejeições registradas no total (a maior parte por licença). Agrupadas por motivo:

### Licença fora da régua (contagem por bloco × licença)

| bloco | licença | arquivos |
|---|---|---|
| controle-de-fluxo | (sem declarada) | 1 |
| controle-de-fluxo | CC BY 3.0 | 2 |
| controle-de-fluxo | CC BY 4.0 | 1 |
| controle-de-fluxo | CC BY-SA 2.5 | 1 |
| controle-de-fluxo | CC BY-SA 3.0 | 27 |
| controle-de-fluxo | CC BY-SA 4.0 | 57 |
| controle-de-fluxo | LGPL | 1 |
| strings-e-texto | CC BY 2.0 | 8 |
| strings-e-texto | CC BY 2.5 | 5 |
| strings-e-texto | CC BY 3.0 | 2 |
| strings-e-texto | CC BY 4.0 | 11 |
| strings-e-texto | CC BY-SA 2.0 | 5 |
| strings-e-texto | CC BY-SA 3.0 | 14 |
| strings-e-texto | CC BY-SA 3.0 de | 1 |
| strings-e-texto | CC BY-SA 4.0 | 28 |
| strings-e-texto | GFDL 1.2 | 2 |
| strings-e-texto | GPLv2 | 1 |
| strings-e-texto | No restrictions | 8 |
| funcoes | Attribution | 1 |
| funcoes | CC BY 2.0 | 1 |
| funcoes | CC BY 3.0 | 4 |
| funcoes | CC BY 4.0 | 5 |
| funcoes | CC BY-SA 2.0 | 2 |
| funcoes | CC BY-SA 3.0 | 26 |
| funcoes | CC BY-SA 4.0 | 55 |
| funcoes | GPL | 1 |
| arquivos-e-io | CC BY 2.0 | 23 |
| arquivos-e-io | CC BY 2.0 fr | 1 |
| arquivos-e-io | CC BY 2.5 | 3 |
| arquivos-e-io | CC BY 4.0 | 11 |
| arquivos-e-io | CC BY-SA 2.0 | 12 |
| arquivos-e-io | CC BY-SA 2.0 fr | 1 |
| arquivos-e-io | CC BY-SA 2.5 | 1 |
| arquivos-e-io | CC BY-SA 3.0 | 16 |
| arquivos-e-io | CC BY-SA 3.0 rs | 1 |
| arquivos-e-io | CC BY-SA 4.0 | 52 |
| arquivos-e-io | LGPL | 3 |
| arquivos-e-io | No restrictions | 2 |
| iteradores-e-geradores | Attribution | 1 |
| iteradores-e-geradores | CC BY 2.0 | 8 |
| iteradores-e-geradores | CC BY 2.1 jp | 1 |
| iteradores-e-geradores | CC BY 2.5 | 3 |
| iteradores-e-geradores | CC BY 3.0 | 7 |
| iteradores-e-geradores | CC BY 4.0 | 14 |
| iteradores-e-geradores | CC BY-SA 2.0 | 4 |
| iteradores-e-geradores | CC BY-SA 2.0 de | 1 |
| iteradores-e-geradores | CC BY-SA 2.5 | 1 |
| iteradores-e-geradores | CC BY-SA 3.0 | 22 |
| iteradores-e-geradores | CC BY-SA 3.0 de | 2 |
| iteradores-e-geradores | CC BY-SA 4.0 | 39 |
| iteradores-e-geradores | Copyrighted free use | 1 |
| iteradores-e-geradores | No restrictions | 2 |
| projeto-python | Apache License 2.0 | 1 |
| projeto-python | CC BY 2.0 | 11 |
| projeto-python | CC BY 3.0 | 4 |
| projeto-python | CC BY 4.0 | 6 |
| projeto-python | CC BY-SA 2.0 | 12 |
| projeto-python | CC BY-SA 3.0 | 8 |
| projeto-python | CC BY-SA 4.0 | 32 |
| projeto-python | Copyrighted free use | 1 |
| projeto-python | GPL | 2 |
| projeto-python | No restrictions | 8 |

Lista completa de arquivos por licença (mesma ordem do JSON, campo `motivo`):

- **arquivos-e-io** · licença CC BY 2.0: `2006 107886836 card catalog.jpg`; `C.1900 Hollerith Census Tabulator (2585332983).jpg`; `CHM Artifacts DEC PDP-1 (3249207029).jpg`; `CHM Artifacts IBM 96-hole punched card from 1969 (3127086932).jpg`; `Computer History Museum (3250033410).jpg`; `Control Data 160-A.jpg`; `Hollerith card reader closeup.jpg`; `Hollerith punch-card sorter (2586173692).jpg`; `HollerithMachine.CHM.jpg`; `Holy Cross, Lower 9th ward File Cabinets Graffiti.jpg`; `IBM 729 restored.jpg`; `Kenneth Lu - Actual file cabinet from the Watergate Hotel! (4811849118).jpg`; `Macとフォントのフロッピーディスク (53606211985).jpg`; `Micro-soft Altair BASIC Interpreter Source Tape (1975) - Computer History Museums.jpg`; `Noname blank compact cassette, loose tape (1).jpg`; `Paper Tape Drive (31437412070).jpg`; `Paper tape (17346892652).jpg`; `Paper tape (17359943082).jpg`; `Programs Punched paper tapes in Computer History Museum - California.jpg`; `Remington Rand punched card.mw.jpg`; `Rondleiding Nationaal Archief tijdens Publiek Domeindag 2019 (45871939624).jpg`; `Seattle Building Department employee, circa 1956 (51479561966).jpg`; `Summit™ Open Reel Tape (8743845551).jpg`
- **arquivos-e-io** · licença CC BY 2.0 fr: `Salle des catalogues de la Bibliotheque Mazarine Paris.jpg`
- **arquivos-e-io** · licença CC BY 2.5: `Folder bell.png`; `Folder user.png`; `Metal File Cabinet.jpg`
- **arquivos-e-io** · licença CC BY 4.0: `Actuator arm assembly of a hard disk drive.jpg`; `Cabinet Intelligence and Research Office Logo.jpg`; `Chihou Sousei of the Cabinet Office of Japan logo.png`; `Hard disk drive platter, Samsung MP0402H.jpg`; `Hard disk drive platter, Western Digital Caviar 250Gb WD2500AAKS.jpg`; `IBM 091 (1).jpg`; `IBM card box closed.agr.jpg`; `Label cabinet with three drawers containing numerous labels, Wellcome L0057442.jpg`; `Lachish (997009326550605171).jpg`; `University of Texas at Arlington Library card catalog (10003730).jpg`; `WD Blue Hard Disk Drive connected to Laptop via USB-C.jpg`
- **arquivos-e-io** · licença CC BY-SA 2.0: `2011 Finland 6240221967 card catalog.jpg`; `Broken crane on the Cabinet Office (geograph 3727821).jpg`; `Cabinet Office and the back of Downing Street - geograph.org.uk - 379877.jpg`; `Central Library - December 2007 - Valerie Everett 11.jpg`; `Colossus Computer, Bletchley Park - geograph.org.uk - 1590849.jpg`; `Colossus Computer, Bletchley Park - geograph.org.uk - 1590857.jpg`; `Doom Disks (2954946319).jpg`; `London - Westminster - Cabinet Office (geograph 2546781).jpg`; `Microsoft Word for Macintosh -86 (2954945081).jpg`; `Paper Tape (51332335916).jpg`; `Paper tape bin (51331599932).jpg`; `Western Digital IDE 2.5" Hard Disk Drive.jpg`
- **arquivos-e-io** · licença CC BY-SA 2.0 fr: `Apple II at Musée Bolo.jpg`
- **arquivos-e-io** · licença CC BY-SA 2.5: `Amiga500 system.jpg`
- **arquivos-e-io** · licença CC BY-SA 3.0: `Antu folder-tar.svg`; `Cabinet Office Government Buildings.jpg`; `Card Catalog at Milner Library Normal Illinois.jpg`; `Colossus Paper Tape.JPG`; `Hand-operated Card Punch-2.jpg`; `Historic AySA Archives .JPG`; `HomeOfficeNOLA1986.jpg`; `IBM 1403 side view open.agr.jpg`; `Laptop-hard-drive-exposed remix transparent.png`; `Laptop-hard-drive-exposed.jpg`; `Papertape-Wikipedia-example-dark1-2000px.png`; `SFSU BLANK PUNCH CARD.jpg`; `Schlagwortkatalog.jpg`; `Van Phuc loom punch cards 02.jpg`; `Wesleyan University - Olin Library card catalog 01.jpg`; `Донецкая библиотека имени Крупской 003.jpg`
- **arquivos-e-io** · licença CC BY-SA 3.0 rs: `Biblioteka Muzeja Vojvodine 3.jpg`
- **arquivos-e-io** · licença CC BY-SA 4.0: `1959 NCR 304 Computer Magnetic Tape Reel.jpg`; `1986 year. 5¼-inch floppy disks.jpg`; `2023 Dyskietki Verbatim DataLifePlus.jpg`; `2023 Kaseta VHS, magnetofonowa i minikaseta.jpg`; `2023 Kaseta magnetofonowa i minikaseta (1).jpg`; `20250318-QH-shelves-local3-1.jpg`; `3.5 inch hard disk drive, side view.jpg`; `5.25" floppy disk for installing SCORE Version 1.png`; `Boxes of archival documents.jpg`; `CICR-ICRC-WWII-PersonalFilesFolder-Satigny-Archive RomanDeckert09062020.jpg`; `Cabinet Office 20150915.JPG`; `Cabinet sur piètement - Tiroirs - Cabinet on stand - Drawers - Vers 1690-1710 - Boulle - Louvre - OA 5469.jpg`; `Card Filing Cabinet.jpg`; `Card catalog at the Indiana State Library - cabinet exterior.jpg`; `Card catalog at the Indiana State Library - exterior view of shelf.jpg`; `Card catalog at the Indiana State Library - headings Housea through How to L.jpg`; `Card catalog at the Indiana State Library - headings Lover through Luma.jpg`; `Card catalog at the Indiana State Library - interior view of catalog cards.jpg`; `Cassette tape by Trio.jpg`; `Cobalt RaQ 3 hard disk drive (03CCDA42-4246-4670-A872-61AB284D3DA5).jpg`; `DEC RX50-AA 5 ¼” dual floppy disk drive.jpg`; `Disk heads.png`; `Einsiedeln Abbey-old wooden archive boxes-1.jpg`; `Einsiedeln Abbey-old wooden archive boxes-2.jpg`; `Einsiedeln Abbey-old wooden archive boxes-3.jpg`; `Einsiedeln Abbey-old wooden archive boxes-4.jpg`; `FDD circuit design.png`; `High Cabinet with Interior Drawers 2.jpg`; `IBM Mainframe Punch Card Holes.svg`; `IBM Mainframe Punch Card.svg`; `Inside a card catalog at the Indiana State Library - ask the librarian.jpg`; `Jean-Pierre Latz filing cabinet Wallace Collection.jpg`; `Lorentz archive folder - 1915 - 1922 Wetenschappelijke Commissie - H. A. Lorentz.jpg`; `MIT punched card.agr.jpg`; `MS-DOS 6 floppy disks.jpg`; `Magnetic-tape data storage.jpg`; `NOAA Central Library Card Catalog 2.jpg`; `Norwegian picture frame, boxes and shelves at Bella Coola (62222).jpg`; `Old computer media.jpg`; `PDP-1 paper tape punch and reader at CHM.agr.jpg`; `Photoelasticity - TDK Head Cleaner - Black background.jpg`; `Punch card 1.jpg`; `Punch card 2.jpg`; `Punch card for cotton loom 01.jpg`; `RX50 -5 ¼” dual floppy disk drive 02.jpg`; `RX50 -5 ¼” dual floppy disk drive 06.jpg`; `RX50-AA 5 ¼” dual floppy disk drive.jpg`; `S-Plus floppy disks.png`; `Toshiba MK4009GAL Laptop Hard Disk Drive.jpg`; `Verbatim DC30 Cassette tape.jpg`; `WD Elements 1 TB Hard Disk 01.jpeg`; `Библиотека особняка Зубова 12.jpg`
- **arquivos-e-io** · licença LGPL: `Crystal Clear filesystem folder tar.png`; `Nuvola filesystems folder tar.png`; `Oxygen480-places-folder-tar.svg`
- **arquivos-e-io** · licença No restrictions: `Periodical Shelves 1983-84 (7133891349).jpg`; `Student services handbook (1900) (14597848010).jpg`
- **controle-de-fluxo** · licença (sem licença declarada): `Scikit-learn machine learning decision tree.png`
- **controle-de-fluxo** · licença CC BY 3.0: `Flowchart if then else.jpg`; `Swimlanes.png`
- **controle-de-fluxo** · licença CC BY 4.0: `BOU DCSA 1303 - Computer Programming - Unit 01 - Programming Fundamentals.pdf`
- **controle-de-fluxo** · licença CC BY-SA 2.5: `Debut.png`
- **controle-de-fluxo** · licença CC BY-SA 3.0: `Activity diagram -1-.png`; `Analyse fonctionnelle et automatisme.jpg`; `BPMN Events.png`; `BPMN Swimlanes.png`; `Chincoteague Pony Swim 2.jpg`; `Chincoteague Pony Swim 3.jpg`; `Conjonction dans un arbre des causes.jpg`; `Data being read from 'datafile' using an input stream.tif`; `Decision tree using flow chart symbols.jpg`; `DecisionCalcs.jpg`; `Flow Chart symbols.png`; `FlowChartSymbols.jpg`; `Flowchart declarative programming.svg`; `Flowchart example.svg`; `Flowchart procedural programming.svg`; `Flowchart structured programming.svg`; `HEB project flow icon 02 charts and calendar.svg`; `IF-THEN-ELSE-END flowchart.svg`; `Imperialist-competitive-algorithm-flowchart-bg.png`; `Multiple Branching.svg`; `NS-herhaling-begrensd.png`; `Nassi-Shneiderman diagram - InsertionSort.svg`; `NassiShneiderman.png`; `Pilotage-intersection 2 boucles regulation.jpg`; `Prozessfluss-traditionell.svg`; `Swin Lane - BPMN 2.0 Artifact.png`; `결정 트리 예제.png`
- **controle-de-fluxo** · licença CC BY-SA 4.0: `20210601 Spreadsheet automatically generates XML code for SVG graphics - flow chart.svg`; `A simple BPMN diagram that depicts the interaction between two parties.png`; `BPMN Raia.jpg`; `BlackMirror Bandersnatch Path v1.3.svg`; `Cart tree kyphosis uk.png`; `Coradir TITO selection flowchart es.svg`; `Decision Tree Anatomy.png`; `Decision Tree Depth 2.png`; `Directory Protocol State transtion diagram.svg`; `Double if flowchart example-ar.svg`; `Else If Flowchart.png`; `Euclid algorithm flowchart diagram in Breton.svg`; `Finite state machine example with comments (1)-mr.svg`; `Finite state machine example with comments as.svg`; `Finite state machine example with comments ml.svg`; `Finite state machine example with comments-bn.svg`; `Finite state machine example with comments-te.svg`; `Finite-state machine state-diagram.png`; `FlexDiagrams BPMN display.png`; `FlexDiagrams BPMN edit diagram.png`; `Flowchart Program.png`; `Flowchart Sistem.png`; `Flowchart of Forest Optimization Algorithm.jpg`; `Flowchart sw wdt baremetal.svg`; `Flowchart symbols.png`; `Flowchart-If Then Else.svg`; `For Flowchart example ar.svg`; `Fork Activity-Diagram.png`; `If Else Flowchart.png`; `If flowchart example-ar.svg`; `If-else flowchart example-ar.svg`; `If-else flowchart-ar.svg`; `Method for consensus building (Chinese) 2022-04-21 103729.png`; `NSD CASE.png`; `NSD IF COMPLET.png`; `NassiShneiderman-BeginEnd.png`; `NassiShneiderman-Parallel.svg`; `NassiShneiderman-case.svg`; `Nested For Flowchart example-ar.svg`; `Nested if-else flowchart example-ar.svg`; `Nested if-else flowchart-ar.svg`; `Quotation BPMN Example2.png`; `Random Forest Diagram Extra Wide.png`; `Recursive Splitting.png`; `SCOTUS appointment flowchart.svg`; `STD Depth Coded Stack Phallodin Stained Actin Filaments.png`; `Screen Shot 2015-11-04 at 17.22.35.jpg`; `Screen Shot 2015-11-04 at 17.36.41.jpg`; `Software watchdog timer flowchart.svg`; `Structured program patterns.svg`; `Swimming equipment.jpg`; `Sword swim lane map.png`; `UML-RT State Machine Diagram.png`; `While Flowchart example 2-ar.svg`; `While Flowchart example 3-ar.svg`; `While Flowchart example-ar.svg`; `Wikimedia Design System Governance Model.png`
- **controle-de-fluxo** · licença LGPL: `Derivative Works Decision Tree.svg`
- **funcoes** · licença Attribution: `ProgramCallStack2.svg`
- **funcoes** · licença CC BY 2.0: `Supervised Learning (53354697087).jpg`
- **funcoes** · licença CC BY 3.0: `Deriv direcc-3.png`; `Ipb FigModelCircular.png`; `Kondensator Laden -1V nach 1V Markiert 0V.PNG`; `Treat Therac 25.gif`
- **funcoes** · licença CC BY 4.0: `BOU DCSA 1201 - Computer Basics - Unit 04 - Input and Output Devices.pdf`; `Nitrogen-output-vs-nitrogen-input-to-agriculture (OWID 0622).png`; `Semi-double stack box magazine.svg`; `Supervised, Unsupervised, and Self-Supervised Learning.jpg`; `Tunbow coffee machine brew group.jpg`
- **funcoes** · licença CC BY-SA 2.0: `Coffee Machine - Today's word is Frappe.jpg`; `New coffee machine with blue LEDs!.jpg`
- **funcoes** · licença CC BY-SA 3.0: `Aufrufstapel schema.svg`; `Aufrufstapellayout nach Freigabe.svg`; `Aufrufstapellayout nach Rücksprung.svg`; `Aufrufstapellayout.svg`; `Bifurcation1-2.png`; `Block Diagram for Two-Dimensional System Identification.jpg`; `Cabecera CATV.png`; `Convolution of spiky function with box.gif`; `Cubic surface.jpg`; `DPCM irudi 1.png`; `Function-block-harmonic-balance.png`; `Harvard Mark I Computer - Input-Output Details.jpg`; `Inputs and Outputs Coke RGM.jpg`; `InterpolationSearchParabolas.png`; `LTDatasetRelation.jpg`; `Linux kernel and gaming input-output latency.svg`; `R2 9 plot 2.jpg`; `Sanyo SVM-GSP203-E04-24 beverage vending machine of AGV in Taiwan (edited, no background).jpg`; `Simons algorithm.svg`; `Sintesi Digital Directa.jpg`; `Square root.pdf`; `Square root.svg`; `Surface-plot-black.jpg`; `System block diagram 3.jpg`; `Typical Signal Schedule and Traffic Flow Diagram, North-South across Market (1929).png`; `VR vraies valeurs et échantillonnage.tif`
- **funcoes** · licença CC BY-SA 4.0: `3D Ripple graph.gif`; `40750bp europe precipitation annual 1.png`; `40750bp europe precipitation annual 1.svg`; `A influência da maioria sobre a opinião de cada ator - Sociedade Polarizada.png`; `Additivity property block diagram for a MIMO system.png`; `Anpassungsfunktion.png`; `Arrow diagram of a function (non-injective and non-surjective).svg`; `Band Signal Flow Example.png`; `Black box diagram.svg`; `Block diagram of waste recovery system.png`; `Block-diagram Signal-flow graph.svg`; `CAN ISO11898-3 Network.png`; `Complex exponential function graph horn shape xvw dimensions.jpg`; `Cromemco System 400 block diagram (1985).jpg`; `Data as assets.png`; `Feature Learning Diagram.png`; `Function Machine.png`; `Function machine2 cy.svg`; `Gagagama.tif`; `Graph of a generating function u with its measure U.png`; `Hand sanitiser vending machine, 2021-04-29.jpg`; `Homogeneity property block diagram for a MIMO system.png`; `Ich bin eine Funktion.jpg`; `Inside of coffee machine 01.jpg`; `Inside of coffee machine 02.jpg`; `Inside of coffee machine 03.jpg`; `Inside of coffee machine 04.jpg`; `Inside of coffee machine 05.jpg`; `Inside of coffee machine 06.jpg`; `Inside of coffee machine 07.jpg`; `Komplexe artanh Funktion.png`; `Kristall Brauerei vending machine, Inneralpbach.jpg`; `Legacy BIOS boot process fixed.png`; `Machine coffee at NRM.jpg`; `Periodische Diracsche Delta Funktion.png`; `QP block diagram.jpg`; `Saree at the Odisha Crafst Museum.jpg`; `Schéma d'une boîte noire.jpg`; `Schéma image réciproque.png`; `Signal Transduction Diagram- Insulin.svg`; `Simple-linear-mech-bond-graph-2.png`; `Superposition block diagram in electrical components.png`; `Supervised learning versus Text Nailing.jpg`; `Time invariance block diagram for a MIMO system.png`; `Time invariance block diagram for a SISO system.png`; `Turner (1964) net solar radiation index flowchart.svg`; `Vending machine with protective masks, Łódź April 2020 01.jpg`; `Vending machine, Rostock (LRM 20201205 124620).jpg`; `Vintage Coca-Cola Vending Machine-01.jpg`; `Vintage Coca-Cola Vending Machine-03.jpg`; `Vintage Coca-Cola Vending Machine-04.jpg`; `Vintage Coca-Cola Vending Machine-05.jpg`; `Vintage Coca-Cola Vending Machine-06.jpg`; `Vintage Coca-Cola Vending Machine-07.jpg`; `Vintage Coca-Cola Vending Machine-08.jpg`
- **funcoes** · licença GPL: `Graph SS.png`
- **iteradores-e-geradores** · licença Attribution: `Teleplanfloor.jpg`
- **iteradores-e-geradores** · licença CC BY 2.0: `Assembly Line Dance.jpg`; `Blue Grass Chemical Agent-Destruction Pilot Plant Metal Parts Treater Conveyor System (39775492863).jpg`; `Detailed view of a cutaway electric motor showing inner components.jpg`; `Detailed view of a cutaway electric motor showing internal parts and design.jpg`; `Disney California Adventure Grizzly Rapids Eureka Gold Timber & Mining Company water turbine.jpg`; `Early-medieval lead-alloy brooch (FindID 403201).jpg`; `Post Medieval pottery fragment (FindID 743111).jpg`; `Tesla Motors Assembly Line (6858583426).jpg`
- **iteradores-e-geradores** · licença CC BY 2.1 jp: `Suma-Conveyor5556.JPG`
- **iteradores-e-geradores** · licença CC BY 2.5: `Cmos-chip structure in 2000s (en).svg`; `Cut-away version of an electric motor (1).JPG`; `Cut-away version of an electric motor (2).JPG`
- **iteradores-e-geradores** · licença CC BY 3.0: `001 Car factory assembly line - Opel factory in Gliwice, Poland.jpg`; `Accumulation Roller Conveyor for Cartons Totes.jpg`; `Carton Conveyor.jpg`; `Chain conveyor for Pallets.jpg`; `Defiance of Photography Prohibition Ellsworth Road Freedom Township Michigan.JPG`; `Status iucn3.1 LC io.svg`; `TMW 773 - Steam turbine generator set.jpg`
- **iteradores-e-geradores** · licença CC BY 4.0: `Cars on assembly line SAT 1962 (JOKAVN4A2C71-4).tif`; `Cars on assembly line SAT 1962 (JOKAVN4A2C71-5).tif`; `DC motor with permanent magnet excitation.png`; `Heterogeneity of PDGFRαhigh Foxl1+ telocytes in the intestine.png`; `Horizontal Belt Conveyor.jpg`; `Large Discharge Spheres on Quadruple Bonetti Machine.jpg`; `Quadruple Sector-less Wimshurst Machine (Bonetti Machine) with LP Records for Disks.jpg`; `Revo Foods Automated Production Line High Res.tif`; `Schematic-representation-of-the-major-components-of-the-forest-carbon-cycle.jpg`; `Screw conveyor auger screw.jpg`; `Screw conveyor screw shaft.jpg`; `Social disappointment and partner presence affect long-tailed macaque refusal behaviour in an 'inequity aversion' experiment.pdf`; `Social disappointment and partner presence affect long-tailed macaque refusal behaviour in an ‘inequity aversion’ experiment.pdf`; `The interplay between epithelial cells and mesenchymal cells in the developing intestine.png`
- **iteradores-e-geradores** · licença CC BY-SA 2.0: `Calderdale Industrial Museum - water turbine - geograph.org.uk - 6687619.jpg`; `Clodock Mill - water turbine - geograph.org.uk - 2413740.jpg`; `Clun Youth Hostel - water turbine - geograph.org.uk - 2940539.jpg`; `Grusband (9232563578).jpg`
- **iteradores-e-geradores** · licença CC BY-SA 2.0 de: `Elsmhorn hafen maschine.jpg`
- **iteradores-e-geradores** · licença CC BY-SA 2.5: `Load-balancing Bucking Dynamos.png`
- **iteradores-e-geradores** · licença CC BY-SA 3.0: `1950 Conveyor system.jpg`; `Automated Conveyor Systems logo.png`; `Chain Conveyor Bolter Miner Alabama.jpg`; `Convoyeur à bande modulaire.png`; `Fuerstenberg 5239.jpg`; `Geely assembly line in Beilun, Ningbo.JPG`; `Green-belt-conveyor.jpg`; `Kettenförderer in der Vorzohne eines Hochregallagers.JPG`; `KinshoferGmbH rotator assembly.JPG`; `Moscow gas fire 2009.JPG`; `PAD 1990 1de2.jpg`; `PEX-Rohr.jpg`; `Pipe conveyor Prinzip (arabic).jpg`; `Pipe conveyor Prinzip.jpg`; `Roller conveyor for totes and cartons.jpg`; `RotorWindenergieanlage retouched-2.jpg`; `Sandakan Sabah Pelabuhan-Sandakan-03.jpg`; `Silo unloader - conveyor paddles and chain.JPG`; `Suzuki Burgman Fuel Cell cutaway model 2011 Tokyo Motor Show.jpg`; `Synchronous AC tachogenerator.gif`; `Water turbine runners.jpg`; `Однопроцентный расходомер РУ-500.jpg`
- **iteradores-e-geradores** · licença CC BY-SA 3.0 de: `Fotothek df n-19 0000039 Elektromaschinenbauer.jpg`; `Fotothek df n-19 0000068 Elektromaschinenbauer.jpg`
- **iteradores-e-geradores** · licença CC BY-SA 4.0: `2025. Monumento á Central Hidroeléctrica do Tambre. Noia. Galiza-3.jpg`; `Airport, Ho Chi Minh (LRM 20230823 150623-RR).jpg`; `Audi electric motor control, Paris Motor Show 2018, Paris (1Y7A1113).jpg`; `Beamline compass.png`; `Cable belt.jpg`; `Control hazard pipeline diagram tr.svg`; `Conveyor belt at surface mine Schleenhain 02.jpg`; `Conveyor belt at surface mine Schleenhain 08.jpg`; `Conveyor belt at surface mine Schleenhain 25.jpg`; `Conveyor belts manufactured by richi machinery.jpg`; `Conveyor farming, Agritechnica 2023, Hanover (P1140981).jpg`; `Electric-generator-animation.gif`; `Electrostatic machine diagram.svg`; `Electrostatic machine spark I.jpg`; `Electrostatic machine spark II.jpg`; `Electrostatic machine spark.jpg`; `Haltern am See, Sythen, Werkzeughalle der Quarzwerke -- 2015 -- 4460.jpg`; `Haltern am See, Sythen, Werkzeughalle der Quarzwerke -- 2015 -- 5022.jpg`; `Haltern am See, Sythen, Werkzeughalle der Quarzwerke -- 2015 -- 5025.jpg`; `Inside 118 inch HDPE pipe.jpg`; `Kieswerk Parey, Verladeband 01.jpg`; `Kieswerk Parey, Verladeband 06.jpg`; `Kieswerk Parey, Verladeband 07.jpg`; `Kieswerk Parey, Verladeband 08.jpg`; `Lead disc brooch (FindID 403201).jpg`; `Lead disc brooch (front) (FindID 403201).jpg`; `Loop Belt.jpg`; `Measurement products featured image. resized-1024x576.jpg`; `Moulin Blanc, générateur électrique GM 253, plaque constructeur.jpg`; `Munnar Tea Museum - Model Tea Factory - 3.jpg`; `Panasonic PH3, Ottobrunn (P1046311).jpg`; `Plasser & Theurer RM 900 SF (007).jpg`; `Rulolu Akordiyon Konveyor.jpg`; `Saint-Astier (24) carrière souterraine de chaux (7).JPG`; `The Water Turbine, Margam Abbey Country Park, Port Talbot.jpg`; `Verticale As water Turbine in Vlissingen.jpg`; `Water Turbine, Margam Abbey Country Park, Port Talbot.jpg`; `Water turbine voor getijdenenergie in Vlissingen.jpg`; `ČBu, hydroelectric power plant + turbine 01.jpg`
- **iteradores-e-geradores** · licença Copyrighted free use: `Schematic overview of fermentative and oxidative glucose metabolism of Saccharomyc.png`
- **iteradores-e-geradores** · licença No restrictions: `Hardware merchandising January-June 1898 (1898) (14582725360).jpg`; `La Gloria Corp. (8735905986).jpg`
- **projeto-python** · licença Apache License 2.0: `Noto Emoji v2.034 1f9f0.svg`
- **projeto-python** · licença CC BY 2.0: `A craftsman's workshop features a drill.jpg`; `Car parts and tools scattered across a workshop floor during a maintenance session.jpg`; `Classic car restoration in workshop with tools and supplies scattered on floor.jpg`; `Cluttered workbench in a rustic workshop filled with tools and materials.jpg`; `Collection of various metal bolts and nuts scattered on a concrete surface in a workshop or garage environment.jpg`; `Hand touches metal tool on wooden workbench in a workshop.jpg`; `Retired (15003126471).jpg`; `Seattle - University Bridge blueprint, 1915 (49781358396).jpg`; `Tools (61864434).jpg`; `Tools and parts are collected in a metal bowl at an automotive workshop.jpg`; `Workshop scene shows workbench with a tool and materials in a garage setting.jpg`
- **projeto-python** · licença CC BY 3.0: `Checklist Noun project 5166.png`; `Checklist Noun project 5166.svg`; `Flat UI - clipboard.png`; `Носос пожарный комбинированный 40 100 4 400.png`
- **projeto-python** · licença CC BY 4.0: `Entwurf einer Synagoge für die israelitische Gemeinde Ettenheim - LABW - Staatsarchiv Freiburg K 345 Nr. 0002.jpg`; `Font Awesome 5 solid clipboard-list.svg`; `Querprofile zum Straßenbau im Groppertal, 1-200 - LABW - Staatsarchiv Freiburg K 345 Nr. 1069 -1.jpg`; `Sobyanin in ORSIS 10.jpg`; `Sobyanin in ORSIS 26.jpg`; `Writing Manuals for the Masses - The Rise of the Literary Advice Industry from Quill to Keyboard (edited by Anneleen Masschelein and Dirk de Geest).pdf`
- **projeto-python** · licença CC BY-SA 2.0: `01-08-1959 15641 Max Nabarro (4439263466).jpg`; `Gibson Sonex 180 Deluxe under repairing.jpg`; `Hammer365 070 295 Pen and Print (4425571355).jpg`; `Melgum Road Garage, Tarland - geograph.org.uk - 304073.jpg`; `Nook Garage near Auquharney - geograph.org.uk - 237645.jpg`; `Old bangers at Arley's best garage^ - geograph.org.uk - 70545.jpg`; `Plan drawing on the workshop's door - geograph.org.uk - 4395497.jpg`; `Plan drawing on the workshop's door - geograph.org.uk - 4395522.jpg`; `Road Transport Workshop - geograph.org.uk - 159699.jpg`; `Stack of four sticky notes.jpg`; `Sticky Notes in different colors.jpg`; `Workshop - geograph.org.uk - 281293.jpg`
- **projeto-python** · licença CC BY-SA 3.0: `Button clipboard valign.png`; `Cage and Wings.png`; `Checklist Noun project 5166 yellow.svg`; `Clipboard Symbol.svg`; `Mahdia plan epave.svg`; `Post-it.jpg`; `Rectitude plan 2.jpg`; `Sticky Notes 2.jpg`
- **projeto-python** · licença CC BY-SA 4.0: `-77wiki.jpg`; `40750bp europe precipitation annual 1.svg`; `40750bp europe tjuly 2.svg`; `Beringia tjuly 13000bp tk7 1.svg`; `Bimetrical icon clipboard black.svg`; `BrooklineMA OlmstedOffice DraftingImplements.jpg`; `CH.ZG.Zug Museum-Burg-Zug shoemaker's-workbench-around-1930.jpg`; `Caisse à outils avec petit outillage.JPG`; `Chinle Franciscan Mission Historic District Apache Co AZ Workshop-Garage west and south elevations.jpg`; `DFC 3998 A rugged motorcycle parked in front of a small well-used workshop filled with tools and spare parts.jpg`; `Drawing of a Post-It Note on Post-It Note.jpg`; `Eurobike 2024, Frankfurt am Main (LRM 20240707 164321).jpg`; `Japanese Pagoda Sōrin Finial drawing.png`; `Lower floor.png`; `New Construction Blueprint for JDAL 2.0.jpg`; `Service Blueprint Prozessablauf am Beispiel.png`; `Sticky Note on a white background.jpg`; `Sticky Note with pushpin.svg`; `Sticky notes and Indexing notes.jpg`; `Toolbox used by Germans At World War I.jpg`; `Toolbox-vintage-werkzeugkiste-alt-01.jpg`; `Toolkits.jpg`; `Topmast Studio (WORKSHOP) Swiss Tools at the workbench Pfeil Wood Carving Tools Gouges, Chisels, Carving Sets (pic.1).jpg`; `Topmast Studio (WORKSHOP) Swiss Tools at the workbench Pfeil Wood Carving Tools Gouges, Chisels, Carving Sets (pic.1b).jpg`; `Topmast Studio (WORKSHOP) Swiss Tools at the workbench Pfeil Wood Carving Tools Gouges, Chisels, Carving Sets (pic.g1).jpg`; `Topmast Studio (WORKSHOP) Swiss Tools at the workbench Pfeil Wood Carving Tools Gouges, Chisels, Carving Sets (pic.g21).jpg`; `Topmast Studio (WORKSHOP) Swiss Tools at the workbench Pfeil Wood Carving Tools Gouges, Chisels, Carving Sets (pic.g31).jpg`; `Topmast Studio (WORKSHOP) Swiss Tools at the workbench Pfeil Wood Carving Tools Gouges, Chisels, Carving Sets (pic.z3).jpg`; `Translate Extension workshop - Wikimania 2024.pdf`; `WWII toolbox at Easton Lodge Gardens, Little Easton, Essex, England.jpg`; `Wall of sticky note are seen in cafe.png`; `Woodworking Tools at the Women's Woodshop in Minneapolis, MN.jpg`
- **projeto-python** · licença Copyrighted free use: `BadshahiMasjid Layout BluePrint Dec 9 2005.png`
- **projeto-python** · licença GPL: `GIMP-Toolbox-Tools-Default.png`; `Toolbox-tool-options.png`
- **projeto-python** · licença No restrictions: `Blueprint reading; a practical manual of instruction in blueprint reading through the analysis of typical plates with reference to mechanical drawing conventions and methods, the laws of projection, (14593989339).jpg`; `Blueprint reading; a practical manual of instruction in blueprint reading through the analysis of typical plates with reference to mechanical drawing conventions and methods, the laws of projection, (14757656356).jpg`; `Blueprint reading; a practical manual of instruction in blueprint reading through the analysis of typical plates with reference to mechanical drawing conventions and methods, the laws of projection, (14757837716).jpg`; `Blueprint reading; a practical manual of instruction in blueprint reading through the analysis of typical plates with reference to mechanical drawing conventions and methods, the laws of projection, (14777611401).jpg`; `Blueprint reading; a practical manual of instruction in blueprint reading through the analysis of typical plates with reference to mechanical drawing conventions and methods, the laws of projection, (14780705985).jpg`; `Dissolved oxygen in water and its significance (1901) (14764331894).jpg`; `Duluth station dormer Blueprint (1890-1892).jpg`; `Railway mechanical engineer (1916) (14738470706).jpg`
- **strings-e-texto** · licença CC BY 2.0: `French Clarendon wood type.jpg`; `Lettres de bois à la brocante de L'Isle-sur-la-Sorgue.jpg`; `Movable type - Flickr - adactio.jpg`; `Print works typesetting, Beamish Museum, 4 June 2011.jpg`; `Type case with movable types for letterpress printing in the Gutenberg Museum, Mainz, Germany (48988492232).jpg`; `Type in sort case.jpg`; `Typesetters sort case.jpg`; `Victoria Heidenau printing press detail (39860232944).jpg`
- **strings-e-texto** · licença CC BY 2.5: `Metal movable text.jpg`; `Metal movable type cropped.jpg`; `Metal movable type edit.jpg`; `Metal movable type.jpg`; `Poland Jaworzyna Slaska - Museum of Industry and Railway in Lower Silesia - paper tape puncher for Odra computer.jpg`
- **strings-e-texto** · licença CC BY 3.0: `Dag Hammarskjöld - ASCII - teleprinter art -1962.jpg`; `KraftwerkInASCII.png`
- **strings-e-texto** · licença CC BY 4.0: `A press in the printing house Kaleva 1961 (JOKAKAL3B-9309).tif`; `Braque Letterpress Print.jpg`; `Flex Printing Machine at dwarka mod.jpg`; `Impressora Marinoni e máquina de linotipo na oficina gráfica de O Taquaryense.jpg`; `Lead-made Chinese Movable Types, Hangzhou National Archives 112.jpg`; `Melanophryniscus biancae habitat.png`; `Melanophryniscus milano in habitat.png`; `Melanophryniscus xanthostomus habitat.png`; `Micromeria douglasii type specimen sheet.jpg`; `TIME for PORT Magazine.jpg`; `Type specimens of fossil Elateridae - Insects-12-00286-g001.png`
- **strings-e-texto** · licença CC BY-SA 2.0: `Hamilton Wood Type ^ Printing Museum- Two Rivers, WI - Flickr - MichaelSteeber.jpg`; `Print works typesetting, Beamish Museum, 9 July 2010.jpg`; `Printing from wood type at the Hamilton Museum.jpg`; `Wood Type Museum Intertype typesetting machine (2) (58161768).jpg`; `Wood Type Museum Linotype typesetting machine (2) (58161271).jpg`
- **strings-e-texto** · licença CC BY-SA 3.0: `1980-Paper Tape fromTeletype (chadless, 5-level Baudot)-02.jpg`; `Accent.png`; `Baudot Tape.JPG`; `Benkid77 ZX80 Charset Demo.png`; `Daily kesari old printing press machine (1919), Tilak Smarak Mandir.jpg`; `Digital Papertape Reader-Punch.jpg`; `Frank Brannon.jpg`; `Model of The Printing Press..png`; `Ningxia Museum wooden moveable print frame.jpg`; `Paper tape reader on a CNC control 001.jpg`; `PunchedTapeBESK.jpg`; `Shijitai33.png`; `Typography case be.svg`; `Ural-1 Punched Tape Reader.jpg`
- **strings-e-texto** · licença CC BY-SA 3.0 de: `Berlin -German Museum of Technology- 2014 by-RaBoe 70.jpg`
- **strings-e-texto** · licença CC BY-SA 4.0: `Adler Typewriter Keyboard Close-up.jpg`; `Arroba-codigo-ascii-64.gif`; `Ascii art alphabet.png`; `Beijing printing museum.wooden movable types.jpg`; `Carris Museum Printing Workshop - Carris Logo Sorts.jpg`; `Carris Museum Printing Workshop - Metal Sorts.jpg`; `Carris Museum Printing Workshop - Wooden Sorts.jpg`; `FLIA 2019 en Santa Fe - Argentina - Niamfrifruli - 05.jpg`; `Gujarati InScript Keyboard Layout.jpg`; `Hebrew keyboard layout2.png`; `Heritiera elata type specimen - 2023-08-22 - Andy Mabbett - 01.jpg`; `IPA chart 2020 id.svg`; `Image-to-ascii-art-test.png`; `Lectotype and the paralectotype of B. proximus.jpg`; `MacBook Pro Late 2008 keyboard, Thai Kedmanee layout.jpg`; `Matthew1831 05.jpg`; `Matthew1831 10.jpg`; `Printable ASCII characters.svg`; `Printing Press Machine.jpg`; `Printing machine at Caxton Press, Oswestry (1472862).jpg`; `Printing machine in press.jpg`; `SMS composition on feature phone.png`; `Screen Printing machine 2.jpg`; `Thai movable type on composing stick, Bangkok National Museum.jpg`; `Type specimens for Baliochila singularis form. martyni.jpg`; `Typographic composition.jpg`; `Unicode Web growth.svg`; `Wikipedia Logo as ASCII Art.png`
- **strings-e-texto** · licença GFDL 1.2: `2006 Holzlettern 026 23A.jpg`; `DorothyDressScreenTest.jpg`
- **strings-e-texto** · licença GPLv2: `Fish-shell-logo-ascii-black.svg`
- **strings-e-texto** · licença No restrictions: `Around South America with a sample case (1920) (14781511974).jpg`; `China, in a series of views - displaying the scenery, architecture, and social habits of that ancient empire (1843) (14761081914).jpg`; `Specimens of type, borders, ornaments, brass rules and cuts, etc. - catalogue of printing machinery and materials, wood goods, etc (1897) (14578951069).jpg`; `Specimens of type, borders, ornaments, brass rules and cuts, etc. - catalogue of printing machinery and materials, wood goods, etc (1897) (14579042319).jpg`; `Specimens of type, borders, ornaments, brass rules and cuts, etc. - catalogue of printing machinery and materials, wood goods, etc (1897) (14579076009).jpg`; `Specimens of type, borders, ornaments, brass rules and cuts, etc. - catalogue of printing machinery and materials, wood goods, etc (1897) (14763503424).jpg`; `Specimens of type, borders, ornaments, brass rules and cuts, etc. - catalogue of printing machinery and materials, wood goods, etc (1897) (14765287402).jpg`; `Specimens of type, borders, ornaments, brass rules and cuts, etc. - catalogue of printing machinery and materials, wood goods, etc (1897) (14765834795).jpg`

### Pessoa em cena / retrato (visão ou metadados)

| bloco | arquivo | motivo |
|---|---|---|
| strings-e-texto | `A Typesetters Sorting Case.jpg` | visão: a gravura mostra uma pessoa trabalhando na caixa de tipos; regra do lote é zero gente |
| strings-e-texto | `Keys of typewriter for fingers.png` | visão: a figura inclui pessoa/mãos; fora pela regra de zero gente |
| arquivos-e-io | `Macey Vertical Filing Cabinet 1903.jpg` | visão: ilustração de época com uma mulher usando o arquivo; pessoa em cena |
| iteradores-e-geradores | `Conveyor belt in shop inside Shibuya Sakura Stage.jpg` | visão: é um caixa de supermercado com atendente; gente em cena |
| iteradores-e-geradores | `Gfp-factory-assembly-line.jpg` | visão: operários na linha de montagem; gente em cena |
| iteradores-e-geradores | `P-61bs on assembly line - Northrop - 1944.jpg` | visão: trabalhadores na linha; gente em cena |
| iteradores-e-geradores | `Assembly line) Vicker Sons & Maxim Gun Factory LCCN2014680263.jpg` | visão: multidão de operários na fábrica; gente em cena |
| iteradores-e-geradores | `Iphone Line Setup in Tamil Nadu.jpg` | visão: trabalhadores no fundo da linha de montagem; gente em cena |
| iteradores-e-geradores | `Rodion Kutsaev 2015-04-09 (Unsplash).jpg` | visão: uma pessoa andando sobre o duto; gente em cena |
| iteradores-e-geradores | `Mechanized P-38 conveyor lines.jpg` | metadados: categoria de mãos/pessoas na cena, evitado por precaução |
| projeto-python | `George Engelmann - botanical notebook 28 - Quercus (IA mobot31753 0000 0005).jpg` | visão: retrato de George Engelmann ao lado do texto botânico; retrato de pessoa |
| projeto-python | `Toledo Central High School - Drafting Class, Toledo, Ohio (approximately 1915).jpg` | visão: turma de desenho técnico posando; retratos de estudantes |
| projeto-python | `Drafter at work.jpg` | metadados: mulher desenhando, categoria de pessoas trabalhando |
| projeto-python | `Don Blomquist and Marie Tharp at drafting table.jpg` | metadados: pessoas no título e na categoria; retrato de gente |
| projeto-python | `HAL WB03.jpg` | metadados: categoria "Men at work" |

### Fora do tema, procedência ou tom

| bloco | arquivo | motivo |
|---|---|---|
| projeto-python | `EFTA00002618 - Cluttered workshop with tools hanging on walls copy.jpg` | procedência (arquivos do DOJ) inadequada para uma página de curso, apesar da licença PD |
| projeto-python | `EFTA00002749 - Dimly lit workshop with tools hanging on a blue wall.jpg` | procedência (arquivos do DOJ) inadequada para uma página de curso, apesar da licença PD |
| projeto-python | `EFTA00002750 - Cluttered workshop with blue walls tools hanging on a blue wall.jpg` | procedência (arquivos do DOJ) inadequada para uma página de curso, apesar da licença PD |
| projeto-python | `Lodz - Great synagogue - Architect drawing of basement.jpg` | tema sensível: planta de sinagoga destruída; preterida em favor de pranchas neutras |

### Não verificadas (429 no download do arquivo original)

| bloco | arquivo | motivo |
|---|---|---|
| strings-e-texto | `Codepage-437 (cropped).png` | não verificada: download devolveu HTTP 429 (arquivo menor que 960px volta como URL ORIGINAL na API e o Commons limita download de original por cliente não-navegador); conferir antes de usar |
| strings-e-texto | `Ascii art cube.png` | não verificada: download devolveu HTTP 429 (arquivo menor que 960px volta como URL ORIGINAL na API e o Commons limita download de original por cliente não-navegador); conferir antes de usar |
| arquivos-e-io | `Hollerith punched card.jpg` | não verificada: download devolveu HTTP 429 (arquivo menor que 960px volta como URL ORIGINAL na API e o Commons limita download de original por cliente não-navegador); conferir antes de usar |
| iteradores-e-geradores | `Belt-conveyor-handling.jpg` | não verificada: download devolveu HTTP 429 (arquivo menor que 960px volta como URL ORIGINAL na API e o Commons limita download de original por cliente não-navegador); conferir antes de usar |
| iteradores-e-geradores | `Sun-Conveyorbelt.jpg` | não verificada: download devolveu HTTP 429 (arquivo menor que 960px volta como URL ORIGINAL na API e o Commons limita download de original por cliente não-navegador); conferir antes de usar |

### Fora do tema (candidatas que a busca trouxe e não servem)

Mobiliário de época que não é arquivo de escritório (cômodas, armários de luxo do MET), gráficos populacionais, PDFs de teses, manuais de dynamo do século XIX, marcadores de duto rodoviários, retratos de presidentes em gabinete e afins: presentes na colheita bruta, descartados antes da folha de contato por não terem relação com o degrau do bloco. A colheita bruta completa fica no scratch da sessão (2 rodadas de busca + 1 de cobertura), não versionada.

**Totais:** 42 candidatas inline + 18 capas = 60. Status HTTP das 60 conferências: 200: 60.
