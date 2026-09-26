# C1: banco de mídia PT-BR (novo Campo 1 — Matemática)

Data da pesquisa: 2026-09-26 (UTC). Idioma: PT-BR. Escopo: banco de vídeo em português para os temas do redesenho do C1. Trabalho de pesquisa, sem build.

Verificação feita agora, com agente próprio:

- Toda URL de vídeo foi aberta (HTTP 200 com User-Agent de navegador) e passou pelo oEmbed (`youtube.com/oembed`), com título e autor conferidos contra o resultado da busca. Nenhum item deste arquivo falhou em nenhum dos dois testes.
- Toda playlist foi aberta como página (HTTP 200) e título, número de vídeos e canal foram lidos da própria página.
- Zero URL inventada: cada ID saiu de busca real no YouTube (busca com `hl=pt&gl=BR`, filtro de playlist onde era o caso) e foi conferido um a um. Nenhum candidato foi descartado por estar morto: todos os listados estão vivos.
- Dedup contra `data/videos.pt.json` (288 blocos): a coluna Dedup diz "livre" ou "já usado no bloco X". Nenhum vídeo do banco repete outro.
- Imagens do Wikimedia Commons verificadas pela API (`action=query&prop=imageinfo&iiprop=url|extmetadata|iiurlwidth=960`), todas domínio público ou CC0, com crédito e `creditUrl`; `thumburl` copiada verbatim da API.
- Regra de prosa respeitada: sem travessão em texto corrido (só aparece em "Campo 1 — Matemática", como título).

Sumário do banco: 18 temas; 108 candidatos de vídeo em tabela mais 1 reserva verificada; 39 séries/playlists; 4 imagens de diagrama (domínio público ou CC0); as 30 entradas atuais do C1 auditadas (27 vídeos e 3 playlists).

## 1. Candidatos por tema

Colunas: título exato (oEmbed) e ID; canal (autor do oEmbed); tipo (aula completa, explainer ou curiosidade); nível de entrada; oEmbed (200 com título e autor conferidos, todos ok); dedup nesta rodada. URL no formato `https://www.youtube.com/watch?v=<ID>`.

Mapa tema para bloco do C1 de hoje (o redesenho pode renomear blocos; o conteúdo é que manda): tema 1 em fracoes-porcentagem; tema 2 em potencias-raizes; tema 3 em algebra-basica; tema 4 em notacao-matematica; tema 5 em funcoes-e-graficos; tema 6 em conjuntos-funcoes; temas 7 e 8 em logica-discreta; temas 9 e 10 em combinatoria-inducao (indução também alimenta recorrencias-series); tema 11 em teoria-numeros; temas 12 e 13 em prob-estatistica; tema 14 em algebra-linear; temas 15 e 16 em calculo-otimizacao; tema 17 em grafos-intro; tema 18 em big-o e recorrencias-series.

| Tema | Candidatos na tabela | Canais principais |
|---|---|---|
| Tema 1: frações, porcentagem e razão | 6 | UNIVESP, Professor Ferretto, Matemática Rio (Rafael Procopio), Me Salva! |
| Tema 2: potências, raízes e logaritmos | 6 | UNIVESP, Matemática Rio (Rafael Procopio), Professor Ferretto, Grings (canal omatematico.com) |
| Tema 3: álgebra básica e equações | 6 | UNIVESP, Professor Ferretto, Equaciona (Paulo Pereira) |
| Tema 4: notação matemática (símbolos, somatórios, índices) | 6 | Prof. Murakami, Khan Academy Brasil, Principia Matemática, Matemática Rio (Rafael Procopio) |
| Tema 5: funções e gráficos | 6 | UNIVESP, Portal da Matemática OBMEP, Matemática Rio (Rafael Procopio), Professor Ferretto |
| Tema 6: conjuntos e relações | 6 | UNIVESP, Matemática Rio (Rafael Procopio), Professor Ferretto, Pense Matemática com Professor Orestes |
| Tema 7: lógica (proposições, quantificadores, inferência) | 6 | UNIVESP, Equaciona (Paulo Pereira), Matemática Rio (Rafael Procopio) |
| Tema 8: provas (técnicas) | 6 | UNIVESP, Portal da Matemática OBMEP, Prof. Rudini Sampaio, Professor Douglas Maioli |
| Tema 9: indução | 6 | UNIVESP, Matemática Rio (Rafael Procopio), Professor Douglas Maioli, IMPA |
| Tema 10: combinatória | 6 | Portal da Matemática OBMEP, Professor Ferretto, Equaciona (Paulo Pereira), UNIVESP |
| Tema 11: teoria dos números | 6 | UNIVESP, IMPA, Portal da Matemática OBMEP, Bruno Glasses Matemática |
| Tema 12: probabilidade | 6 | UNIVESP, Professor Douglas Maioli, Equaciona (Paulo Pereira), Portal da Matemática OBMEP |
| Tema 13: estatística descritiva | 6 | UNIVESP, Dicasdemat Sandro Curió, Professor Ferretto, Professor Douglas Maioli |
| Tema 14: álgebra linear | 6 | UNIVESP, Grings (canal omatematico.com), Matemateca - Ester Velasquez |
| Tema 15: cálculo (derivadas) | 6 | Canal USP, UNIVESP, Equaciona (Paulo Pereira), Grings (canal omatematico.com) |
| Tema 16: otimização | 6 | Canal USP, UNIVESP, Equaciona (Paulo Pereira), Grings (canal omatematico.com) |
| Tema 17: grafos | 6 | UNIVESP, Bóson Treinamentos, PIC OBMEP (Programa de Iniciação Científica da OBMEP), Professor Douglas Maioli |
| Tema 18: assintótica e recorrências | 6 | UNIVESP, Bóson Treinamentos, Código Fonte TV, Programação Dinâmica |

### Tema 1: frações, porcentagem e razão

Cobre: frações, números decimais, porcentagem, razão e proporção, regra de três.

| Vídeo (título exato) | ID | Canal | Tipo | Nível | oEmbed | Dedup |
|---|---|---|---|---|---|---|
| Matemática - Aula 5 - Frações e Porcentagem | `MYJS5dJR73s` | UNIVESP | aula completa | ensino médio / básico | ok | livre |
| Matemática Básica - Porcentagem | `RSs7GY-0Itw` | UNIVESP | aula completa | básico | ok | livre |
| Matemática Básica - Aula 13 - Frações (parte 1) | `i2GEeGSrZ_E` | Professor Ferretto | aula completa | básico | ok | livre |
| RAZÃO E PROPORÇÃO (Parte 1): Propriedades e Conceitos \| Matemática Básica - Aula 24 | `uIulBEk8gcM` | Professor Ferretto | aula completa | básico | ok | livre |
| 🔴 PORCENTAGEM 👉 Introdução e Dicas Rápidas e Fáceis \| MAB #63 | `Nifqays8Auo` | Matemática Rio (Rafael Procopio) | aula completa | básico | ok | livre |
| Me Salva! FIN04 - Porcentagem: teoria, taxa percentual, proporção e taxa decimal | `jNDdP9d6lr0` | Me Salva! | explainer | básico | ok | livre |

Leitura: fração + porcentagem + razão cobrem o piso do bloco; a UNIVESP dá a fração e a porcentagem em aula de curso, o Ferretto dá a razão e a proporção em curso próprio, o Me Salva fecha com a teoria curta de taxa percentual.

### Tema 2: potências, raízes e logaritmos

Cobre: potenciação, radiciação, radicais, logaritmo (definição e propriedades).

| Vídeo (título exato) | ID | Canal | Tipo | Nível | oEmbed | Dedup |
|---|---|---|---|---|---|---|
| Matemática - Aula 6 - Potenciação | `mKi8HsOyPbg` | UNIVESP | aula completa | básico | ok | livre |
| Matemática - Aula 9 - Logaritmos (Parte 1) | `EU6fKjdm-5E` | UNIVESP | aula completa | básico | ok | livre |
| ⭐ Aula de POTENCIAÇÃO E RADICIAÇÃO da Matemática Básica DESBUGADA + Rafael Procopio + Paulo Pereira | `rTuTYBYNQaU` | Matemática Rio (Rafael Procopio) | aula completa | básico | ok | livre |
| POTENCIAÇÃO: Definição e Propriedades \| Matemática Básica - Aula 6 | `4Vfw1XiHTpM` | Professor Ferretto | aula completa | básico | ok | livre |
| Logaritmo: Introdução Parte 1 (Aula 1 de 14) | `esdFuyG7zGs` | Professor Ferretto | aula completa | básico | ok | livre |
| GRINGS - Logaritmo : Introdução - ( aula 1 ) | `DoajC1XZx0Y` | Grings (canal omatematico.com) | aula completa | básico | ok | livre |

Reserva verificada do tema: O que é um logaritmo? De onde vem e para que serve? (`y19Exha75sM`, Principia Matemática, curiosidade).

Leitura: a UNIVESP cobre potenciação e abre logaritmo; a Matemática Rio junta potenciação e radiciação na mesma aula; o Grings e o Ferretto fecham logaritmo por dois estilos diferentes.

### Tema 3: álgebra básica e equações

Cobre: equações do 1º grau, equações do 2º grau (Bhaskara), sistemas de equações, manipulação algébrica.

| Vídeo (título exato) | ID | Canal | Tipo | Nível | oEmbed | Dedup |
|---|---|---|---|---|---|---|
| Matemática - Aula 18 - Equações e inequações do 1º grau | `s5NXtCqH_ds` | UNIVESP | aula completa | básico | ok | livre |
| EQUAÇÃO DO 1º GRAU: Teoria e Interpretação \| Matemática Básica - Aula 14 | `Tu08PYjt-2Q` | Professor Ferretto | aula completa | básico | ok | já usado em C1 algebra-basica |
| Matematica Básica - Aula 36 - Equação do 2° Grau | `ss2VqSeqRQI` | Professor Ferretto | aula completa | básico | ok | livre |
| SISTEMAS DE EQUAÇÕES DO 1º GRAU: Método de Adição e Substituição \| Matemática Básica - Aula 15 | `oT4k6bhB4Dk` | Professor Ferretto | aula completa | básico | ok | livre |
| EQUAÇÃO DO 1º GRAU - 🔺TÓPICOS EM ÁLGEBRA (MÓDULO 14) | `K0ICCzkfxFU` | Equaciona (Paulo Pereira) | aula completa | básico | ok | livre |
| 🔴 SISTEMAS - CONCEITOS BÁSICOS (EQUAÇÃO LINEAR) | `mw0mEZ4DBsk` | Equaciona (Paulo Pereira) | aula completa | básico | ok | livre |

Leitura: a UNIVESP dá o par equações e inequações; o Ferretto cobre 1º grau, 2º grau e sistemas em aulas de curso; o Equaciona entra com a leitura de sistema como equação linear.

### Tema 4: notação matemática (símbolos, somatórios, índices)

Cobre: símbolos matemáticos, somatório sigma, índice do somatório, produtório.

| Vídeo (título exato) | ID | Canal | Tipo | Nível | oEmbed | Dedup |
|---|---|---|---|---|---|---|
| NOTAÇÃO DE SOMATÓRIO | `tXkgLcaJuhw` | Prof. Murakami | aula completa | superior | ok | já usado em C1 notacao-matematica |
| Notação Sigma para somatórios | `kCbfPGFQlOY` | Khan Academy Brasil | explainer | básico | ok | livre |
| SOMATÓRIO DO ZERO: ENTENDA O QUE É DE UMA VEZ | `AyZCHk9_BPg` | Principia Matemática | aula completa | básico | ok | livre |
| Símbolos Matemáticos \| MAB #3 | `PN0cASQhkhk` | Matemática Rio (Rafael Procopio) | aula completa | básico | ok | livre |
| Matemática Discreta - UFC - Somatórios (aula 01) | `i-nT6bsulW0` | Prof. Rudini Sampaio | aula completa | superior | ok | livre |
| SOMATÓRIO E ÍNDICE MUDO - APRENDA COM EXEMPLOS \| EXERCÍCIOS RESOLVIDOS \| AULA 3 | `CT7Qfs0Nop8` | Otavio Roriz | aula completa | superior | ok | livre |

Leitura: tema com menos oferta boa em PT: a aposta mais segura é Khan Academy (sigma) mais Matemática Rio (símbolos) mais a aula universitária do Rudini Sampaio (UFC) para a notação com rigor.

### Tema 5: funções e gráficos

Cobre: plano cartesiano, função, domínio e imagem, gráficos de funções.

| Vídeo (título exato) | ID | Canal | Tipo | Nível | oEmbed | Dedup |
|---|---|---|---|---|---|---|
| Cálculo I - Aula 02 - Funções de uma variável e seus gráficos | `msu-IxpSZG0` | UNIVESP | aula completa | superior (calculo 1) | ok | livre |
| Funções: Conceitos Básicos - Aula 59 | `DytqpyUMRm0` | Portal da Matemática OBMEP | aula completa | básico | ok | livre |
| Pré-Cálculo 19 - FUNÇÕES: ESBOÇO DO GRÁFICO DE VÁRIAS FUNÇÕES | `38mBrY0uJcI` | Matemática Rio (Rafael Procopio) | aula completa | ensino médio | ok | livre |
| Funções: Noções Básicas de Plano Cartesiano (Aula 4 de 15) | `iC4q1AGeN5A` | Professor Ferretto | aula completa | básico | ok | já usado em C1 funcoes-e-graficos |
| Funções: Construção de Gráficos (Aula 5 de 15) | `K7wtLRXGLJw` | Professor Ferretto | aula completa | básico | ok | livre |
| Aula 02 Cálculo I - Revisão de Funções | `ruc5eKGbzak` | Professor Douglas Maioli | aula completa | superior (calculo 1) | ok | livre |

Leitura: a UNIVESP dá funções e gráficos como aula de Cálculo I; o Portal da Matemática dá o conceito básico; a Matemática Rio mostra o esboço de várias funções no mesmo quadro.

### Tema 6: conjuntos e relações

Cobre: conjuntos, operações entre conjuntos, diagrama de Venn, relações binárias, produto cartesiano.

| Vídeo (título exato) | ID | Canal | Tipo | Nível | oEmbed | Dedup |
|---|---|---|---|---|---|---|
| Matemática Básica - Noções iniciais de Conjuntos – Parte 1 | `yzpiMJW3CzM` | UNIVESP | aula completa | básico | ok | livre |
| Matemática - Teoria dos Conjuntos - Parte 1 | `XuNrSHDOGvQ` | UNIVESP | aula completa | básico | ok | livre |
| Fundamentos Matemáticos para Computação - Relações Binárias | `9VRO69il5RI` | UNIVESP | aula completa | superior | ok | livre |
| Operações com Conjuntos: União, Interseção, Diferença e Complementar \| MEM #4 | `nmfjES8HmC4` | Matemática Rio (Rafael Procopio) | aula completa | básico | ok | livre |
| Conjuntos: Introdução (Aula 1 de 4) | `0aUEDxYjZg8` | Professor Ferretto | aula completa | básico | ok | já usado em C1 conjuntos-funcoes |
| Relações Binárias e Produto Cartesiano - Funções - Aula 01 | `Uw24jbXmb7c` | Pense Matemática com Professor Orestes | aula completa | ensino médio | ok | livre |

Leitura: a UNIVESP cobre conjuntos e relações binárias em três aulas; a Matemática Rio fecha as operações com Venn; o Ferretto dá a introdução de ensino médio.

### Tema 7: lógica (proposições, quantificadores, inferência)

Cobre: proposições, conectivos, tabela verdade, tautologia, quantificadores.

| Vídeo (título exato) | ID | Canal | Tipo | Nível | oEmbed | Dedup |
|---|---|---|---|---|---|---|
| Fundamentos Matemáticos da Computação - Aula 02 - Lógica proposicional | `THieoMyTrLs` | UNIVESP | aula completa | superior | ok | já usado em tabelas-verdade |
| LÓGICA: PROPOSIÇÕES, VALOR LÓGICO, PRINCÍPIOS LÓGICOS  E NEGAÇÃO | `PltqUuwR9ec` | Equaciona (Paulo Pereira) | aula completa | concursos | ok | livre |
| LÓGICA: CONECTIVOS LÓGICOS | `i8jbzEWEOYk` | Equaciona (Paulo Pereira) | aula completa | concursos | ok | livre |
| LÓGICA: QUANTIFICADORES | `h_TMnWbI9pg` | Equaciona (Paulo Pereira) | explainer | concursos | ok | livre |
| 🧠 TABELA VERDADE, NÚMERO DE LINHAS, TAUTOLOGIA, CONTRADIÇÃO E CONTINGÊNCIA \| Curso de RLM \| Aula 11 | `ACox-jPq0lw` | Matemática Rio (Rafael Procopio) | aula completa | concursos | ok | livre |
| 🧠 QUANTIFICADORES LÓGICOS: Todo, Nenhum, Existe, Algum, etc \| Curso de RLM \| Aula 13 | `zr7vjCc6o3Y` | Matemática Rio (Rafael Procopio) | aula completa | concursos | ok | livre |

Leitura: a UNIVESP abre com lógica proposicional de curso; o Equaciona cobre proposições, conectivos e quantificadores em aulas curtas; a Matemática Rio entra com a tabela verdade de concurso, que é treino de manipulação.

### Tema 8: provas (técnicas)

Cobre: demonstração direta, contrapositiva, redução ao absurdo, estrutura de teorema.

| Vídeo (título exato) | ID | Canal | Tipo | Nível | oEmbed | Dedup |
|---|---|---|---|---|---|---|
| Fundamentos Matemáticos para Computação - Técnicas de Demonstração | `6k3mTyaRfd4` | UNIVESP | aula completa | superior | ok | livre |
| Como Provar? | `Ib0qTQawLqw` | Portal da Matemática OBMEP | explainer | ensino médio | ok | livre |
| Prova por Redução ao Absurdo | `E89vPUjLe-Q` | Portal da Matemática OBMEP | aula completa | ensino médio | ok | livre |
| Matemática Discreta - UFC - Métodos de Demonstração (aula 01) | `rNC4vDbDt4k` | Prof. Rudini Sampaio | aula completa | superior | ok | livre |
| Aula 7 - Técnicas de Demonstrações (Parte Demonstração) - Fundamentos Matemáticos para Computação | `dqTqguWTC8I` | Professor Douglas Maioli | aula completa | superior | ok | livre |
| Lógica Matemática - Demonstrações: direta, contrapositiva e por absurdo (contradição) - Aula 237 | `MhsOfJ8VZhU` | Professor Estrada | aula completa | superior | ok | livre |

Leitura: a UNIVESP dá a aula de técnicas de demonstração do curso de computação; o Portal da Matemática (IMPA) dá a versão de ensino médio; o Rudini Sampaio (UFC) dá a versão universitária completa.

### Tema 9: indução

Cobre: princípio de indução, passo base, passo indutivo, indução em somas e divisibilidade.

| Vídeo (título exato) | ID | Canal | Tipo | Nível | oEmbed | Dedup |
|---|---|---|---|---|---|---|
| Fundamentos Matemáticos da Computação - Aula 07 - Indução matemática | `C3Qyl25a1h8` | UNIVESP | aula completa | superior | ok | livre |
| PIF - PRINCÍPIO DA INDUÇÃO FINITA - Indução Matemática \| Matemática Rio | `PzHYlqL4Hpw` | Matemática Rio (Rafael Procopio) | aula completa | ensino médio | ok | livre |
| Aula 8 - Princípio da Indução Finita (Parte Demonstração) - Fundamentos Matemáticos para Computação | `7kvOH98Yf5s` | Professor Douglas Maioli | aula completa | superior | ok | livre |
| PAPMEM - Julho de 2018 - Princípio da Indução | `xoE4JCIUKkA` | IMPA | aula completa | formacao de professores | ok | livre |
| Indução Matemática - Aula 1 - Princípio de Indução Matemática | `bhfhmre-QxU` | PIC OBMEP (Programa de Iniciação Científica da OBMEP) | aula completa | ensino médio | ok | livre |
| Demonstração por indução | `r0K-0tctqLM` | Khan Academy Brasil | explainer | básico | ok | livre |

Leitura: a UNIVESP e o PIC OBMEP (Portal da Matemática) dão a mesma indução em dois cortes; a Matemática Rio e o Maioli fecham em estilo de aula de concurso e de curso universitário.

### Tema 10: combinatória

Cobre: princípio fundamental da contagem, fatorial, permutação, arranjo, combinação.

| Vídeo (título exato) | ID | Canal | Tipo | Nível | oEmbed | Dedup |
|---|---|---|---|---|---|---|
| Análise Combinatória - Princípio Fundamental da Contagem - Aula 01 | `ReSV1ZHR0iA` | Portal da Matemática OBMEP | aula completa | ensino médio | ok | livre |
| Análise Combinatória - Fatorial e Permutação Simples - Aula 04 | `BB9Qkmf0prY` | Portal da Matemática OBMEP | aula completa | ensino médio | ok | livre |
| Análise Combinatória - Arranjo x Combinação | `1_NDuhynkoQ` | Professor Ferretto | explainer | ensino médio | ok | livre |
| PFC - Princípio Fundamental da Contagem | `a0GcRAWcoUY` | Equaciona (Paulo Pereira) | aula completa | ensino médio | ok | livre |
| Lógica e Matemática Discreta - Aula 14 - Princípio Fundamental da Contagem - Parte II | `zDlNYWeKN9E` | UNIVESP | aula completa | superior | ok | livre |
| PRINCÍPIO FUNDAMENTAL DA CONTAGEM PFC \| ANÁLISE COMBINATÓRIA \| | `xC9RNdce-mg` | Gis com Giz | aula completa | básico | ok | já usado em C1 combinatoria-inducao |

Leitura: o Portal da Matemática (IMPA) dá o curso em aulas curtas; o Ferretto e o Equaciona dão o mesmo conteúdo em aula única; a UNIVESP entra com a contagem dentro da matemática discreta.

### Tema 11: teoria dos números

Cobre: divisibilidade, números primos, MDC, divisão euclidiana, congruência modular.

| Vídeo (título exato) | ID | Canal | Tipo | Nível | oEmbed | Dedup |
|---|---|---|---|---|---|---|
| Teoria dos Números – Aula 01 - Origem dos números e sistemas de numeração | `zXNMbGle0OQ` | UNIVESP | aula completa | superior | ok | livre |
| Teoria dos Números - Aula 05 - Divisibilidade -  Máximo Divisor Comum | `dEq81ItGcKg` | UNIVESP | aula completa | superior | ok | livre |
| Teoria dos Números - Aula 08 - Números primos distribuição e conjecturas | `Q2kXPBeEEH4` | UNIVESP | aula completa | superior | ok | livre |
| Diego Marques (UnB) Teoria dos Números - Aula 01 | `Ks_A0B0IHUg` | IMPA | aula completa | pos-graduacao | ok | livre |
| Teorema da Divisão Euclidiana – Aula 65 | `kyJpP_-_L_k` | Portal da Matemática OBMEP | aula completa | ensino médio | ok | livre |
| Aula 01 Introdução à Congruência Modular (módulo m) | `wpiaznK6U2Y` | Bruno Glasses Matemática | explainer | ensino médio | ok | já usado em C1 teoria-numeros |

Leitura: a UNIVESP tem curso próprio de teoria dos números; o IMPA tem a aula do Diego Marques; o Portal da Matemática cobre divisão euclidiana; o Bruno Glasses dá a congruência em 6 minutos.

### Tema 12: probabilidade

Cobre: espaço amostral, axiomas, probabilidade condicional, independência, Bayes.

| Vídeo (título exato) | ID | Canal | Tipo | Nível | oEmbed | Dedup |
|---|---|---|---|---|---|---|
| Estatística e Probabilidade - Probabilidade condicional e independência | `EbM4iOL56FE` | UNIVESP | aula completa | superior | ok | livre |
| Estatística e Probabilidade - Probabilidade: Exemplos resolvidos | `oY9u8N7F0CI` | UNIVESP | aula completa | superior | ok | livre |
| Probabilidade Aula 02 - Introdução à Probabilidade | `u8Ltc5645Nk` | Professor Douglas Maioli | aula completa | superior | ok | livre |
| Probabilidade Aula 12 - Teorema de Bayes | `dWdyxWQrxAY` | Professor Douglas Maioli | aula completa | superior | ok | livre |
| PROBABILIDADE CONDICIONAL | `uo16XTg2CIQ` | Equaciona (Paulo Pereira) | explainer | ensino médio | ok | livre |
| Probabilidade - Probabilidade Condicional e Multiplicação de Probabilidades, parte 1 - Aula 83 | `rBP8qYAd01M` | Portal da Matemática OBMEP | aula completa | ensino médio | ok | livre |

Leitura: a UNIVESP dá axiomas, exemplos e condicional; o Maioli dá introdução e Bayes em curso de engenharia; o Equaciona e o Portal da Matemática fecham a condicional em aula curta.

### Tema 13: estatística descritiva

Cobre: população e amostra, variáveis, média, mediana, moda, variância, desvio padrão.

| Vídeo (título exato) | ID | Canal | Tipo | Nível | oEmbed | Dedup |
|---|---|---|---|---|---|---|
| Estatística - Aula 01 - Introdução à estatística | `FDN6lXBj5Oo` | UNIVESP | aula completa | superior | ok | livre |
| Estatística e Probabilidade - Introdução à estatística descritiva | `AI8IoN0donI` | UNIVESP | aula completa | superior | ok | livre |
| Estatística - Aula 15 - Medidas de posição e dispersão | `UYxzHu6UHA8` | UNIVESP | aula completa | superior | ok | livre |
| ESTATÍSTICA  \| Média \| Moda \| Mediana I Desvio Padrão | `mSk2vjGXA90` | Dicasdemat Sandro Curió | explainer | básico | ok | livre |
| Estatística - Média, Moda e Mediana | `2KjlM-5FVqA` | Professor Ferretto | explainer | básico | ok | livre |
| Probabilidade e Estatística Aula 01 - O que é Estatística? | `snXf8YT7L3U` | Professor Douglas Maioli | aula completa | superior | ok | livre |

Leitura: a UNIVESP tem a sequência de estatística descritiva; o Maioli abre o curso com o porquê; Sandro Curió e Ferretto dão o resumo de medidas em vídeo curto para revisão.

### Tema 14: álgebra linear

Cobre: matrizes, determinantes, vetores, espaço vetorial, transformação linear.

| Vídeo (título exato) | ID | Canal | Tipo | Nível | oEmbed | Dedup |
|---|---|---|---|---|---|---|
| Álgebra Linear - Aula 01 - Matrizes e Determinantes  (Parte 1) | `r1o7RryS8WM` | UNIVESP | aula completa | superior | ok | já usado em C1 algebra-linear |
| Álgebra Linear - Aula 05 - Vetores e espaço vetorial | `FAJ5DFY6d0k` | UNIVESP | aula completa | superior | ok | livre |
| Álgebra Linear - Aula 07 - Transformações Lineares | `FcNZNzdOugY` | UNIVESP | aula completa | superior | ok | livre |
| Grings - Álgebra Linear - Espaço Vetorial -  ( Parte 1 ) | `e8kAs458cVI` | Grings (canal omatematico.com) | aula completa | superior | ok | livre |
| GRINGS -  Introdução a Transformação Linear  - ( Aula 44) | `O3rou_UUIIg` | Grings (canal omatematico.com) | aula completa | superior | ok | livre |
| Entenda Espaços Vetoriais: Definição e Axiomas \| Álgebra Linear | `oNizcoqyCcc` | Matemateca - Ester Velasquez | aula completa | superior | ok | livre |

Leitura: a UNIVESP cobre matrizes, espaço vetorial e transformação linear em três aulas; o Grings dá o mesmo em curso próprio; a Matemateca entra por axiomas em vídeo de 15 minutos.

### Tema 15: cálculo (derivadas)

Cobre: limite, definição de derivada, regras de derivação, cadeia.

| Vídeo (título exato) | ID | Canal | Tipo | Nível | oEmbed | Dedup |
|---|---|---|---|---|---|---|
| Cálculo I - Aula 1 (1/3) - Panorama do Cálculo Diferencial e Integral | `WgHUHPlJETs` | Canal USP | aula completa | superior | ok | livre |
| Cálculo I - Aula 6 (3/3) Derivadas: definição, propriedades e alguns primeiros exemplos." | `8t5IE7BGKUU` | Canal USP | aula completa | superior | ok | livre |
| Cálculo I - Aula 07 - Regras de Derivação (parte 1) | `6LRuQCqIYls` | UNIVESP | aula completa | superior | ok | livre |
| 📚 Derivada - Definição e Cálculo - Cálculo 1 (#16) | `cWBEMN75IMc` | Equaciona (Paulo Pereira) | aula completa | superior | ok | livre |
| 📚 REGRAS DE DERIVAÇÃO -  Cálculo 1 (#18) | `2NBVVW3XvZc` | Equaciona (Paulo Pereira) | aula completa | superior | ok | livre |
| Grings - Curso básico de derivadas - Aula 1 | `Nwy4NILJDxw` | Grings (canal omatematico.com) | aula completa | superior | ok | livre |

Leitura: o Canal USP dá o panorama e a definição; a UNIVESP dá as regras de derivação; o Equaciona e o Grings dão o mesmo em aulas curtas de curso próprio.

### Tema 16: otimização

Cobre: máximos e mínimos, pontos críticos, teste da primeira e da segunda derivada, problemas de otimização.

| Vídeo (título exato) | ID | Canal | Tipo | Nível | oEmbed | Dedup |
|---|---|---|---|---|---|---|
| Cálculo I - Aula 20 (1/3) Problemas de otimização | `2myFQaIiMac` | Canal USP | aula completa | superior | ok | livre |
| Cálculo I - Aula 14 - Pontos de máximo e pontos de mínimo | `57KmW0Gne9s` | UNIVESP | aula completa | superior | ok | livre |
| Cálculo I - Aula 18 - Cálculo de Máximos e Mínimos de uma Função e Concavidade | `7oHKPyNSWc4` | UNIVESP | aula completa | superior | ok | livre |
| 📚 MÁXIMOS E MÍNIMOS (Por DERIVADA) - Cálculo 1 (#34) | `dDwWaoJlSlA` | Equaciona (Paulo Pereira) | aula completa | superior | ok | livre |
| Grings - Máximos, Mínimos, Modelagem e Otimização - Aula 2 | `Gp2OQaVOTNY` | Grings (canal omatematico.com) | aula completa | superior | ok | livre |
| Aplicação de Derivadas: Otimização \| Cálculo 1 | `8KWDPI5M6ho` | Matemateca - Ester Velasquez | aula completa | superior | ok | livre |

Leitura: o Canal USP dá o problema de otimização dentro do Cálculo I; a UNIVESP cobre máximo e mínimo em duas aulas; o Equaciona e o Grings fecham com o teste das derivadas.

### Tema 17: grafos

Cobre: grafo, vértice e aresta, grau, representação, tipos de grafo.

| Vídeo (título exato) | ID | Canal | Tipo | Nível | oEmbed | Dedup |
|---|---|---|---|---|---|---|
| Estrutura de Dados - Aula 23 - Grafos - Conceitos básicos | `MC0u4f334mI` | UNIVESP | aula completa | superior | ok | já usado em treewidth-fpt |
| Projeto e Análise de Algoritmos - Aula 11 - Conceitos básicos e representação de grafos | `b9EEZcLoWko` | UNIVESP | aula completa | superior | ok | livre |
| O que é a Teoria dos Grafos - Introdução - 01 | `dVXP8lAcE7M` | Bóson Treinamentos | explainer | básico | ok | já usado em ordenacao-grafos |
| Introdução à Teoria dos Grafos - Aula 1 - O que é um grafo? | `Frmwdter-vQ` | PIC OBMEP (Programa de Iniciação Científica da OBMEP) | aula completa | ensino médio | ok | livre |
| Introdução aos Grafos - Aula 01 de Teoria dos Grafos | `T6yKp82k9vM` | Professor Douglas Maioli | aula completa | superior | ok | livre |
| PAPMEM - Janeiro de 2019 - Grafos | `fGxU8IrIgvE` | IMPA | aula completa | formacao de professores | ok | livre |

Leitura: a UNIVESP cobre conceitos e representação em duas aulas; o PIC OBMEP (Portal da Matemática) dá a introdução de escola; o Maioli e o IMPA dão a versão de graduação e de formação de professor.

### Tema 18: assintótica e recorrências

Cobre: notação O, Omega e Theta, complexidade, algoritmos recursivos, relação de recorrência.

| Vídeo (título exato) | ID | Canal | Tipo | Nível | oEmbed | Dedup |
|---|---|---|---|---|---|---|
| Projeto e Análise de Algoritmos - Aula 02 - Análise assintótica: ordens O, Ω e Θ - Parte I | `ojCAnD7vrOY` | UNIVESP | aula completa | superior | ok | já usado em C1 big-o |
| Projeto e Análise de Algoritmos - Recorrência e relações de recorrência em algoritmos | `CEg7Tl5Er30` | UNIVESP | aula completa | superior | ok | livre |
| O que é a Notação Big O em Algoritmos | `JTIpS1WlgXg` | Bóson Treinamentos | explainer | básico | ok | livre |
| Big O Notation (Descubra Agora se Seus Algoritmos São Eficientes) // Dicionário do Programador | `RGD3iwqDdAE` | Código Fonte TV | curiosidade | básico | ok | livre |
| Notação do O Grande - Complexidade de Algoritmos II | `UQzCFkRbIrE` | Programação Dinâmica | aula completa | intermediario | ok | livre |
| Análise de Algoritmos - Algoritmos Recursivos e Relações de Recorrência (1/3) | `_YZFU3XDWeQ` | André Vignatti | aula completa | superior | ok | livre |

Leitura: a UNIVESP cobre assintótica e recorrência em duas aulas; o Bóson e o Código Fonte TV dão a versão de programador; o Vignatti (UFPR) dá recorrência com rigor.

Total de candidatos verificados nas tabelas acima: 108 (mais 1 reserva verificada).

## 2. Séries e playlists em PT-BR

Todas abertas agora (HTTP 200). Observação de dados: playlist entra no `videos.*.json` com `url` de playlist e PRECISA de `thumb` (o bloco de playlist no atlas usa `https://i.ytimg.com/vi/<videoId>/hqdefault.jpg`, ex. `hardware-software`), porque playlist não tem thumbnail própria no embed. As contagens abaixo foram lidas da página da playlist.

| Playlist (título na página) | URL | O que cobre | Vídeos | Canal |
|---|---|---|---|---|
| CICLO BÁSICO \| Matemática Básica | https://www.youtube.com/playlist?list=PLxI8Can9yAHesAmmrl5gKZ9wKotRU3dRW | curso de matemática básica da UNIVESP (números, frações, porcentagem, potenciação, equações) | 29 | UNIVESP |
| Matemática Básica - UNIVESP | https://www.youtube.com/playlist?list=PLrOyM49ctTx9pRhKP90mGKhBstkTnBQbp | aulas do curso de Matemática Básica da UNIVESP organizadas pelo professor tutor Douglas Maioli | 66 | Professor Douglas Maioli |
| Matemática Básica (Curso Completo) | https://www.youtube.com/playlist?list=PLTPg64KdGgYgFpOFt2TETLdEuBB4fvxxf | curso completo de matemática básica, do zero, com exercícios | 47 | Professor Ferretto |
| MAB - Curso de Matemática Básica | https://www.youtube.com/playlist?list=PL83s8LGM84J4mRCdgGKJaZh8KWFU7GgcO | curso de matemática básica do Procopio (aritmética, frações, proporção, álgebra inicial) | 105 | Matemática Rio (Rafael Procopio) |
| PROPORCIONALIDADE: Razão, Proporção, Regra de Três, Porcentagem | https://www.youtube.com/playlist?list=PL83s8LGM84J6WJEehPWCg3svyNm_ZaJ_P | razão, proporção, regra de três e porcentagem em sequência | 17 | Matemática Rio (Rafael Procopio) |
| Logaritmo (Curso Completo) | https://www.youtube.com/playlist?list=PLTPg64KdGgYiyW4u-g8y-dSkT1iz2cUKA | logaritmo do zero: definição, propriedades, equações | 17 | Professor Ferretto |
| ÁLGEBRA BÁSICA ou Introdução ao Cálculo Algébrico | https://www.youtube.com/playlist?list=PL83s8LGM84J41-Pa1_KNviiKyqsGq7stB | expressões algébricas, equações e manipulação | 10 | Matemática Rio (Rafael Procopio) |
| Engenharia Univesp - Geometria Analítica e Álgebra Linear - 03º Bimestre | https://www.youtube.com/playlist?list=PLxI8Can9yAHdDIbEMgrt1n-FdoQfLu2-t | sistemas lineares, vetores, matrizes, espaços vetoriais, transformações, autovalores | 28 | UNIVESP |
| Licenciatura em Matemática - Álgebra Linear - 14º Bimestre | https://www.youtube.com/playlist?list=PLxI8Can9yAHdUtWDKtTA9AmuICNyX9EIr | matrizes, determinantes, espaços vetoriais, bases, transformações lineares | 15 | UNIVESP |
| Álgebra Linear 1 | https://www.youtube.com/playlist?list=PLIEzh1OveCVczEZAjhVIVd7Qs-X8ILgnI | curso MAT3457 da Escola Politécnica da USP | 23 | Escola Politécnica da USP |
| Álgebra Linear - Prof. Grings | https://www.youtube.com/playlist?list=PLE6qFDd4x9w_Q3Dsh6j2i6Q1IxSyvyTnC | sistemas, escalonamento, vetores, base, transformação linear, autovalores (curso em formação) | 56 | Grings (canal omatematico.com) |
| CÁLCULO I - Limite, Derivada e Integral - Curso Completo | https://www.youtube.com/playlist?list=PL83s8LGM84J7Xgfq4t-IEHcg3fGSZkS9H | curso de cálculo I do Procopio: limite, derivada e integral | 10 | Matemática Rio (Rafael Procopio) |
| Cálculo I \| Aulas USP | https://www.youtube.com/playlist?list=PLAudUnJeNg4tr-aiNyYCXE46L3qEZ2Nzx | curso MAT2453 da USP (IME) gravado em sala, com listas no site do curso | 100 | Canal USP |
| Cálculo I | https://www.youtube.com/playlist?list=PL2D9B691A704C6F7B | curso de cálculo I da Unicamp gravado em 2012, com o professor Renato Pedrosa | 55 | UNIVESP |
| CÁLCULO 1 | https://www.youtube.com/playlist?list=PLEfwqyY2ox86LhxKybOY3_IG-7R5herLC | cálculo 1 em aulas curtas, do zero à integral | 60 | Equaciona (Paulo Pereira) |
| Álgebra Linear | https://www.youtube.com/playlist?list=PLrOyM49ctTx8jq2NR2ADeWSvMBOcZBO9q | álgebra linear universitária em aulas completas | 25 | Professor Douglas Maioli |
| Engenharia de Computação - Fundamentos Matemáticos da Computação - 11º Bimestre | https://www.youtube.com/playlist?list=PLxI8Can9yAHcXBgFryV0AV7LYdLR1skuF | lógica, conjuntos, relações, somatórios, indução, técnicas de prova e grafos (ementa da disciplina na própria playlist) | 14 | UNIVESP |
| Matemática Discreta (Fundamentos Matemáticos para Computação) | https://www.youtube.com/playlist?list=PLrOyM49ctTx-HWypJVvn_zMO1o7oOAfVx | matemática discreta completa: lógica, provas, indução, relações, contagem | 49 | Professor Douglas Maioli |
| Demonstrações Matemáticas - Fundamentos Matemáticos | https://www.youtube.com/playlist?list=PLrOyM49ctTx_GAAYvOCVTQKEBQFQ0AB-e | técnicas de demonstração em sequência curta | 9 | Professor Douglas Maioli |
| Introdução à Lógica Matemática | https://www.youtube.com/playlist?list=PL7RjLI0hJPfClF1VUbV6rxEKhisvGKeiI | lógica proposicional e de predicados com técnicas de prova (módulo do Portal da Matemática) | 46 | Portal da Matemática OBMEP (IMPA) |
| Licenciatura em Matemática \| Estatística e Probabilidade - 16º Bimestre | https://www.youtube.com/playlist?list=PLxI8Can9yAHeeWqe3m9HZFiBhT33Mfxew | estatística descritiva, probabilidade, variáveis aleatórias (ementa na própria playlist) | 15 | UNIVESP |
| Eixo de computação \| Estatísticas e probabilidade | https://www.youtube.com/playlist?list=PLxI8Can9yAHevxab8uTsc_pPzDuL7_i3l | estatística e probabilidade no eixo de computação | 19 | UNIVESP |
| Probabilidade e Estatística | https://www.youtube.com/playlist?list=PLrOyM49ctTx8HWnxWRBtKrfcuf7ew_3nm | probabilidade e estatística com exercícios resolvidos | 40 | Professor Douglas Maioli |
| Engenharia de Computação \| Projeto e Análise de Algoritmos | https://www.youtube.com/playlist?list=PLxI8Can9yAHf0301dOCgw8a2U_G3UcOjh | assintótica, recorrências, divisão e conquista, gulosos, grafos | 21 | UNIVESP |
| Introdução à Teoria dos Grafos | https://www.youtube.com/playlist?list=PL7OlISixQYm50wMkXCygCgymn1dVmc9sg | teoria dos grafos do zero, com definições, representação e algoritmos | 76 | Prof. Alexandre Levada |
| Introdução à Teoria dos Grafos - PIC OBMEP | https://www.youtube.com/playlist?list=PLUyDxC68azA1sdL2KivX-Ls5PkAiNSZ1u | curso de grafos do PIC OBMEP em aulas curtas | 18 | Uendel Rocha (curadoria do PIC OBMEP) |
| COS242 - Teoria dos Grafos | https://www.youtube.com/playlist?list=PLP0bYj2MTFcvY-XgjUCpSBD7kveAEcFa3 | teoria dos grafos de graduação (PUC-Rio, curso COS242) | 21 | Daniel Ratton Figueiredo |
| Grafos com Python | https://www.youtube.com/playlist?list=PLrOyM49ctTx-l7WTi99OG6ZXxE5FCzPJi | grafos com implementação em Python (ponte para o código) | 6 | Professor Douglas Maioli |
| Indução Matemática | https://www.youtube.com/playlist?list=PLrVGp617x0hAb3bokPETMb7ymiVW_FtuM | indução matemática em sequência curta (PIC OBMEP) | 11 | PIC OBMEP (Programa de Iniciação Científica da OBMEP) |
| ANÁLISE COMBINATÓRIA | https://www.youtube.com/playlist?list=PLEfwqyY2ox84rxG6UCawQVeRl8V9NGnur | fatorial, arranjo, permutação e combinação em curso curto | 22 | Equaciona (Paulo Pereira) |
| Análise Combinatória - Fatorial - Anagrama - Arranjo - Combinação - Permutação | https://www.youtube.com/playlist?list=PLE6qFDd4x9w9lDRLOVaf6_etbSQJhVOK7 | análise combinatória completa do Grings | 23 | Grings (canal omatematico.com) |
| PROBABILIDADE | https://www.youtube.com/playlist?list=PLEfwqyY2ox85yFBHTW0UbXAvuaPULX2vs | probabilidade do zero, com condicional e Bayes | 21 | Equaciona (Paulo Pereira) |
| Videoaulas: Ensino Médio 2° Ano | https://www.youtube.com/playlist?list=PL7RjLI0hJPfDgTMbUUar53g0XB6FtxXIB | playlist de ensino médio que contém a série de análise combinatória | 100 | Portal da Matemática OBMEP (IMPA) |
| Curso Pré-Cálculo | https://www.youtube.com/playlist?list=PL83s8LGM84J62ahewE-sVGbnJdOqGp8lJ | pré-cálculo completo: funções, gráficos, trigonometria | 25 | Matemática Rio (Rafael Procopio) |
| Pré-Cálculo | https://www.youtube.com/playlist?list=PLrOyM49ctTx8FZuDF1gC4xdWfGJ3KEXhL | pré-cálculo universitário como preparação para Cálculo I | 31 | Professor Douglas Maioli |
| Introdução à Teoria dos Números | https://www.youtube.com/playlist?list=PLJXArfne8-4VGI0c20HTDzSKee6hdBw_X | divisibilidade, congruência e indução aplicada a números | 43 | André Costa |
| Conjuntos (Curso Completo) | https://www.youtube.com/playlist?list=PLTPg64KdGgYgTXWPsURDnPBd7GUwPVBLx | conjuntos numéricos e operações | 7 | Professor Ferretto |
| Funções - Conceitos Iniciais e Fundamentais | https://www.youtube.com/playlist?list=PLTPg64KdGgYiYqKmotPzPJVchCwKpTLzm | funções e gráficos do zero | 17 | Professor Ferretto |
| Introdução ao Cálculo - Funções - parte 01 | https://www.youtube.com/playlist?list=PL7RjLI0hJPfDPGeLLHO1a8i6XtI6cFeGK | funções como preparação para o cálculo (imagem, monotonicidade, máximos e mínimos, composição) | 12 | Portal da Matemática OBMEP (IMPA) |

Nota sobre "Espaço Vetorial" e afins: as playlists da UNIVESP são por bimestre de disciplina, então cada uma cobre uma ementa inteira e serve como espinha longa do bloco; as do Portal da Matemática (IMPA) são módulos curtos, bons para o degrau "Por dentro" e para as armadilhas.

## 3. Sanidade: os vídeos e playlists ATUAIS dos 15 blocos do C1

Todas as 30 entradas (27 vídeos + 3 playlists) de `data/videos.pt.json` foram abertas agora: nenhuma morta, nenhum oEmbed divergente. O que segue é o veredito de conteúdo.

| Bloco | Entrada atual (título/ID) | Status | Veredito |
|---|---|---|---|
| `fracoes-porcentagem` | APRENDA PORCENTAGEM EM 8 MINUTOS (`azedx0uou64`) | vivo, oEmbed ok | canal de truque (Dicasdemat). Funciona como aperitivo de 8 min, mas não sustenta o bloco: trocar por UNIVESP/Ferretto/Matemática Rio. |
| `fracoes-porcentagem` | PORCENTAGEM #01 (`OjOyNmTt7Mw`) | vivo, oEmbed ok | Gis com Giz, aula passo a passo de porcentagem. Bom, mantém. |
| `potencias-raizes` | RADICIAÇÃO EM 8 MINUTOS (`oJx5IbJYYfQ`) | vivo, oEmbed ok | mesmo caso do Curió: radiciação em formato de dica. Melhor trocar por UNIVESP (potenciação) + Matemática Rio (potenciação e radiciação). |
| `potencias-raizes` | POTENCIAÇÃO E RADICIAÇÃO COM RADICAIS (`uqZuvrV7cEs`) | vivo, oEmbed ok | Gis com Giz, cobre potenciação e radicais. Bom, mantém. |
| `algebra-basica` | EQUAÇÃO DO 1º GRAU EM 18 MINUTOS (`SnJzuESRmZU`) | vivo, oEmbed ok | Curió de novo, formato resumo. Trocável por UNIVESP (equações e inequações) ou Equaciona. |
| `algebra-basica` | EQUAÇÃO DO 1º GRAU: Teoria e Interpretação (`Tu08PYjt-2Q`) | vivo, oEmbed ok | Ferretto, aula de curso. Ótimo, mantém. |
| `funcoes-e-graficos` | Funções: Noções Básicas de Plano Cartesiano (`iC4q1AGeN5A`) | vivo, oEmbed ok | Ferretto, cobre plano cartesiano dentro do curso de funções. Bom, mantém. |
| `funcoes-e-graficos` | PLANO CARTESIANO: Aprenda de uma forma diferente (`EAeTBeEHSD4`) | vivo, oEmbed ok | Gis com Giz, mesmo assunto do vídeo acima: o bloco fica com dois vídeos de plano cartesiano e nenhum de gráfico de função. Trocar este por K7wtLRXGLJw ou 38mBrY0uJcI. |
| `notacao-matematica` | NOTAÇÃO DE SOMATÓRIO (`tXkgLcaJuhw`) | vivo, oEmbed ok | Murakami, direto ao ponto. Bom, mantém. |
| `notacao-matematica` | NOTAÇÃO DE SOMATÓRIO ep01 (`CyiQgxB8Fhk`) | vivo, oEmbed ok | mesmo canal e mesmo assunto do primeiro: redundância. Trocar por Khan Academy (sigma) ou Rudini Sampaio (UFC, somatórios). |
| `logica-discreta` | Playlist Lógica e Matemática Discreta (UNIVESP) (`PLxI8Can9yAHf6oB0nf8FwLhqSOcBLqOxH`) | viva, página ok | título real na página: "Licenciatura em Matemática - Lógica e Matemática Discreta - 11º Bimestre", 28 vídeos, 123.406 visualizações. É a espinha certa do bloco. |
| `logica-discreta` | UNIVESP aula 06, teoria dos conjuntos (`Esg9NLDZFdI`) | vivo, oEmbed ok | é aula de conjuntos, não de lógica: no redesenho, este vídeo pertence ao tema 6 (conjuntos e relações) e o bloco de lógica deveria usar THieoMyTrLs (lógica proposicional, mesma disciplina). |
| `conjuntos-funcoes` | Conjuntos: Introdução (`0aUEDxYjZg8`) | vivo, oEmbed ok | Ferretto, introdução de conjuntos. Bom. |
| `conjuntos-funcoes` | Funções: Noções Básicas (`SPZqQ5qn3P0`) | vivo, oEmbed ok | Ferretto, abertura do curso de funções. Bom (bloco cobre as duas metades). |
| `teoria-numeros` | Congruência modular: introdução (`wpiaznK6U2Y`) | vivo, oEmbed ok | Bruno Glasses, 6 min, bom ponto de partida de congruência. Mantém, com a ressalva de canal pequeno. |
| `teoria-numeros` | Critérios de divisibilidade (`nBYcEu3P6EQ`) | vivo, oEmbed ok | Ferretto, pré-requisito de divisibilidade. Bom, mantém. |
| `prob-estatistica` | Playlist Probabilidade (Matemática Rio) (`PLGoyMjCG9tkC5zFf5XLDIaPL0tV6SfzY_`) | viva, página ok | título real na página: "PROBABILIDADE", 25 itens. Série longa do Procopio, boa espinha. |
| `prob-estatistica` | UNIVESP, axiomas da probabilidade (`g-mPO-NQdlQ`) | vivo, oEmbed ok | aula de axiomas, boa referência formal. Mantém. |
| `algebra-linear` | Playlist Geometria Analítica e Álgebra Linear (USP) (`PLTRGi4UTfumu9OtWbh-nHP3ML9jmxFRxI`) | viva, página ok | título real na página: "USP - Geometria Analítica e Álgebra Linear", 29 itens. Longa demais para o bloco, mas é referência de nível. |
| `algebra-linear` | UNIVESP aula 01, matrizes e determinantes (`r1o7RryS8WM`) | vivo, oEmbed ok | aula certa para o degrau inicial. Mantém. |
| `calculo-otimizacao` | CÁLCULO I #0, apresentação do curso (`iMZzpO54yY0`) | vivo, oEmbed ok | é só a abertura do curso do Procopio: não ensina derivada. Substituir por cWBEMN75IMc ou 2NBVVW3XvZc do mesmo canal, ou por Canal USP aula 6. |
| `calculo-otimizacao` | UNIVESP aula 05, Derivada (`qTc8dgd0Otk`) | vivo, oEmbed ok | aula certa de derivada. Mantém. |
| `combinatoria-inducao` | PFC (`xC9RNdce-mg`) | vivo, oEmbed ok | Gis com Giz, princípio fundamental da contagem. Bom. |
| `combinatoria-inducao` | UNIVESP, indução matemática (`CHg21YQ5j4c`) | vivo, oEmbed ok | aula de indução da disciplina de fundamentos. Boa. |
| `recorrencias-series` | Portal da Matemática, sequências aula 01 (`wVKgcuOZn_Y`) | vivo, oEmbed ok | sequências, o degrau anterior de recorrências: bom, mas não cobre recorrência nem série. |
| `recorrencias-series` | Portal da Matemática, indução aula 1 (`NahtN_Vc4y8`) | vivo, oEmbed ok | é indução, não recorrências: pertence ao tema 9 e duplica o conteúdo do PIC OBMEP (`bhfhmre-QxU`, mesmo título). Trocar por CEg7Tl5Er30 (UNIVESP, recorrência) ou _YZFU3XDWeQ (Vignatti). |
| `grafos-intro` | Definições básicas de grafos (`kkeKZdX7yyg`) | vivo, oEmbed ok | Professor Mario, aula de graduação (IOCA), título real "s1v03 Definições Básicas sobre Grafos e Análise de Algoritmos (IOCA)". Conteúdo bom, canal pequeno: aceitável como apoio, com a UNIVESP como espinha. |
| `grafos-intro` | UNIVESP Estrutura de Dados aula 24, representação (`9m8wDGYWlXA`) | vivo, oEmbed ok | representação de grafos em aula da UNIVESP. Bom. |
| `big-o` | UNIVESP aula 02, análise assintótica, ordens O, Ω e Θ (`ojCAnD7vrOY`) | vivo, oEmbed ok | aula formal de análise assintótica da UNIVESP: par natural com o vídeo do Apoena Stack no mesmo bloco. Mantém. |
| `big-o` | Notações Big O, Theta e Ômega (`pwn4y78MZFw`) | vivo, oEmbed ok | Apoena Stack, primeira parte de análise assintótica com rigor. Bom, mantém. |

Resumo da sanidade: 30 de 30 entradas vivas e conferidas. Três vídeos estão desalinhados do bloco em que moram hoje (`Esg9NLDZFdI`, `NahtN_Vc4y8`, `iMZzpO54yY0`), dois são redundância interna (`CyiQgxB8Fhk` com `tXkgLcaJuhw`, `EAeTBeEHSD4` com `iC4q1AGeN5A`) e três vêm de canal de truque em vez de canal de aula (`azedx0uou64` e `oJx5IbJYYfQ` e `SnJzuESRmZU`, os três do Dicasdemat).

## 4. Imagens de diagrama (Wikimedia Commons, PD/CC0)

Verificadas pela API do Commons com `iiurlwidth=960`. `thumburl` copiada da resposta, sem chutar largura (larguras fora da tabela da API dão erro em arquivo antigo). Crédito e `creditUrl` prontos para o padrão de capa/figura do projeto. ZERO retrato de gente, como manda a regra do atlas.

| Tema | Arquivo | Licença e autor | thumburl (verbatim da API) | creditUrl | Uso sugerido |
|---|---|---|---|---|---|
| Conjuntos (diagrama de Venn) | `File:Venn Diagram with Labeled Regions.png` | CC0, por Addemf | https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Venn_Diagram_with_Labeled_Regions.png/960px-Venn_Diagram_with_Labeled_Regions.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail | https://commons.wikimedia.org/wiki/File:Venn_Diagram_with_Labeled_Regions.png | abre o tema 6 mostrando união, interseção e diferença com regiões rotuladas |
| Grafos (grafo simples) | `File:6n-graf.svg` | domínio público, por AzaToth | https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/6n-graf.svg/960px-6n-graf.svg.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail | https://commons.wikimedia.org/wiki/File:6n-graf.svg | figura de vértice e aresta para o tema 17 (grau, caminho, representação) |
| Funções e gráficos (função linear) | `File:FuncionLineal03.svg` | domínio público, por HiTe | https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/FuncionLineal03.svg/960px-FuncionLineal03.svg.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail | https://commons.wikimedia.org/wiki/File:FuncionLineal03.svg | plano cartesiano com duas funções lineares para o tema 5 |
| Funções e gráficos (parábola) | `File:Parabola.svg` | domínio público, por User:-xfi- | https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Parabola.svg/960px-Parabola.svg.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail | https://commons.wikimedia.org/wiki/File:Parabola.svg | alternativa para o tema 5 quando o degrau pedir curva, não reta |

Todas as quatro `thumburl` responderam 200 com `Content-Type: image/png` agora. Ficaram de fora, por licença (CC BY ou CC BY-SA, e a regra do projeto pede domínio público): os triângulos de Pascal prontos do Commons (`File:Pascal triangle.svg`, `File:Sierpinski Pascal triangle.svg`, `File:PascalsTriangleCoefficient.svg`, `File:Pascal triangle extended.svg`). Se o bloco de combinatória quiser figura de Pascal, o caminho é gerar a figura localmente ou aceitar uma dessas com atribuição explícita, decisão do dono.

## 5. Dedup e repetição dentro do campo

Itens do banco que já existem em `data/videos.pt.json` (o mesmo vídeo não pode estar em dois blocos):

| ID | Bloco onde já vive | Observação |
|---|---|---|
| `Tu08PYjt-2Q` | `algebra-basica` | mesmo campo e mesmo bloco: serve de continuidade, não de novidade |
| `iC4q1AGeN5A` | `funcoes-e-graficos` | plano cartesiano já no bloco |
| `tXkgLcaJuhw` | `notacao-matematica` | somatório já no bloco |
| `0aUEDxYjZg8` | `conjuntos-funcoes` | conjuntos já no bloco |
| `xC9RNdce-mg` | `combinatoria-inducao` | PFC já no bloco |
| `r1o7RryS8WM` | `algebra-linear` | matrizes já no bloco |
| `wpiaznK6U2Y` | `teoria-numeros` | congruência já no bloco |
| `ojCAnD7vrOY` | `big-o` | análise assintótica já no bloco |
| `THieoMyTrLs` | `tabelas-verdade` | fora do C1: lógica proposicional já usada no campo de sistemas digitais |
| `MC0u4f334mI` | `treewidth-fpt` | fora do C1: grafos da UNIVESP já usados em tópico avançado |
| `dVXP8lAcE7M` | `ordenacao-grafos` | fora do C1: introdução a grafos do Bóson já usada na ordenação |

Os demais itens das tabelas do tema estão livres nos dois idiomas: nenhum ID deste banco aparece em `data/videos.en.json` também (checado por script).

Padrões que apareceram e valem decisão de curadoria:

- Três vídeos da UNIVESP aparecem em pares de tema (potenciação e logaritmo, funções e gráficos, assintótica e recorrência): dá para montar o bloco sem repetir canal trocando a segunda aula por outro canal forte (Ferretto, Canal USP, Maioli).
- O Portal da Matemática (IMPA) e o PIC OBMEP publicaram a MESMA aula de indução em dois canais (`NahtN_Vc4y8` no Portal, `bhfhmre-QxU` no PIC, mesmo título "Indução Matemática - Aula 1 - Princípio de Indução Matemática"): escolher um dos dois, nunca os dois no mesmo verbete.
- Canais de truque (Dicasdemat Sandro Curió) e canais de aula (UNIVESP, Ferretto, Grings, Equaciona, Portal da Matemática, Matemática Rio, Canal USP, Maioli) não devem dividir o mesmo degrau: a régua do C1 pede construção, não macete.

---

Cobertura por canal nos candidatos das tabelas (contagem programática): UNIVESP 31; Professor Ferretto 12; Equaciona (Paulo Pereira) 10; Matemática Rio (Rafael Procopio) 8; Portal da Matemática OBMEP 7; Professor Douglas Maioli 7; Grings (canal omatematico.com) 5; IMPA 3; Canal USP 3; Principia Matemática 2; Khan Academy Brasil 2; Prof. Rudini Sampaio 2; PIC OBMEP (Programa de Iniciação Científica da OBMEP) 2; Matemateca - Ester Velasquez 2; Bóson Treinamentos 2; Me Salva! 1; Prof. Murakami 1; Otavio Roriz 1; Pense Matemática com Professor Orestes 1; Professor Estrada 1; Gis com Giz 1; Bruno Glasses Matemática 1; Dicasdemat Sandro Curió 1; Código Fonte TV 1; Programação Dinâmica 1; André Vignatti 1.

