# C2 (Python): atribuição de vídeos e embeds para os 14 blocos

Data: 2026-09-26. Escopo: os 14 blocos do desenho canônico (`c2-pesquisa-ordem.md`, §8.2).
Fontes: `c2-pesquisa-midia-pt.md`, `c2-pesquisa-midia-en.md` (bancos verificados por oEmbed +
HTTP 200) e `c2-inventory.json` (estado atual de mídia dos 8 blocos antigos). Entrega irmã:
`c2-videos.json`, com o formato exato de `data/videos.{pt,en}.json` mais os dois embeds.

Blocos: `python-basico`, `controle-de-fluxo`, `strings-e-texto`, `funcoes`,
`estruturas-essenciais`, `arquivos-e-io`, `debug-erros`, `pacotes-ambientes`,
`testes-design`, `orientacao-objetos`, `tipos-memoria`, `iteradores-e-geradores`, `regex`
(era `regex-ferramentas`) e `projeto-python`.

## Regras aplicadas

- **Só o que está nos bancos/inventário.** Nenhuma URL nova. Todo item novo vem dos bancos
  (que já verificaram título e autor por oEmbed e HTTP 200); todo item herdado vem do
  inventário e é o que está vivo em `data/videos.{pt,en}.json` hoje.
- **Vereditos dos bancos mandam.** `FICA` = mantido no bloco; `SAI`/`TROCA` = fora, com o
  substituto indicado; toda substituição está registrada com o motivo do veredito.
- **UNIVESP primeiro no PT** (diretriz permanente do AGENTS.md) sempre que havia aula
  correspondente no banco: APC I/II cobrem fundamentos, strings, listas, POO, depuração,
  testes e arquivos.
- **Dedup global.** Nenhum vídeo aparece em dois blocos; cada embed é diferente dos 4 vídeos
  do próprio bloco, diferente de todos os outros embeds e não usado em nenhum outro bloco.
  Verificação por `grep` nas 4 fontes (`data/videos.{pt,en}.json` e
  `data/articles.{pt,en}.json`) na tabela do fim do arquivo: 60 dos 81 itens com zero
  ocorrências no atlas; as 21 ocorrências restantes são exatamente os itens herdados no
  próprio bloco (e `ZDa-Z5JzLYM`, que migra do embed EN para a lista EN do mesmo bloco).
- **Formato.** Título e URL verbatim do banco (ou do inventário, quando o item é herdado);
  `meta` no estilo `Canal · rótulo`; `desc` de 60 a 90 caracteres, em português no PT e em
  inglês no EN, sem travessão; playlist/canal carrega `thumb` verbatim do banco (exigência do
  teste de integridade para URL sem `/watch?v=`).
- **1 aula pontual + 1 curso/série quando o banco oferece.** Onde os dois slots são ocupados
  por itens `FICA` (pacotes-ambientes, testes-design) ou o banco só tem aulas soltas, o par
  fica com duas aulas e isso está dito na seção do bloco.

## Verificações rodadas nesta sessão

1. `title`/`url` de cada item conferido contra o banco de origem (pt para `videosPt`, en para
   `videosEn`); itens herdados conferidos contra `c2-inventory.json` e contra o que está vivo
   em `data/videos.{pt,en}.json`.
2. `desc` de todos os 54 vídeos (2 por bloco e idioma, menos os 2 do EN de
   `iteradores-e-geradores`): 60 a 90 caracteres, sem travessão, checado por script e conferido
   por idioma.
3. Dedup por ID (playlist normalizada para `list=`, watch para o ID de 11 caracteres): nenhum
   ID em dois blocos, nenhum embed repetido, nenhum embed dentro de alguma lista.
4. `grep -c` dos 81 IDs nas 4 fontes de dados (tabela final): 60 livres; 21 herdados no
   próprio bloco; **zero colisão fora do bloco**.
5. `Uh2ebFW8OYM` (o único ID deste lote que vinha de uma nota do banco EN §6, e não de uma
   tabela de candidatos verificados) foi re-verificado agora por oEmbed:
   título `Python Tutorial: File Objects - Reading and Writing to Files`, autor
   `Corey Schafer`. Confirmado.

## 1. `python-basico` (bloco 1, raiz do campo)

- **Estado anterior.** PT: playlist Mundo 1 + UNIVESP "sobre Python"; EN: CS50P L0 +
  freeCodeCamp 4h40; embed PT: "3 - Como funciona o Interpretador Python" (Bóson); embed EN:
  "Learn Python - Full Course" (freeCodeCamp, `rfscVS0vtbw`).
- **Fica.** PT os dois (banco §3.1: FICA, FICA), EN o CS50P L0 (banco §3.2: FICA) e o embed PT
  (banco §3.3: "nenhum problema, está no alvo").
- **Sai.** EN o freeCodeCamp 4h40: veredito "sai do par principal (6 h junto com a aula 0)",
  com `UdEX0E9lIQM` (MIT 6.100L L2) indicado como substituto. O embed EN antigo (`rfscVS0vtbw`)
  é liberado e o slot passa a `OvKCESUCWII`, o candidato a embed que o próprio banco EN dá
  para este bloco.
- **Recorte.** O bloco novo é mais estreito que o atual (controle de fluxo, strings e funções
  saíram para blocos próprios), por isso a dupla PT (playlist de fundamentos + aula UNIVESP)
  continua sendo o par certo, e não há perda de mídia: os episódios que serviam aqueles
  assuntos passam a viver nos blocos 2, 3 e 4.
- **PT.** `Curso de Python 3 – Mundo 1` (playlist, série) + UNIVESP "sobre Python" (aula
  pontual). **Embed PT.** Bóson, interpretador (herdado).
- **EN.** CS50P L0 (âncora, herdado) + MIT 6.100L Lecture 2 (aula de curso). **Embed EN.**
  `CS50P - Introduction`, 4 min, o mapa do curso e o primeiro programa.

## 2. `controle-de-fluxo` (bloco 2, novo)

- **Estado anterior.** Não existe: hoje o assunto mora dentro de `python-basico`.
- **PT.** `Curso de Python 3 - Mundo 2: Estruturas de Controle` (playlist, é a espinha do
  bloco no banco PT) + UNIVESP "Estruturas de condição de três ou mais vias" (aula
  correspondente: o `elif`, que é a decisão de três vias do desenho). Fica de fora o episódio
  #10 do Curso em Vídeo, que entra como embed (if/else, a tradução direta do pseudocódigo do
  Campo 0, exatamente o degrau do bloco).
- **EN.** CS50P L1 (Conditionals) + CS50P L2 (Loops): continuidade direta da L0 que o bloco 1
  usa, e as duas metades do bloco. Embed: o short oficial `Conditionals`, 11 min, para o
  degrau de prática.
- **Alternativas registradas.** UNIVESP "Expressões lógicas e operadores" (`YcFEm180Wk8`) e
  `Curso Python #013 - for` / `#014 - while` (`cL4YDtFnCt4`, `LH6OIn2lBaI`) cobrem o mesmo
  terreno; o banco EN ainda tem MIT L3/L4 e Corey 6/7.
- **Nota.** O bloco não herda nada; é o primeiro dos três blocos que saem do guarda-chuva do
  `python-basico` atual.

## 3. `strings-e-texto` (bloco 3, novo)

- **Estado anterior.** Não existe: hoje strings está diluída em `python-basico`.
- **PT.** UNIVESP "Strings" (APC I, aula correspondente) + Curso em Vídeo #09 "Manipulando
  Texto" (fatiamento, métodos e formatação). Embed: Bóson "Como usar f-strings em Python",
  que é a formatação que o bloco cobra na saída de dados e o único dos três de outro canal.
- **EN.** Corey Schafer #2 (Strings, a referência do canal) + short oficial `String Methods`
  (a bancada de `split`, `strip`, `replace`). Embed: Corey, f-strings (a formatação avançada,
  que fecha o degrau de saída).
- **Nota.** O short `String Slicing` (`COWxTAPkr_k`) fica como reserva: o fatiamento já
  aparece nos dois itens listados.

## 4. `funcoes` (bloco 4, novo)

- **Estado anterior.** Não existe: hoje funções está dentro de `python-basico`.
- **PT.** Curso em Vídeo #20 "Funções (Parte 1)" (def, parâmetros e retorno) + Programação
  Dinâmica "Aprenda a criar e implementar Funções" (outro canal, a mesma matéria do zero).
  Embed: Bóson "Escopos das Variáveis", que é o degrau que os dois listados não cobrem
  (local contra global, a mecânica por trás do "por que a variável não mudou").
- **EN.** MIT 6.100L Lecture 7 (decomposição e abstração: o banco chama de "a aula para quando
  o bloco separar funções do controle", que é exatamente o que o redesenho fez) + Corey #8
  Functions. Embed: o short oficial `Functions`, 6 min, para o degrau de prática.
- **Alternativas registradas.** Curso em Vídeo #21 (Parte 2), Bóson 25/27, Otávio Miranda aula
  16 (`_Rkr8LsH9BA`, args e kwargs), Real Python `WcTXxX3vYgY` e MIT L8 (funções como objetos).

## 5. `estruturas-essenciais` (bloco 5)

- **Estado anterior.** PT: playlist "Estruturas de Dados e Algoritmos" (Bóson) + UNIVESP
  "Estruturas de Dados - Classes" (`zEPK_5hi6xo`); embed PT: `N3K8PjFOhy4` (Java). EN: CS50x L5
  (`PmAI76OGE_E`) + Crash Course #14 (`DuDz6B4cqVc`); embed EN: `92S4zgXN17o`.
- **Sai (com motivo do banco).** A playlist da Bóson lista ED e algoritmos (pilhas, ordenação,
  Big O, grafos): é assunto do C3, não das coleções do Python. `zEPK_5hi6xo` é da disciplina
  COM160 (Estrutura de Dados), cuja ementa abre por C++. O embed `N3K8PjFOhy4` é ED com Java
  num bloco de coleções. No EN: `PmAI76OGE_E` é estrutura de dados em C (2 h de ponteiros e
  listas ligadas) e `DuDz6B4cqVc` é panorama genérico que duplica o papel do L5.
- **PT.** `Curso de Python 3 - Mundo 3: Estruturas Compostas` (playlist, substituto direto
  indicado pelo banco) + `Curso Python #19 - Dicionários`. **Embed PT.** UNIVESP APC II
  "Listas" (`PEQmkZxM0bU`), um dos dois substitutos apontados para o embed Java.
- **EN.** Corey #4 (listas, tuplas e conjuntos) + Corey #5 (dicionários), o par exato do
  veredito EN. **Embed EN.** short `Dictionaries`, 19 min (o candidato a embed do banco).
- **Nota.** `FnfSClp_Uno` (UNIVESP, mutáveis e não mutáveis) também servia a este bloco e a
  `tipos-memoria`; ficou em `tipos-memoria` (que tem menos opções no banco). Reservas deste
  bloco: `N1hTsbW50eM`, `0LB3FSfjvao`, `YV_JQmZNFsk`, `KeefJErKf9I`, `qqeZpKFjS5M`,
  `itR0SD0YHri`, `7zLXR8Zj9EM` e o trio MIT L9/L10/L14.

## 6. `arquivos-e-io` (bloco 6, novo)

- **Estado anterior.** Não existe. O banco PT mediu o buraco: os oito verbetes do campo não
  têm uma ocorrência sequer de `open(`, `pathlib`, `json` ou `csv`.
- **PT.** `Python na Prática` (playlist, 34 vídeos de aplicação em arquivos e automação, a
  série do bloco) + UNIVESP APC II "Arquivos" (abrir, ler e escrever como degrau de curso).
  **Embed PT.** Otávio Miranda, `pathlib`: caminhos e pastas do jeito moderno, um dos
  entregáveis explícitos do bloco, e o único dos três fora dos dois canais listados.
- **EN.** Corey `File Objects - Reading and Writing to Files` (`Uh2ebFW8OYM`, o item que o
  banco EN §6 aponta para arquivos e que re-verifiquei agora por oEmbed) + short oficial
  `Reading and Writing CSVs` (o formato em que os dados realmente chegam). **Embed EN.** short
  `Reading and Writing Files`, 9 min, o gesto básico mostrado passo a passo.
- **Nota.** O banco EN mapeia o assunto para a semana 6 do CS50P (Lecture 6, File I/O, cujo ID
  não está no banco), mais os shorts; a coluna do MIT é "não há aula" e por isso o par EN é uma
  aula completa do Corey com um short, sem série. O short do embed é um dos shorts **não listados** do
  CS50P (existe pelo link oficial do curso): oEmbed e HTTP 200 respondem e o embed funciona
  igual, como o próprio banco registra.
- **Reservas.** `yo03paxXV10`, `5OC1tO5iGIA`, `UCOJWSnKCT0`, `vHe4vvzDuMA`, `imrloYMePL0`.

## 7. `debug-erros` (bloco 7)

- **Estado anterior.** PT: `ReL1M9m2wqc` (debugger de JavaScript) + `5AY6EnC1yWM` (VS Code,
  Python de verdade); embed PT: `c2uGWy4Hn24` (TypeScript). EN: `SijGz115V-o` (pdb, canal
  pequeno, 874 views) + `VtkMZjvvKaU` (CS50x em C com debug50); embed EN: `Iq_r7IcNmUk`.
- **Sai.** O debugger de JS (fora do alvo), o embed de TypeScript (fora do alvo), o pdb fraco
  da CodeLucky e a aula em C do CS50. O vídeo da Hashtag **FICA** (o banco aprova o canal com
  parcimônia e o conteúdo é Python).
- **PT.** UNIVESP APC I "Depuração de programas" (o degrau conceitual, no curso que é Python) +
  Hashtag VS Code (herdado). **Embed PT.** Live de Python #197 (pdb passo a passo), um dos dois
  substitutos indicados para o embed.
- **EN.** CS50P L3 (Exceptions: ler o traceback e tratar) + short `Debugging` (18 min, o
  substituto direto do pdb fraco). **Embed EN.** Real Python "How Do You Read a Python
  Traceback?", que o próprio banco chama de "o melhor embed do bloco".
- **Reservas.** `7GnHDfV6KQ8` (Live #5, pdb), `0LPuG825eAk` (pdb a fundo), `XmpIBsnc3xU`
  (depurador do VS Code), `wc6W-RaMJ7k` (raise from), `qT3_7FMuv-U` e `AZBxs3OvFrY` (MIT).

## 8. `pacotes-ambientes` (bloco 8)

- **Estado anterior.** PT: `m1TYpvIYm74` (venv) + `T3E8hLiIEBk` (pip); EN: `4GT8fPvZDv8` (pip,
  Real Python) + `Y21OR1OPC9A` (venv, Tech With Tim); embeds: `naGF7EIUFp0` (PT) e
  `Kg1Yvry_Ydk` (EN).
- **Fica tudo.** Os quatro vídeos e o embed PT têm veredito FICA (banco §3.1/§3.2/§3.3).
- **Única troca.** O embed EN passa a `MztLZWibctI` (CS50P L4, Libraries: `pip install`
  demonstrado dentro da aula), que é o candidato a embed que o banco EN dá para este bloco; o
  antigo (`Kg1Yvry_Ydk`, venv no Mac e Linux) fica como reserva.
- **Nota.** O bloco novo ganha `import` e `pyproject.toml`, mas o par de vídeos continua sendo
  pip + venv: o banco trata módulos e empacotamento como degrau avançado e não tinha candidato
  para eles neste slot. Reservas: `QTw5eB6GTM8` (Ambiente Python Moderno 2025), `HuAc85cLRx0`
  (uv), `eXytYiz-xhM` (módulos), `imrloYMePL0`, `U2ZN104hIcc`, `AMdG7IjgSPM`.

## 9. `testes-design` (bloco 9)

- **Estado anterior.** PT: `rx_YHeNQHN8` (testabilidade e design) + `mkx0CdWiPRA` (SOLID);
  embed PT: `9EeBGvZjuFU` (métodos mágicos com TDD). EN: `jydYq7oAtD8` (Playwright, E2E e
  AI Agents) + `cHYq1MRoyI0` (pytest, freeCodeCamp); embed EN: `6tNS--WetLI` (unittest).
- **Sai.** No EN, o curso de Playwright/E2E: fora do alvo do bloco. Os três itens PT **FICAM**
  (o banco mantém a metade de design e o embed de TDD).
- **PT.** Sem mudança: `rx_YHeNQHN8` + `mkx0CdWiPRA`, embed `9EeBGvZjuFU`.
- **EN.** `cHYq1MRoyI0` (FICA, o curso de pytest mais completo) + `pTB30aXS77U` (ArjanCodes,
  SOLID em Python), espelhando a metade de design que o PT mantém. **Embed EN.** o short
  `pytest` do CS50P, 15 min, o candidato a embed do banco.
- **Reservas.** `tIrcxwLqzjQ` (CS50P L5, Unit Tests) e `6tNS--WetLI` (Corey, unittest) ficam
  liberados para quem quiser o degrau unittest no EN; no PT, `1HyL4YCZANU`, `MjQCvJmc31A`,
  `WKD1hU7CNfw`, `_6DoAHU3T8g`.

## 10. `orientacao-objetos` (bloco 10)

- **Estado anterior.** PT: `Mim6nnkdOto` (guia definitivo) + `aR7CKNFECx0` (POO Teoria #02a);
  embed PT: `KlIL63MeyMY` (POO Teoria #01a). EN: `RSl87lqOXDE` (OOP 4, herança) +
  `BJ-VvGyQxho` (OOP 2, variáveis de classe); embed EN: `ZDa-Z5JzLYM` (OOP 1).
- **Sai.** `aR7CKNFECx0` porque duplica a teoria do próprio embed do bloco e deixava o bloco
  sem prática em Python. `BJ-VvGyQxho` porque o bloco começava pela parte 2 e saltava para a 4.
- **PT.** `Mim6nnkdOto` (FICA, guia 2025 do Curso em Vídeo) + UNIVESP APC II "POO I"
  (`SOf4ITsh4eo`), que é a aula correspondente de curso em Python e cumpre a diretriz UNIVESP.
  **Embed PT.** `KlIL63MeyMY` (FICA): agora que o #02a saiu, a teoria do embed voltou a ser
  única no bloco.
- **EN.** `ZDa-Z5JzLYM` (OOP 1: classes e instâncias, a abertura certa da série, que **migra do
  embed EN para a lista EN** do mesmo bloco) + `RSl87lqOXDE` (FICA, herança). **Embed EN.**
  short `Classes`, 7 min.
- **Nota registrada.** O banco PT sugeria `dJyZmwLpxnE` (POO 2025, aula 04) ou `BQsv_BkoBCU`
  (aula 03) como substituto do #02a e deixava a UNIVESP como opção; escolhi a UNIVESP pela
  diretriz permanente. `45xuLHcIO6M` (POO II), a playlist POO do Curso em Vídeo (44 vídeos,
  `PLHz_AreHm4dn_RXXoa3Ameh77f95Hgwv3`) e o par `dJyZmwLpxnE` / `BQsv_BkoBCU` continuam no
  banco como alternativas.

## 11. `tipos-memoria` (bloco 11)

- **Estado anterior.** PT: `M4Xh70Fgnyg` (ponteiros em C) + `fgAZuJXZSlA` (calloc); embed PT:
  `ar-YTOphapg` (ponteiros em C). EN: `c32zXYAK7CI` (GC, Computerphile) + `t5NszbIerYc`
  (Pointer Power!); embed EN: `F9-yqoS7b8w`.
- **Sai.** Todo o lado C: ponteiros, malloc/calloc e o Pointer Power são C4/C5, não o modelo de
  memória do Python. O bloco era o mais desalinhado do campo (o banco diz isso em letras
  claras).
- **PT.** `4L4HUjr9Zlg` (referência, cópia rasa e cópia profunda: o coração do bloco) +
  `GkgbSIYSHUg` (escopo e namespace: onde as referências moram). **Embed PT.** UNIVESP APC II
  "Tipos Mutáveis e Não Mutáveis", a metade de curso do par sugerido pelo banco.
- **EN.** `c32zXYAK7CI` (FICA, o coletor de lixo como conceito) + MIT 6.100L L11 (aliasing e
  clonagem, o vídeo que o banco chama de "o vídeo certo para o bloco"). **Embed EN.**
  `mO_dS3rXDIs` (Corey, `==` contra `is`), o melhor embed do bloco na avaliação do banco.
- **Nota.** `FnfSClp_Uno` foi disputado com `estruturas-essenciais` e ficou aqui: é a única
  aula UNIVESP do assunto e este bloco tem o banco mais curto (2 vídeos + 3 para o embed).

## 12. `iteradores-e-geradores` (bloco 12, novo)

- **Estado anterior.** Não existe. O banco PT abriu seção própria para ele (5 candidatos); o
  banco EN não tem nenhum item escopado para o assunto.
- **PT.** `gHrc6FLBh20` (Otávio Miranda, aula 25: iteráveis, iteradores e geradores numa aula)
  + `ZjwZ9nfhsk4` (Live de Python #151: `yield` por dentro; o banco diz que a Live de Python é
  o melhor acervo PT de testes, depuração e geradores). **Embed PT.** Bóson "Iterators em Python - Objetos Iteradores", o
  protocolo que o `for` esconde, e o único dos três em outro canal.
- **EN.** **Lacuna declarada.** O banco EN não traz nenhum candidato de iteradores, geradores,
  `yield`, decoradores ou context manager: o CS50P não cobre o assunto e nem o CS50P nem o
  MIT 6.100L aparecem no banco com aula dele. Os dois itens mais próximos do banco (MIT L8 "Functions as Objects", `0fEJFRKJN4U`,
  para a metade de decoradores, e o short de compreensões, `AK3HbkbgiQA`, para a expressão
  geradora) estão escopados nos bancos para outros blocos e não os movi para não trocar
  conteúdo de lugar. **Precisa de uma rodada de pesquisa EN antes do commit do bloco** (2
  vídeos + 1 embed). No JSON, `videosEn` vai vazio e `embedEn` vai `null`. **Fechado no
  Complemento (lacunas EN), seção 12:** o trio (`jTYiNjvnHZY` + `bD05uGo_sVI`, embed
  `LBJlGwJ899Y`) já está no JSON.
- **Reservas PT.** `Xj5LlCeW0m0` (Live #86), `8xnIkjROj_o` (iterável e iterator do zero).

## 13. `regex` (bloco 13, era `regex-ferramentas`)

- **Estado anterior.** PT: `ibGwuELJQKQ` (Michael Barney) + `31FgxWsRRMw` (Bóson,
  metacaracteres); embed PT: `Q78zFtgdh4w` (Ronan Vico, genérico). EN: `AEE9ecgLgdQ` (Patrick
  Loeber) + `528Jc3q86F8` (Computerphile); embed EN: `sa-TUpSx1JA` (Corey, tutorial de regex).
- **Sai.** `ibGwuELJQKQ`: canal pequeno fora da lista aprovada e conteúdo genérico, sem o
  módulo `re` do Python. No EN, `AEE9ecgLgdQ` sai do par principal (bom, mas o explicador
  moderno é o CS50P). Os dois embeds antigos são liberados como reserva.
- **PT.** `Expressões Regulares em Python` (playlist do Otávio Miranda, 14 vídeos, a espinha do
  bloco no banco) + `31FgxWsRRMw` (FICA: a base de metacaracteres da Bóson). **Embed PT.**
  `wBI0yv2FG6U` (Otávio, parte 1): é a prioridade que o banco registra para o bloco, o módulo
  `re` que faltava. O embed é o primeiro episódio da série listada, o que é intencional: a
  regra de dedup do projeto é por URL exata e o par "série + episódio de entrada" é o mais
  didático aqui.
- **EN.** CS50P L7 (Regular Expressions, o explicador moderno) + `528Jc3q86F8` (FICA:
  conceito e história pela Computerphile). **Embed EN.** short `Capture Groups`, 9 min.
- **Nota de migração.** O bloco troca de id (`regex-ferramentas` → `regex`); no atlas de hoje
  `31FgxWsRRMw` e `528Jc3q86F8` ainda aparecem sob o id antigo e migram junto.
- **Reservas.** `K8L6KVGG-7o` (Corey, módulo `re`), `AT17Ht87UKI` (Live #19), `IVcbytKjL4U`
  (Código Fonte TV), `WDvHnq85rfE` a `yD3ubWtkVUg` (série Bóson 02 a 06), `t9Bsozz3Jmw` (grep).

## 14. `projeto-python` (bloco 14, capstone)

- **Estado anterior.** Não existe (o campo fechava em `regex-ferramentas`).
- **PT.** `Curso Python do Jeito Certo 2.0` (playlist de 52 vídeos, "do zero, com projeto": a
  série que termina no tipo de programa que o capstone pede) + `9OPVnWk8XPU` ("PROJETO pra
  DEIXAR de SER INICIANTE": pensar e resolver problema grande, o fecho do campo). **Embed PT.**
  `0Eub-aQs-44` (Código Fonte TV): CLI em Python do zero, o projeto pequeno com entrada,
  processamento e saída. Os dois candidatos do banco PT para o bloco são exatamente esses dois
  vídeos; a playlist cobre o slot de série e um dos vídeos vai para o embed.
- **EN.** **Lacuna parcial declarada.** O banco EN não tem item de capstone (nenhum "built a
  real project" verificado). Usei os três itens de banco mais próximos do escopo, todos com
  oEmbed conferido: `5KEObONUkik` (ArjanCodes, empacotar e publicar o projeto do jeito certo),
  `DhUpxWjOhME` (mCoding, pytest + tox + GitHub Actions: a automação do projeto real) e, no
  embed, `sugvnHA7ElY` (Corey, `if __name__ == '__main__'`: o guarda que faz o script se
  comportar como programa). **Recomendo uma rodada de pesquisa EN** para um vídeo de projeto
  de ponta a ponta antes do commit deste bloco. **Feito no Complemento (lacunas EN), seção 14:**
  o trio fica, com a justificativa; o único projeto ponta a ponta verificado é `FWacanslfFM`
  (Click, sem testes).
- **Reservas.** `nLRL_NcnK-4` (CS50P inteiro em 16 h: o banco diz que é horizonte do campo, não
  item de bloco) e a playlist CS50P, cuja semana 10 é o projeto final.

## Lacunas, avisos e pendências

1. **`iteradores-e-geradores` sem EN (2 vídeos + 1 embed).** O banco EN não tem candidato; não
   inventei. Único bloqueio real desta entrega para o lado inglês. **Resolvido no Complemento
   (lacunas EN), seção 12.**
2. **`projeto-python` EN parcial.** Os três itens vêm do banco, mas nenhum é um vídeo de
   capstone; estão escolhidos por proximidade (empacotar, automatizar, main guard) e o motivo
   está registrado. **Revisado no Complemento (lacunas EN), seção 14: mantido, com a
   justificativa registrada.**
3. **`arquivos-e-io` EN tem um short não listado no embed** (`0bCWJjW7SgA`): funciona por
   oEmbed e embed (o banco confirma o comportamento), mas é bom saber que não aparece na busca
   do YouTube.
4. **Embeds que são o primeiro episódio de uma série listada**: `regex` (PT). Decisão
   consciente, explicada na seção 13; a regra de dedup do projeto compara URL exata, e o vídeo
   não se repete em nenhum outro bloco.
5. **Três blocos ficam sem série (curso/série) no PT** e nove no EN, por escolha do banco
   (duplas `FICA`) ou por falta de candidato: está dito bloco a bloco. As 15 playlists PT e as 8
   EN do banco, com `thumb` pronto, seguem disponíveis para troca futura.
6. **`FnfSClp_Uno` foi alocado em `tipos-memoria`** e não em `estruturas-essenciais`: os dois
   blocos o pediam, e ele não pode viver em dois. Se a curadoria preferir o contrário, o
   substituto natural em `tipos-memoria` é o MIT L10 (`Z4bm7xzYpKM`, listas e mutabilidade).
7. **Nada foi commitado.** Esta entrega escreve só `bot/kyc-editor/notes/c2-midia-atribuicao.md`
   e `bot/kyc-editor/notes/c2-videos.json`.

## Tabela global de dedup (todos os IDs escolhidos × status)

Playlists normalizadas pelo `list=`; watch pelo ID de 11 caracteres. "Herdado no próprio bloco"
significa que o ID já vive nesse bloco hoje (veredito FICA ou promoção de embed para lista) e
portanto não é novidade no atlas; "livre" significa zero ocorrências nas quatro fontes.

| Bloco | Slot | ID | Título | Dedup (grep nas 4 fontes) |
|---|---|---|---|---|
| `python-basico` | videosPt | `PLHz_AreHm4dlKP6QQCekuIPky1CiwmdI6` | Curso de Python 3 – Mundo 1 (Curso em Vídeo) | herdado no próprio bloco: python-basico / videos.pt (1 ocorrência) |
| `python-basico` | videosPt | `sBZUFk243n4` | Algoritmos e Programação de Computadores I: sobre Python (UNIVESP) | herdado no próprio bloco: python-basico / videos.pt (1 ocorrência) |
| `python-basico` | videosEn | `JP7ITIXGpHk` | CS50P lecture 0: functions and variables (CS50) | herdado no próprio bloco: python-basico / videos.en (1 ocorrência) |
| `python-basico` | videosEn | `UdEX0E9lIQM` | Lecture 2: Strings, Input/Output, and Branching | livre (0 ocorrências) |
| `python-basico` | embedPt | `KSAnIuXExuM` | 3 - Como funciona o Interpretador Python | herdado no próprio bloco: python-basico / articles.pt (1 ocorrência) |
| `python-basico` | embedEn | `OvKCESUCWII` | CS50P - Introduction | livre (0 ocorrências) |
| `controle-de-fluxo` | videosPt | `PLHz_AreHm4dk_nZHmxxf_J0WRAqy5Czye` | Curso de Python 3 - Mundo 2: Estruturas de Controle | livre (0 ocorrências) |
| `controle-de-fluxo` | videosPt | `KsVwmmb_Dv8` | Algoritmos e Programação de Computadores I - Estruturas de condição de três ou mais vias | livre (0 ocorrências) |
| `controle-de-fluxo` | videosEn | `_b6NgY_pMdw` | CS50P - Lecture 1 - Conditionals | livre (0 ocorrências) |
| `controle-de-fluxo` | videosEn | `-7xg8pGcP6w` | CS50P - Lecture 2 - Loops | livre (0 ocorrências) |
| `controle-de-fluxo` | embedPt | `K10u3XIf1-Q` | Curso Python #10 - Condições (Parte 1) | livre (0 ocorrências) |
| `controle-de-fluxo` | embedEn | `vGr1tvjqWs0` | Conditionals - CS50P Shorts | livre (0 ocorrências) |
| `strings-e-texto` | videosPt | `0u27gmeqJZU` | Algoritmos e Programação de Computadores I - Strings | livre (0 ocorrências) |
| `strings-e-texto` | videosPt | `a7DH88vk2Sk` | Curso Python #09 - Manipulando Texto | livre (0 ocorrências) |
| `strings-e-texto` | videosEn | `k9TUPpGqYTo` | Python Tutorial for Beginners 2: Strings - Working with Textual Data | livre (0 ocorrências) |
| `strings-e-texto` | videosEn | `f4_ZPwvKF5g` | String Methods - CS50P Shorts | livre (0 ocorrências) |
| `strings-e-texto` | embedPt | `x-UsB5PzsX4` | Como usar f-strings em Python - Formatação de Strings | livre (0 ocorrências) |
| `strings-e-texto` | embedEn | `nghuHvKLhJA` | Python Quick Tip: F-Strings - How to Use Them and Advanced String Formatting | livre (0 ocorrências) |
| `funcoes` | videosPt | `ezfr9d7wd_k` | Curso Python #20 - Funções (Parte 1) | livre (0 ocorrências) |
| `funcoes` | videosPt | `Pqj326ybCEA` | Aprenda a criar e implementar Funções em Python \| Python do Jeito Certo 2.0 | livre (0 ocorrências) |
| `funcoes` | videosEn | `Qf6OVR8MLnU` | Lecture 7: Decomposition, Abstraction, and Functions | livre (0 ocorrências) |
| `funcoes` | videosEn | `9Os0o3wzS_I` | Python Tutorial for Beginners 8: Functions | livre (0 ocorrências) |
| `funcoes` | embedPt | `9JF7FxG1JJY` | 26 - Curso de Python - Funções - Escopos das Variáveis | livre (0 ocorrências) |
| `funcoes` | embedEn | `lGS6O47debI` | Functions - CS50P Shorts | livre (0 ocorrências) |
| `estruturas-essenciais` | videosPt | `PLHz_AreHm4dksnH2jVTIVNviIMBVYyFnH` | Curso de Python 3 - Mundo 3: Estruturas Compostas | livre (0 ocorrências) |
| `estruturas-essenciais` | videosPt | `ZWj8o692qGY` | Curso Python #19 - Dicionários | livre (0 ocorrências) |
| `estruturas-essenciais` | videosEn | `W8KRzm-HUcc` | Python Tutorial for Beginners 4: Lists, Tuples, and Sets | livre (0 ocorrências) |
| `estruturas-essenciais` | videosEn | `daefaLgNkw0` | Python Tutorial for Beginners 5: Dictionaries - Working with Key-Value Pairs | livre (0 ocorrências) |
| `estruturas-essenciais` | embedPt | `PEQmkZxM0bU` | Algoritmos e Programação de Computadores II - Listas | livre (0 ocorrências) |
| `estruturas-essenciais` | embedEn | `yPyFlO8G6rw` | Dictionaries - CS50P Shorts | livre (0 ocorrências) |
| `arquivos-e-io` | videosPt | `PL5TJqBvpXQv6pHlMrbC-NfgeGE2CGrd1S` | Python na Prática | livre (0 ocorrências) |
| `arquivos-e-io` | videosPt | `J2YsEksMOLw` | Algoritmos e Programação de Computadores II - Arquivos | livre (0 ocorrências) |
| `arquivos-e-io` | videosEn | `Uh2ebFW8OYM` | Python Tutorial: File Objects - Reading and Writing to Files | livre (0 ocorrências) |
| `arquivos-e-io` | videosEn | `VRbkyEFCqZo` | Reading and Writing CSVs - CS50P Shorts | livre (0 ocorrências) |
| `arquivos-e-io` | embedPt | `T17BTNKBeJY` | Manipulando caminhos, pastas e arquivos no Python com pathlib | livre (0 ocorrências) |
| `arquivos-e-io` | embedEn | `0bCWJjW7SgA` | Reading and Writing Files - CS50P Shorts | livre (0 ocorrências) |
| `debug-erros` | videosPt | `RDC5Eu2PKU0` | Algoritmos e Programação de Computadores I - Depuração de programas | livre (0 ocorrências) |
| `debug-erros` | videosPt | `5AY6EnC1yWM` | Como Debugar Python com o VSCode? [Fácil e Rápido] (Hashtag Programação) | herdado no próprio bloco: debug-erros / videos.pt (1 ocorrência) |
| `debug-erros` | videosEn | `LW7g1169v7w` | CS50P - Lecture 3 - Exceptions | livre (0 ocorrências) |
| `debug-erros` | videosEn | `2hsn7AxXKmg` | Debugging - CS50P Shorts | livre (0 ocorrências) |
| `debug-erros` | embedPt | `yffiyHEiUvo` | Como debugar código Python? - Live de Python #197 | livre (0 ocorrências) |
| `debug-erros` | embedEn | `3p3p6kp39to` | How Do You Read a Python Traceback? | livre (0 ocorrências) |
| `pacotes-ambientes` | videosPt | `m1TYpvIYm74` | Ambiente virtual em Python com venv (Otávio Miranda) | herdado no próprio bloco: pacotes-ambientes / videos.pt (1 ocorrência) |
| `pacotes-ambientes` | videosPt | `T3E8hLiIEBk` | Instalar bibliotecas no Python com pip (Programação Dinâmica) | herdado no próprio bloco: pacotes-ambientes / videos.pt (1 ocorrência) |
| `pacotes-ambientes` | videosEn | `4GT8fPvZDv8` | Installing packages with pip (Real Python) | herdado no próprio bloco: pacotes-ambientes / videos.en (1 ocorrência) |
| `pacotes-ambientes` | videosEn | `Y21OR1OPC9A` | Python virtual environments: full tutorial (Tech With Tim) | herdado no próprio bloco: pacotes-ambientes / videos.en (1 ocorrência) |
| `pacotes-ambientes` | embedPt | `naGF7EIUFp0` | Ambientes virtuais e instalação de bibliotecas - Live de Python #191 | herdado no próprio bloco: pacotes-ambientes / articles.pt (1 ocorrência) |
| `pacotes-ambientes` | embedEn | `MztLZWibctI` | CS50P - Lecture 4 - Libraries | livre (0 ocorrências) |
| `testes-design` | videosPt | `rx_YHeNQHN8` | Testabilidade e design (Live de Python #306) | herdado no próprio bloco: testes-design / videos.pt (1 ocorrência) |
| `testes-design` | videosPt | `mkx0CdWiPRA` | SOLID (O básico para você programar melhor) (Código Fonte TV) | herdado no próprio bloco: testes-design / videos.pt (1 ocorrência) |
| `testes-design` | videosEn | `cHYq1MRoyI0` | Pytest Tutorial – How to Test Python Code (freeCodeCamp) | herdado no próprio bloco: testes-design / videos.en (1 ocorrência) |
| `testes-design` | videosEn | `pTB30aXS77U` | Uncle Bob’s SOLID Principles Made Easy 🍀 - In Python! | livre (0 ocorrências) |
| `testes-design` | embedPt | `9EeBGvZjuFU` | Python métodos mágicos: implementando operações matemáticas com TDD (métodos especiais) | herdado no próprio bloco: testes-design / articles.pt (1 ocorrência) |
| `testes-design` | embedEn | `6cnpRCUWhMY` | pytest - CS50P Shorts | livre (0 ocorrências) |
| `orientacao-objetos` | videosPt | `Mim6nnkdOto` | Python Orientado a Objetos: o guia definitivo (Curso em Vídeo) | herdado no próprio bloco: orientacao-objetos / videos.pt (1 ocorrência) |
| `orientacao-objetos` | videosPt | `SOf4ITsh4eo` | Algoritmos e Programação de Computadores II - Programação Orientada a Objetos I | livre (0 ocorrências) |
| `orientacao-objetos` | videosEn | `ZDa-Z5JzLYM` | Python OOP Tutorial 1: Classes and Instances | herdado no próprio bloco: orientacao-objetos / articles.en, migra para videos.en (1 ocorrência) |
| `orientacao-objetos` | videosEn | `RSl87lqOXDE` | Python OOP Tutorial 4: Inheritance (Corey Schafer) | herdado no próprio bloco: orientacao-objetos / videos.en (1 ocorrência) |
| `orientacao-objetos` | embedPt | `KlIL63MeyMY` | Curso POO Teoria #01a - O que é Programação Orientada a Objetos (Curso em Vídeo) | herdado no próprio bloco: orientacao-objetos / articles.pt (1 ocorrência) |
| `orientacao-objetos` | embedEn | `PuxM0hR32GA` | Classes - CS50P Shorts | livre (0 ocorrências) |
| `tipos-memoria` | videosPt | `4L4HUjr9Zlg` | Referência, shallow copy e deep copy em Python | livre (0 ocorrências) |
| `tipos-memoria` | videosPt | `GkgbSIYSHUg` | Escopo e Namespace no Python - Parte 1 (Teoria nos mínimos detalhes) | livre (0 ocorrências) |
| `tipos-memoria` | videosEn | `c32zXYAK7CI` | Garbage Collection Mark and Sweep (Computerphile) | herdado no próprio bloco: tipos-memoria / videos.en (1 ocorrência) |
| `tipos-memoria` | videosEn | `hpsp-LQurco` | Lecture 11: Aliasing and Cloning | livre (0 ocorrências) |
| `tipos-memoria` | embedPt | `FnfSClp_Uno` | Algoritmos e Programação de Computadores II - Tipos Mutáveis e Não Mutáveis em Python | livre (0 ocorrências) |
| `tipos-memoria` | embedEn | `mO_dS3rXDIs` | Python Quick Tip: The Difference Between "==" and "is" (Equality vs Identity) | livre (0 ocorrências) |
| `iteradores-e-geradores` | videosPt | `gHrc6FLBh20` | Geradores, Iteradores e Iteráveis em Python - Aula 25 | livre (0 ocorrências) |
| `iteradores-e-geradores` | videosPt | `ZjwZ9nfhsk4` | Live de Python #151 - Desvendando o yield e as funções geradoras | livre (0 ocorrências) |
| `iteradores-e-geradores` | embedPt | `ax3kaDGa1YE` | Iterators em Python - Objetos Iteradores | livre (0 ocorrências) |
| `regex` | videosPt | `PLbIBj8vQhvm1VnTa2Np5vDzCxVtyaYLMr` | Expressões Regulares em Python | livre (0 ocorrências) |
| `regex` | videosPt | `31FgxWsRRMw` | Expressões Regulares 01 - Metacaracteres - Linux (Bóson Treinamentos) | herdado no próprio bloco: regex-ferramentas (vira regex) / videos.pt (1 ocorrência) |
| `regex` | videosEn | `hy3sd9MOAcc` | CS50P - Lecture 7 - Regular Expressions | livre (0 ocorrências) |
| `regex` | videosEn | `528Jc3q86F8` | Regular Expressions (Computerphile) | herdado no próprio bloco: regex-ferramentas (vira regex) / videos.en (1 ocorrência) |
| `regex` | embedPt | `wBI0yv2FG6U` | Expressões regulares em Python - Parte 1 | livre (0 ocorrências) |
| `regex` | embedEn | `LsW1lL6-ELU` | Capture Groups - CS50P Shorts | livre (0 ocorrências) |
| `projeto-python` | videosPt | `PL5TJqBvpXQv55oh1fRrBol4LSKEqUbVD0` | Curso Python do Jeito Certo 2.0 - Programação para Iniciantes | livre (0 ocorrências) |
| `projeto-python` | videosPt | `9OPVnWk8XPU` | PROJETO pra DEIXAR de SER INICIANTE em PYTHON \| Aprenda a PENSAR e resolver PROBLEMAS DIFÍCEIS | livre (0 ocorrências) |
| `projeto-python` | videosEn | `5KEObONUkik` | How to Package and Publish Python Code the Right Way | livre (0 ocorrências) |
| `projeto-python` | videosEn | `DhUpxWjOhME` | Automated Testing in Python with pytest, tox, and GitHub Actions | livre (0 ocorrências) |
| `projeto-python` | embedPt | `0Eub-aQs-44` | Aprenda a Criar um CLI Para Automatizar seu Trabalho (TUTORIAL COMPLETO EM PYTHON) | livre (0 ocorrências) |
| `projeto-python` | embedEn | `sugvnHA7ElY` | Python Tutorial: if __name__ == '__main__' | livre (0 ocorrências) |

**Total: 81 itens atribuídos; 60 sem nenhuma ocorrência no atlas; 21 herdados no próprio bloco (FICA ou promoção de embed para lista); 0 colisões fora do bloco.**

## Autochecagem da entrega

- `c2-videos.json`: 14 blocos, 54 vídeos de lista (2 PT + 2 EN por bloco, menos o EN de `iteradores-e-geradores`, em lacuna declarada) e 27 embeds (1 PT + 1 EN por bloco, menos o EN da mesma lacuna). *(Atualização do Complemento (lacunas EN): a lacuna foi fechada; os totais passam a 56 vídeos de lista e 28 embeds.)*
- Todo `desc`: 60 a 90 caracteres, sem travessão, PT em português e EN em inglês (checado por script).
- Toda playlist carrega `thumb` verbatim do banco; nenhum vídeo de watch carrega `thumb`.
- Dedup: nenhum ID em dois blocos; nenhum embed igual a um vídeo de lista de qualquer bloco; nenhum embed repetido entre blocos.
- Checagem por `grep` feita nas quatro fontes de dados (tabela acima). Nada foi commitado.

## Complemento (lacunas EN)

Data: 2026-09-26 (fechamento das duas lacunas declaradas em «Lacunas, avisos e pendências»).
Escopo: (1) o trio EN de `iteradores-e-geradores` (2 vídeos + 1 embed, que estavam vazios) e (2) a
revisão do trio EN de `projeto-python` (empacotar + pytest/CI + main guard). Pesquisa real no
YouTube: **22 consultas de busca** com user agent de navegador (`hl=en&gl=US`), mais a releitura
da página oficial de Shorts do CS50P (35 itens, nenhum de iteradores/geradores/decoradores/context
manager) e da semana 9 do CS50P. Verificação item a item por oEmbed
(`https://www.youtube.com/oembed?url=<url>&format=json&hl=en`, título e autor verbatim), HTTP 200
por `curl` e página do watch (duração, views, `isUnlisted=false`). Dedup por ID contra as 4
fontes (`data/videos.{pt,en}.json`, `data/articles.{pt,en}.json`). Nada foi commitado.

### 12. `iteradores-e-geradores` — EN preenchido

Entram no `c2-videos.json` no lugar de `videosEn: []` e `embedEn: null`:

| Slot | ID | Título (oEmbed, verbatim) | Autor (oEmbed) | Duração | Views | oEmbed | HTTP | Dedup (4 fontes) |
|---|---|---|---|---|---|---|---|---|
| `videosEn` | `jTYiNjvnHZY` | Python Tutorial: Iterators and Iterables - What Are They and How Do They Work? | Corey Schafer | 23:08 | 422.711 | ok | 200 | livre (0×) |
| `videosEn` | `bD05uGo_sVI` | Python Tutorial: Generators - How to use them and the benefits you receive | Corey Schafer | 11:14 | 930.074 | ok | 200 | livre (0×) |
| `embedEn` | `LBJlGwJ899Y` | The ins and outs of context managers and try-finally in Python | mCoding | 18:59 | 38.803 | ok | 200 | livre (0×) |

- **Por que estes.** O par de vídeos é a escada do bloco: o protocolo (`__iter__`/`__next__`, "o
  que o `for` esconde") e o `yield` (a função que produz sob demanda). O embed sai dos dois Corey
  e vai para o mCoding para fechar a outra metade declarada do bloco (`with`/context manager, a
  ponte com o bloco 6), em canal diferente dos dois vídeos: "ins and outs" compara context manager
  e `try-finally` de ponta a ponta, que é o degrau de armadilha de recurso.
- **`desc` (inglês, 60 a 90, sem travessão):** 80 e 80 caracteres
  ("The iterator protocol explained: __iter__, __next__ and what the for loop hides." /
  "Generators in eleven minutes: yield and functions that produce values on demand."); `meta`:
  `Corey Schafer · iteradores` e `Corey Schafer · geradores`. Embed `why` (inglês): "Context
  managers and try-finally compared: how Python really frees resources."
- **Rejeitados e por quê.** Todos os itens desta tabela foram verificados nesta rodada (título e
  autor verbatim do oEmbed, HTTP 200, dedup 0× nas 4 fontes; nenhum veio de memória):

| ID | Título (oEmbed, verbatim) | Autor (oEmbed) | Dur. | HTTP / dedup | Por que ficou de fora |
|---|---|---|---|---|---|
| `6pgodt1mezg` | CS50P - Lecture 9 - Et Cetera | CS50 | 2:29:04 | 200 / 0× | única aula do CS50P que toca `yield` e iteradores, mas em capítulo de miscelânea (sets, argparse, type hints, map/filter): 2,5 h para dois tópicos do bloco. Fica como aula de horizonte. |
| `0fEJFRKJN4U` | Lecture 8: Functions as Objects | MIT OpenCourseWare | 1:17:45 | 200 / 0× | a "metade de decoradores" já mapeada em §4.2 para o bloco de funções; não foi movida. |
| `FsAPt_9Bf3U` | Python Tutorial: Decorators - Dynamically Alter The Functionality Of Your Functions | Corey Schafer | 30:27 | 200 / 0× | decoradores são leitura neste bloco (o decorador do pytest); reserva. |
| `KlBPCzcQNU8` | Python Tutorial: Decorators With Arguments | Corey Schafer | 6:12 | 200 / 0× | continuação do anterior; não serve sozinho. |
| `QH5fw9kxDQA` | Python Decorators: The Complete Guide | ArjanCodes | 27:59 | 200 / 0× | mesma razão do `FsAPt_9Bf3U`; reserva. |
| `-aKFBoZpiqA` | Python Tutorial: Context Managers - Efficiently Managing Resources | Corey Schafer | 20:37 | 200 / 0× | alternativa direta do embed; perdeu por repetir canal (Corey já ocupa os dois vídeos). |
| `14z_Tf3p2Mw` | Building A Custom Context Manager In Python: A Closer Look | ArjanCodes | 14:39 | 200 / 0× | assume `with` já sabido ("a closer look" em context manager custom); o embed é o primeiro degrau. |
| `tmeKsb2Fras` | Python Generators | mCoding | 15:32 | 200 / 0× | mesmo assunto do `bD05uGo_sVI`; reserva de profundidade. |
| `1p7xa_BHYDs` | Python itertools - The key to mastering iteration | mCoding | 20:03 | 200 / 0× | itertools é além do escopo do bloco. |
| `hVFKy9Gw95c` | Python Iterators! COPY or NO COPY? | mCoding | 7:10 | 200 / 0× | recorte de nicho (quais builtins copiam). |
| `aumxFs2DO5o` | A Deep Dive Into Iterators and Itertools in Python | ArjanCodes | 21:01 | 200 / 0× | iteradores + itertools; o protocolo fica mais claro no Corey. |
| `5VN-3rIUPZ8` | What Most Python Developers Miss About Generators | ArjanCodes | 24:00 | 200 / 0× | geradores para quem já sabe; alcance pequeno. |
| `C3Z9lJXI6Qw` | Python Coding Problem: Creating Your Own Iterators | Corey Schafer | 13:47 | 200 / 0× | problema de codificação; bom de exercício, não de degrau. |
| `G1lJeEIl05o` | Learn Python generators in 8 minutes! 🚰 | Bro Code | 8:02 | 200 / 0× | canal fora da lista de fontes candidatas; reserva leve. |
| `u3T7hmLthUU` | Python Generators Explained | Tech With Tim | 28:36 | 200 / 0× | mesmo assunto; canal com uso parcimonioso. |
| `GWZf_B129zs` | Python Generators - Visually Explained | Visually Explained | 15:07 | 200 / 0× | bom material, mas o canal não está entre as fontes candidatas; reserva. |
| `UzDuMsnTIGQ` | Generators and Classes - Python Basics with Sam | freeCodeCamp.org | 1:18:32 | 200 / 0× | stream longo misturando geradores e classes; sem foco. |

- **Notas.** (a) Não existe short de geradores no CS50P: a página oficial de Shorts (35 itens,
  relida nesta rodada) não tem nenhum item de iteradores, geradores, decoradores ou context
  manager; o anexo §4.9 continua correto. (b) `LBJlGwJ899Y` não repete nenhum vídeo do bloco nem
  de outro bloco, e não é uma lista do próprio bloco. (c) Se a curadoria preferir um item de
  decoradores no lugar do de context manager, `FsAPt_9Bf3U` e `QH5fw9kxDQA` são os substitutos
  verificados.

### 14. `projeto-python` — mantido

Justificativa em uma linha: **a busca real (22 consultas) não achou capstone EN (CLI + argparse +
pytest); os "projeto" que existem usam Click, são jogos, são compilações de mini-projetos ou são
tutoriais de argparse sem projeto nem testes, e o trio atual cobre as três pernas declaradas do
capstone (pyproject, automação de pytest e main guard).**

| Candidato | Título (oEmbed, verbatim) | Autor (oEmbed) | Dur. | HTTP / dedup | Veredito |
|---|---|---|---|---|---|
| `5KEObONUkik` (mantido) | How to Package and Publish Python Code the Right Way | ArjanCodes | 20:28 | 200 / 0× | perna do pyproject/pacote. |
| `DhUpxWjOhME` (mantido) | Automated Testing in Python with pytest, tox, and GitHub Actions | mCoding | 27:06 | 200 / 0× | perna dos testes/CI. |
| `sugvnHA7ElY` (mantido, embed) | Python Tutorial: if __name__ == '__main__' | Corey Schafer | 8:43 | 200 / 0× | o script que vira programa. |
| `FWacanslfFM` | How to Build a Python CLI Tool People Actually Want to Use | ArjanCodes | 25:11 | 200 / 0× | avaliado: o projeto ponta a ponta mais próximo, mas é **Click** (o capstone pede argparse) e não mostra testes; não substitui. |
| `sv46294LoP8` | python cli tested with pytest - (beginner to intermediate) anthony explains #001 | anthonywritescode | 23:04 | 200 / 0× | avaliado: esqueleto de CLI testado, estilo denso e alcance pequeno; não é capstone. |
| `znuocj_7PMc` | Getting Started Building a Python CLI With argparse | Real Python | 17:13 | 200 / 0× | avaliado: tutorial de argparse (excerto de curso), sem projeto nem testes. |
| `aGy7U5ItLRk` | Argparse Tutorial - Python  2023 (Creating Your First CLI) | Indently | 18:59 | 200 / 0× | avaliado: tutorial de argparse, sem projeto nem testes. |
| `_ZqAVck-WeM` | Python Project Tutorial - Your First Python Project | freeCodeCamp.org | 1:02:34 | 200 / 0× | avaliado: jogo, não CLI. |
| `th4OBktqK1I` | Learn Python With This ONE Project! | Tech With Tim | 55:04 | 200 / 0× | avaliado: jogo (slot machine); fora do escopo. |
| `8ext9G7xspg` | 12 Beginner Python Projects - Coding Course | freeCodeCamp.org | 3:00:29 | 200 / 0× | avaliado: compilação de 12 mini-projetos; horizonte, não item de bloco. |

Registro: se o dono quiser mesmo assim um vídeo de CLI no trio, o candidato verificado é
`FWacanslfFM`; a troca natural seria por `5KEObONUkik`, com a perda do item de pyproject anotada.
Sem decisão explícita, o trio fica como está.

### Checagem final de dedup (IDs novos × 4 fontes)

Contagem de ocorrências do ID exato em cada arquivo (mesma regra de URL exata do
`kyc_video_fix.py`), rodada no fim desta sessão, sobre o `c2-videos.json` já editado. Saída
colada:

```
jTYiNjvnHZY: videos.en.json=0 videos.pt.json=0 articles.en.json=0 articles.pt.json=0 | total=0 | no c2-videos.json=1x
bD05uGo_sVI: videos.en.json=0 videos.pt.json=0 articles.en.json=0 articles.pt.json=0 | total=0 | no c2-videos.json=1x
LBJlGwJ899Y: videos.en.json=0 videos.pt.json=0 articles.en.json=0 articles.pt.json=0 | total=0 | no c2-videos.json=1x
---
candidatos (24) com colisão nas 4 fontes: nenhum (todos 0)
```

- **0 colisões** nos três IDs novos e nos 24 candidatos verificados da rodada (reservas
  incluídas).
- Autochecagem estrutural do `c2-videos.json` depois da edição: 14 blocos, **56 vídeos de lista**
  (2 PT + 2 EN por bloco) e **28 embeds** (1 PT + 1 EN por bloco); nenhum ID repetido dentro do
  arquivo; `iteradores-e-geradores` com `videosEn` de 2 itens (80 e 80 caracteres de `desc`) e
  `embedEn` presente, distinto dos dois vídeos do bloco.

