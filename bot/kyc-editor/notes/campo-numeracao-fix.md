# Numeração de campo nos verbetes — revisão das 240 menções pendentes

Entrega desta rodada: **`campo-numeracao-fix.json`** (121 correções) + este resumo.
Nada fora de `bot/kyc-editor/notes/` foi tocado: `data/` fica para o aplicador do dono.

## Como decidi (o critério)

Para cada menção li o bloco inteiro e perguntei **a que campo o assunto pertence hoje**:

| Se a frase fala de… | Vira |
|---|---|
| assunto de **outro** campo (matemática, terminal/Git, syscall-abi, processos, IA) | o **número exibido** daquele campo (c1=1, c0=0, c4b=6, c5=7, c13=15…) |
| **o próprio campo** inteiro ("este é o terceiro bloco", "fecha o campo") | o **número exibido** do próprio campo |
| uma **parte/trilha interna** do próprio campo (numeração antiga de fase: circuitos digitais, representação de dados, CPU e Assembly, Performance, SO e Kernel) | frase **sem número**: "esta parte do campo", "no resto do campo", "deste campo", "segundo degrau" |

As menções genéricas ("este campo", "o resto do campo") já estavam fora da lista e não entraram.
A numeração exibida é o índice em `FIELDS` (`src/lib/fields.ts`): c0=0, c1=1, c2=2, c14=3, c3=4, c4=5, c4b=6,
c5=7, c6=8, c7=9, c8=10, c9=11, c10=12, c11=13, c12=14, c13=15, c15=16.

## (a) Quantas menções revisadas

**240** — todas as entradas de `campo-numeracao-pendente.json` (122 pt / 118 en), em 75 blocos, de 9 campos
(c0, c1, c2, c3, c4, c4b, c5, c7, c13). Cada trecho foi localizado no texto vivo com `python3` lendo
`data/articles.{pt,en}.json` antes de decidir; nenhum `antes` foi inventado.

## (b) Quantas estavam certas (não mudei nada)

**135 de 240.** Três grupos:

- **113** são auto-referências com o número exibido correto ("Este é o segundo bloco do Campo 7",
  "Inside Field 9…", "Fecha o Campo 6…") — o erro já havia sido consertado na rodada anterior.
- **21** citam **outro** campo e já apontam o número certo pelo assunto:
  `Campo 16` = Fluência (como-estudar, pesquisa-eficaz); `Campo 0` = terminal/Git/método (python-basico,
  conjuntos-funcoes, pacotes-ambientes, sinais-analogico-digital); `Campo 1` = matemática/Big-O/cálculo
  (estruturas-essenciais, algebra-booleana, ia-ml, deep-learning, regressao-validacao), cada um com o par
  espelhado em inglês onde a lista o registrou.
- **1** é falso positivo (abaixo, em (d)).

## (c) Quantas corrigi

**105 da lista** + **16 que a lista não pegou** (mesmo erro, encontrado ao varrer o corpus inteiro) =
**121 entradas** em `campo-numeracao-fix.json` (59 pt / 62 en).

| Tipo de erro | da lista | extras | total |
|---|---|---|---|
| número antigo de **parte interna do próprio campo** → reescrito sem número | 90 | 12 | 102 |
| número antigo apontando **outro campo** → renumerado ao número exibido | 15 | 4 | 19 |
| **total** | 105 | 16 | 121 |

### c1. Número antigo de parte interna → frase sem número

Todos os casos de `Campo 1/2/3` dentro do **c4 (Campo 5 — Sistemas digitais)**, `Campo 5 (CPU e Assembly)` e
`Campo 5 (Performance)` dentro do **c4b (Campo 6)**, e `Campo 6 (SO e Kernel)` dentro do **c5 (Campo 7)**.
Essas fases antigas (roadmap F1–F8) não existem como campo na tela: viraram partes do campo atual.

| # | lang | tópico (bloco) | antes → depois |
|---|---|---|---|
| 169 | en | amostragem-quantizacao (blk 14) | `And it prepares Field 3:` → `And it prepares the rest of the field:` |
| 195 | en | ascii-unicode (blk 0) | `topic of Field 3, right after floating point` → `topic of this part of the field, right after floating point` |
| 196 | en | ascii-unicode (blk 9) | `that runs through all of Field 3` → `that runs through this part of the field` |
| 197 | en | ascii-unicode (blk 13) | `topic of Field 3 (Data Representation,` → `topic of this part of the field (Data Representation,` |
| 219 | en | benchmark-profiling (blk 12) | `This is the topic of Field 5 (Performance,` → `This is the topic of this part of the field (Performance,` |
| 212 | en | codigo-maquina-encoding (blk 17) | `topic of Field 4 (CPU and Assembly,` → `topic of this part of the field (CPU and Assembly,` |
| 200 | en | compressao-intro (blk 0) | `topic of Field 3, right after the distrust` → `topic of this part of the field, right after the distrust` |
| 201 | en | compressao-intro (blk 14) | `topic of Field 3 (Data Representation,` → `topic of this part of the field (Data Representation,` |
| 227 | en | energy-power-wall (blk 12) | `topic of Field 5 (Performance,` → `topic of this part of the field (Performance,` |
| 228 | en | energy-power-wall (blk 22) | `The exam demands 100% and closes Field 5.` → `The exam demands 100% and closes this part of the field.` |
| 217 | en | hierarquia-memoria (blk 14) | `Back in Field 4, in microarquitetura-intro,` → `Back in this field, in microarquitetura-intro,` |
| * | en | imagens-audio-digital (blk 15) | `compression, field 3 and the neighbours` → `compression, this part of the field and the neighbours` |
| 202 | en | imagens-audio-digital (blk 16) | `topic of Field 3 (Data Representation,` → `topic of this part of the field (Data Representation,` |
| 186 | en | inteiros-complemento2 (blk 0) | `into addition on Field 2 [adder]` → `into addition on this field's [adder]` |
| 187 | en | inteiros-complemento2 (blk 9) | `The same Field 2 [adder]` → `The same [adder] of this field` |
| 188 | en | inteiros-complemento2 (blk 13) | `topic of Field 3 (Data Representation,` → `topic of this part of the field (Data Representation,` |
| 189 | en | inteiros-complemento2 (blk 13) | `topics of Field 2: there you built the adder` → `topics of this field: there you built the adder` |
| 190 | en | inteiros-complemento2 (blk 14) | `becomes addition on Field 2 [adder]` → `becomes addition on this field's [adder]` |
| 191 | en | inteiros-complemento2 (blk 16) | `that runs through all of Field 3` → `that runs through this part of the field` |
| 209 | en | interrupcoes-excecoes (blk 17) | `topic of Field 4 (CPU and Assembly,` → `topic of this part of the field (CPU and Assembly,` |
| 180 | en | latches-flipflops (blk 15) | `topic of Field 2 (Digital Circuits,` → `topic of this part of the field (Digital Circuits,` |
| 184 | en | maquinas-estado (blk 15) | `seventh topic of Field 2 (Digital` → `seventh topic of this part (Digital` |
| 182 | en | memorias-sram-dram (blk 13) | `topic of Field 2 (Digital Circuits,` → `topic of this part of the field (Digital Circuits,` |
| 214 | en | microarquitetura-intro (blk 16) | `new topic of Field 4 (CPU and Assembly),` → `new topic of this part of the field (CPU and Assembly,` |
| * | en | multiplexadores-decodificadores (blk 14) | `field 2's second rung` → `this part of the field's second rung` |
| 177 | en | multiplexadores-decodificadores (blk 15) | `It ties Field 1 to the rest of the field` → `It ties this part of the field to the rest` |
| 178 | en | multiplexadores-decodificadores (blk 17) | `the second rung of Field 2 and the least visible` → `the second rung of this part and the least visible` |
| 179 | en | multiplexadores-decodificadores (blk 17) | `The bridge to Field 1 is direct` → `The bridge to this part of the field is direct` |
| 224 | en | otimizacao-compilador (blk 0) | `topic of Field 5 (Performance, right after` → `topic of this part of the field (Performance, right after` |
| 225 | en | otimizacao-compilador (blk 13) | `This is the topic of Field 5 (Performance,` → `This is the topic of this part of the field (Performance,` |
| 198 | en | paridade-checksums (blk 0) | `Fourth topic of Field 3, right after text` → `Fourth topic of this part of the field, right after text` |
| 199 | en | paridade-checksums (blk 14) | `topic of Field 3 (Data Representation,` → `topic of this part of the field (Data Representation,` |
| 192 | en | ponto-flutuante-ieee (blk 0) | `The topic of Field 3, right after` → `The topic of this part of the field, right after` |
| 193 | en | ponto-flutuante-ieee (blk 13) | `topic of Field 3 (Data Representation,` → `topic of this part of the field (Data Representation,` |
| 194 | en | ponto-flutuante-ieee (blk 16) | `that runs through all of Field 3` → `that runs through this part of the field` |
| * | en | portas-logicas-familias (blk 13) | `field 2's brick and the energy bill` → `this part of the field's brick and the energy bill` |
| 183 | en | portas-logicas-familias (blk 14) | `topic of Field 2 (Digital Circuits,` → `topic of this part of the field (Digital Circuits,` |
| 221 | en | predicao-desvios (blk 13) | `This is the topic of Field 5 (Performance:` → `This is the topic of this part of the field (Performance:` |
| 181 | en | registradores-contadores (blk 13) | `topic of Field 2 (Digital Circuits,` → `topic of this part of the field (Digital Circuits,` |
| 170 | en | relogio-clock-sincronismo (blk 13) | `This topic closes Field 1:` → `This topic closes this part of the field:` |
| 171 | en | relogio-clock-sincronismo (blk 13) | `And it prepares Field 2:` → `And it prepares the circuits part:` |
| * | en | simplificacao-karnaugh (blk 16) | `closing field 1's logic trio` → `closing this part of the field's logic trio` |
| 168 | en | simplificacao-karnaugh (blk 17) | `in Field 2, every minimal expression` → `in the rest of the field, every minimal expression` |
| * | en | simplificacao-karnaugh (blk 17) | `This topic closes Field 1's logic trio:` → `This topic closes this part of the field's logic trio:` |
| * | en | simplificacao-karnaugh (blk 19) | `The map closes Field 1's logic trio:` → `The map closes this part of the field's logic trio:` |
| 185 | en | simuladores-hdl (blk 14) | `new topic of Field 2 (Digital Circuits),` → `new topic of this part of the field (Digital Circuits,` |
| * | en | somadores-subtratores (blk 14) | `field 2's first rung` → `this part of the field's first rung` |
| 173 | en | somadores-subtratores (blk 15) | `It ties Field 1 to the rest of the field` → `It ties this part of the field to the rest` |
| 175 | en | somadores-subtratores (blk 17) | `extracted in Field 1 becomes wiring here` → `extracted in this part becomes wiring here` |
| 211 | en | syscall-abi (blk 14) | `topic of Field 4 (CPU and Assembly),` → `topic of this part of the field (CPU and Assembly),` |
| * | en | tabelas-verdade (blk 17) | `the second rung of field 1` → `the second rung of this part of the field` |
| 47 | pt | amostragem-quantizacao (blk 14) | `E prepara o Campo 3:` → `E prepara o resto do campo:` |
| 75 | pt | ascii-unicode (blk 0) | `É o tópico do Campo 3, logo após a vírgula` → `É o tópico desta parte do campo, logo após a vírgula` |
| 76 | pt | ascii-unicode (blk 9) | `que atravessa o Campo 3 inteiro` → `que atravessa esta parte do campo` |
| 77 | pt | ascii-unicode (blk 13) | `Este é o tópico do Campo 3 (Representação de Dados,` → `Este é o tópico desta parte do campo (Representação de Dados,` |
| 100 | pt | benchmark-profiling (blk 12) | `Este é o tópico do Campo 5 (Performance),` → `Este é o tópico desta parte do campo (Performance),` |
| 93 | pt | codigo-maquina-encoding (blk 17) | `Este é o tópico do Campo 5 (CPU e Assembly, logo` → `Este é o tópico desta parte do campo (CPU e Assembly, logo` |
| 80 | pt | compressao-intro (blk 0) | `O tópico do Campo 3, logo após a desconfiança` → `O tópico desta parte do campo, logo após a desconfiança` |
| 81 | pt | compressao-intro (blk 14) | `Este é o tópico do Campo 3 (Representação de Dados,` → `Este é o tópico desta parte do campo (Representação de Dados,` |
| 108 | pt | energy-power-wall (blk 12) | `tópico do Campo 5 (Performance,` → `tópico desta parte do campo (Performance,` |
| 109 | pt | energy-power-wall (blk 22) | `A prova exige 100% e fecha o Campo 5.` → `A prova exige 100% e fecha esta parte do campo.` |
| 98 | pt | hierarquia-memoria (blk 14) | `Lá no Campo 5, em microarquitetura-intro,` → `Lá neste campo, em microarquitetura-intro,` |
| 82 | pt | imagens-audio-digital (blk 15) | `compressão, campo 3 e os vizinhos` → `compressão, esta parte do campo e os vizinhos` |
| 83 | pt | imagens-audio-digital (blk 16) | `tópico do Campo 3 (Representação de Dados,` → `tópico desta parte do campo (Representação de Dados,` |
| 65 | pt | inteiros-complemento2 (blk 0) | `do Campo 2 e virou o padrão de todo processador moderno` → `deste campo e virou o padrão de todo processador moderno` |
| 66 | pt | inteiros-complemento2 (blk 9) | `do Campo 2 resolve soma e subtração` → `deste campo resolve soma e subtração` |
| 67 | pt | inteiros-complemento2 (blk 13) | `Este é o tópico do Campo 3 (Representação de Dados,` → `Este é o tópico desta parte do campo (Representação de Dados,` |
| 68 | pt | inteiros-complemento2 (blk 13) | `os somadores-subtratores do Campo 2:` → `os somadores-subtratores deste campo:` |
| 69 | pt | inteiros-complemento2 (blk 14) | `do Campo 2, sem circuito dedicado.` → `deste campo, sem circuito dedicado.` |
| 70 | pt | inteiros-complemento2 (blk 16) | `que atravessa o Campo 3 inteiro` → `que atravessa esta parte do campo` |
| 90 | pt | interrupcoes-excecoes (blk 17) | `Este é o tópico do Campo 5 (CPU e Assembly,` → `Este é o tópico desta parte do campo (CPU e Assembly,` |
| 58 | pt | latches-flipflops (blk 15) | `Este é o tópico do Campo 2 (Circuitos Digitais,` → `Este é o tópico desta parte do campo (Circuitos Digitais,` |
| 63 | pt | maquinas-estado (blk 15) | `Este é o sétimo tópico do Campo 2 (Circuitos Digitais,` → `Este é o sétimo tópico desta parte do campo (Circuitos Digitais,` |
| 60 | pt | memorias-sram-dram (blk 13) | `Este é o tópico do Campo 2 (Circuitos Digitais,` → `Este é o tópico desta parte do campo (Circuitos Digitais,` |
| 95 | pt | microarquitetura-intro (blk 16) | `Este é o tópico novo do Campo 5 (CPU e Assembly),` → `Este é o tópico novo desta parte do campo (CPU e Assembly),` |
| * | pt | multiplexadores-decodificadores (blk 14) | `o segundo degrau do campo 2` → `o segundo degrau desta parte do campo` |
| 55 | pt | multiplexadores-decodificadores (blk 15) | `Ele amarra o Campo 1 ao resto do campo` → `Ele amarra esta parte do campo ao resto dele` |
| 56 | pt | multiplexadores-decodificadores (blk 17) | `Este bloco é o degrau do Campo 2 e` → `Este bloco é o segundo degrau e` |
| 57 | pt | multiplexadores-decodificadores (blk 17) | `A ponte com o Campo 1 é direta` → `A ponte com esta parte do campo é direta` |
| 105 | pt | otimizacao-compilador (blk 0) | `Quinto tópico do Campo 5 (Performance, logo após` → `Quinto tópico desta parte do campo (Performance, logo após` |
| 106 | pt | otimizacao-compilador (blk 13) | `Este é o tópico do Campo 5 (Performance,` → `Este é o tópico desta parte do campo (Performance,` |
| 78 | pt | paridade-checksums (blk 0) | `Quarto tópico do Campo 3, logo após o texto` → `Quarto tópico desta parte do campo, logo após o texto` |
| 79 | pt | paridade-checksums (blk 14) | `Este é o tópico do Campo 3 (Representação de Dados,` → `Este é o tópico desta parte do campo (Representação de Dados,` |
| 71 | pt | ponto-flutuante-ieee (blk 0) | `Segundo tópico do Campo 3, logo após os inteiros` → `Segundo tópico desta parte do campo, logo após os inteiros` |
| 73 | pt | ponto-flutuante-ieee (blk 13) | `Este é o tópico do Campo 3 (Representação de Dados,` → `Este é o tópico desta parte do campo (Representação de Dados,` |
| 74 | pt | ponto-flutuante-ieee (blk 16) | `que atravessa o Campo 3 inteiro` → `que atravessa esta parte do campo` |
| 61 | pt | portas-logicas-familias (blk 13) | `o tijolo do campo 2 e a conta de energia` → `o tijolo desta parte do campo e a conta de energia` |
| 62 | pt | portas-logicas-familias (blk 14) | `Este é o tópico do Campo 2 (Circuitos Digitais,` → `Este é o tópico desta parte do campo (Circuitos Digitais,` |
| 102 | pt | predicao-desvios (blk 13) | `Este é o tópico do Campo 5 (Performance:` → `Este é o tópico desta parte do campo (Performance:` |
| 59 | pt | registradores-contadores (blk 13) | `Este é o tópico do Campo 2 (Circuitos Digitais,` → `Este é o tópico desta parte do campo (Circuitos Digitais,` |
| 48 | pt | relogio-clock-sincronismo (blk 13) | `Este tópico fecha o Campo 1:` → `Este tópico fecha esta parte do campo:` |
| 49 | pt | relogio-clock-sincronismo (blk 13) | `E prepara o Campo 2:` → `E prepara a parte dos circuitos:` |
| * | pt | simplificacao-karnaugh (blk 16) | `o fecho da trinca lógica do campo 1` → `o fecho da trinca lógica desta parte do campo` |
| 44 | pt | simplificacao-karnaugh (blk 17) | `Este tópico fecha a trinca lógica do Campo 1` → `Este tópico fecha a trinca lógica desta parte do campo` |
| 45 | pt | simplificacao-karnaugh (blk 17) | `É a última parada antes dos circuitos: no Campo 2,` → `É a última parada antes dos circuitos: no resto do campo,` |
| 46 | pt | simplificacao-karnaugh (blk 19) | `O mapa fecha a trinca lógica do Campo 1` → `O mapa fecha a trinca lógica desta parte do campo` |
| 64 | pt | simuladores-hdl (blk 14) | `tópico novo do Campo 2 (Circuitos Digitais)` → `tópico novo desta parte do campo (Circuitos Digitais)` |
| * | pt | somadores-subtratores (blk 14) | `o primeiro degrau do campo 2` → `o primeiro degrau desta parte do campo` |
| 51 | pt | somadores-subtratores (blk 15) | `Ele amarra o Campo 1 ao resto do campo` → `Ele amarra esta parte do campo ao resto dele` |
| 53 | pt | somadores-subtratores (blk 17) | `extraída no Campo 1 vira fiação aqui` → `extraída nesta parte vira fiação aqui` |
| 92 | pt | syscall-abi (blk 14) | `Este é o tópico do Campo 5 (CPU e Assembly),` → `Este é o tópico desta parte do campo (CPU e Assembly),` |
| * | pt | tabelas-verdade (blk 17) | `o segundo degrau do campo 1` → `o segundo degrau desta parte do campo` |

### c2. Número apontando outro campo → renumerado

| # | lang | tópico (bloco) | antes → depois |
|---|---|---|---|
| 159 | en | agentes-mlops (blk 0) | `evals, and MLOps close Field 16,` → `evals, and MLOps close Field 15,` |
| 160 | en | agentes-mlops (blk 15) | `Close Field 16 with the checklist:` → `Close Field 15 with the checklist:` |
| 161 | en | agentes-mlops (blk 23) | `Close Field 16 with the written checklist:` → `Close Field 15 with the written checklist:` |
| * | en | chamadas-sistema (blk 0) | `trap instruction (that was Field 4), but the API` → `trap instruction (that was Field 6), but the API` |
| 229 | en | chamadas-sistema (blk 12) | `This topic opens Field 6 (OS and Kernel,` → `This topic lives in Field 7 (OS and Kernel,` |
| 230 | en | chamadas-sistema (blk 12) | `The bridge from Field 4 is direct:` → `The bridge from Field 6 is direct:` |
| * | en | drivers-modulos (blk 12) | `the interrupts and exceptions of field 4)` → `the interrupts and exceptions of Field 6)` |
| 131 | en | ia-ml (blk 0) | `This block is the map of Field 16,` → `This block is the map of Field 15,` |
| 138 | en | recursao (blk 15) | `this block's inseparable pair with Field 2 math` → `this block's inseparable pair with Field 1 math` |
| 162 | en | unix-c-historia (blk 14) | `because Field 6 will dissect every piece born here` → `because Field 7 will dissect every piece born here` |
| 163 | en | unix-c-historia (blk 15) | `and opens Field 6 door: you already know` → `and opens Field 7 door: you already know` |
| * | pt | chamadas-sistema (blk 0) | `campainha (isso ficou no Campo 4), mas a API` → `campainha (isso ficou no Campo 6), mas a API` |
| 110 | pt | chamadas-sistema (blk 12) | `Este tópico abre o Campo 6 (SO e Kernel,` → `Este tópico mora no Campo 7 (SO e Kernel,` |
| 111 | pt | chamadas-sistema (blk 12) | `A ponte com o Campo 4 é direta: lá, em syscall-abi` → `A ponte com o Campo 6 é direta: lá, em syscall-abi` |
| * | pt | drivers-modulos (blk 12) | `interrupções e exceções do Campo 4) a campainha` → `interrupções e exceções do Campo 6) a campainha` |
| 12 | pt | ia-ml (blk 0) | `Este verbete é o mapa do Campo 16,` → `Este verbete é o mapa do Campo 15,` |
| 19 | pt | recursao (blk 15) | `o par inseparável deste bloco com a matemática do Campo 2` → `o par inseparável deste bloco com a matemática do Campo 1` |
| 38 | pt | unix-c-historia (blk 14) | `porque o Campo 6 vai dissecar por dentro` → `porque o Campo 7 vai dissecar por dentro` |
| 39 | pt | unix-c-historia (blk 15) | `abre a porta do Campo 6` → `abre a porta do Campo 7` |

* = menção que não estava na lista pendente (extra).

Dois deles — `[110]` pt e `[229]` en, chamadas-sistema — também trocam o verbo junto com o número: a frase
dizia "abre o Campo 6 / opens Field 6", mas chamadas-sistema é o 15º bloco do c5 (o c5 abre com boot-kernel),
então só renumerar para 7 publicaria uma falsidade: ficou "mora no Campo 7 / lives in Field 7", a forma
neutra que o próprio corpus usa ("Este bloco mora no Campo 7").

Os 16 extras, em uma linha: o detector da lista era sensível a maiúsculas e a 1 menção por contêiner.
Ficaram de fora (i) os headings da Etapa 4 com `campo 1/2/3` minúsculo (6 pt + 5 en) e (ii) o segundo
`Campo 4`/`Field 4` do mesmo parágrafo em chamadas-sistema (pt/en) e drivers-modulos (pt/en) — todos o
mesmo erro de origem e corrigidos agora.

## (d) Casos ambíguos que preferi NÃO mexer

1. **`pt/ponto-flutuante-ieee`, menção `01111111`** — falso positivo do detector: é o campo de 8 bits do
   expoente IEEE 754 ("campo 01111111 vale 127 − 127 = 0"), não um número de campo. Não há o que corrigir.
2. **`pt/energy-power-wall` ("A prova exige 100% e fecha o Campo 6") e a versão en ("closes Field 6")** —
   o número confere com o campo que o aluno vê, então não entra no fix. Mas a frase promete *fechar* o
   campo e `risc-cisc-arm` ainda vem depois na lista de `FIELDS` do c4b. Se o dono quiser exatidão de
   escopo, a mesma fórmula usada no irmão "fecha esta parte do campo" ([109]/[228], que eram `Campo 5`)
   serve: "fecha a parte de Performance deste campo".
3. **Afirmações de POSIÇÃO herdadas da ordem antiga** — várias frases dizem "abre o campo", "logo após
   shell-scripting", "o segundo degrau". Corrigi o número e, onde o número certo tornaria a frase falsa
   ("abre o Campo 7", sendo ele o 15º bloco do c5), troquei o verbo para a forma neutra que o próprio
   corpus já usa ("Este tópico mora no Campo 7"). Não reordenei nem revalidei todas as afirmações de
   ordem: isso é outro trabalho (ordem de `blockIds` × texto), fora do escopo de numeração.
4. **`campo` minúsculo em heading** — os headings "Etapa 4 — …" foram gerados pela ferramenta da escada;
   corrigi o texto do corpus, mas **os specs ainda carregam a numeração antiga** (ver avisos abaixo).

## (e) Avisos para quem aplicar

- **Âncora do fix**: `index` = posição do bloco em `data/articles.<lang>.json[topic]`; para os 2 itens de
  lista (`inteiros-complemento2`, pt/en, blk 14) vale `list_item` = 2 (posição em `items`). `antes` é
  substring **exata** do texto atual e é única dentro do tópico — substituição direta, sem regex.
- **Um caso com trecho sujo na lista**: a entrada da lista para `inteiros-complemento2` pt/items[2] vinha
  com a URL percent-encoded cortada ("A3o) vira soma no…"), então não casava com o texto. Localizei o item
  real e o `antes` (`do Campo 2, sem circuito dedicado.`) é limpo.
- **Fonte da regressão**: `bot/kyc-editor/notes/escada-c4b.json` ainda tem, no campo `sub`, `o segundo degrau
  do campo 1`, `o tijolo do campo 2 e a conta de energia`, `compressão, campo 3 e os vizinhos`; e
  `escada-c5a.json`/`escada-c5c.json`/`escada-c7.json` ainda dizem `Campo 5`/`Campo 7` para c5/c7 (o corpus
  já foi corrigido em 38ba220, mas o spec não). **Reexecutar a escada a partir do spec reintroduz o erro**
  nos headings da Etapa 4 — vale alinhar os specs no mesmo commit deste fix.
- **Depois de aplicar**: `python3 tools/apply_curriculum.py` (currículo gerado), `npm test` + `svelte-check`
  e a checagem de FAQ (`src/lib/faq.dados.test.ts` trava contagem de palavras com tolerância de 10%; 121
  trocas de 4–10 palavras não devem mexer nisso, mas o teste é o juiz).

## Verificação feita

- Cada um dos 121 `antes` foi aplicado sobre uma cópia dos artigos em `/tmp/camponum/` e casou **uma única vez**
  no tópico indicado.
- Revarredura do corpus corrigido: sobram 35 menções com número diferente do campo do bloco, e **todas
  são corretas por assunto** — Campo 16 (Fluência), Campo 0 (terminal/Git/método), Campo 1 (matemática),
  Campo 6 (Arquitetura, p/ syscall-abi e interrupções) e Campo 7 (SO). Nenhuma menção errada ficou para trás.
- Diff por token de cada par `antes`/`depois`: nenhuma palavra perdida além do número substituído.
