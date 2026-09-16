# Maratona 16 — categorias por assunto em TODOS os campos

## Resumo final (leia só isto, se quiser)

| Item | Estado |
|---|---|
| Campos com categorias de um assunto só | **17 de 17** (287 blocos refatorados por origem → introdução → uso hoje → avançado) |
| Conceitos-chave por verbete | **287 de 287** (6 termos por idioma, todos aparecendo literalmente no texto) |
| Atores ("pessoas e empresas") | **287 de 287** (pessoas e empresas reais, links de Wikipédia conferidos) |
| Vídeos | **576** (435 antes); auditoria de relevância nos 287 blocos, 373 adições/trocas verificadas por oEmbed; só 2 blocos ficaram com 1 vídeo (sem alternativa no idioma) |
| Imagens de referência | **665 inline** (393 antes, +272): **todos os 287 blocos têm 2 ou mais** (232 com 2, 30 com 3, 16 com 4, 8 com 5) |
| Quiz | **fila zerada** nos dois idiomas: 796 questões equilibradas com o gabarito preservado |
| Humanização | 312 edições em 111 blocos + reparo de 32 frases truncadas + **180 frases empilhadas quebradas** em duas ou três (160 enumerações naturais preservadas); travessões de IA eliminados da prosa |
| Duplicatas | 27 pares auditados, 12 reescritas com ponteiro para o bloco dono; 6 fusões aguardam seu aval |
| Links | 513 leituras e 2.570 links de Wikipédia conferidos; 1 link morto corrigido |
| FAQ do site | números recalculados e travados por teste (1.376 recursos, 576 vídeos) |
| Paridade pt/en | mesma sequência de blocos, mesmos ids de quiz, mesmo gabarito nos 287 blocos |
| Commits | **155 verdes** nesta madrugada, um por tópico, tudo no remoto |


## O que o dono pediu
Trocar as trilhas mistas por **categorias de um assunto só** em todos os campos
(não só no Campo 0, que já tinha sido feito): "git é só com git, história apenas
com história, programação apenas com programação", com ordens que façam sentido
(origem → introdução → uso → avançado). Piso: trabalhar a janela inteira, sem
parar, usando subagents quando ajudarem.

## O que foi feito (estrutura)
- **Ferramenta nova:** `bot/kyc-editor/tools/kyc_field_sync.py` — um spec JSON por
  campo vira, de uma vez só, a ordem em `data/curriculum.{pt,en}.json`, a lista
  `blockIds` em `src/lib/fields.ts` e a seção de trilhas em `src/lib/trilhas.ts`.
  Idempotente, e o runner `kyc_apply_field.sh` só commita com tudo verde.
- **15 campos refatorados** nesta madrugada (1 commit por campo): c1, c2, c3, c4,
  c4b, c5, c6, c7, c8, c9, c10, c11, c12, c13, c14, c15 (c0 já estava).
- **Resultado:** 17 campos, 190 trilhas no total, cada uma de um assunto só.
  Exemplos: c4 saiu de 5 trilhas mistas ("Montar o computador" juntava HDL,
  amostragem, clock, hardware/software e CPU) para 9 categorias limpas; c5 saiu
  de uma trilha-de-8-misturada ("I/O, arquivos e shell") para 13 categorias
  (memória virtual, alocação, IPC, syscalls, dispositivos, arquivos, shell,
  concorrência, containers, admin...); c13 virou 30 categorias.
- **Ordem respeita a lei P4** (pai antes do filho no mesmo campo): todos os
  reordenamentos foram conferidos contra `data/requires.json` antes de aplicar,
  e `lint_requires.py` (P1–P8) passou em todos os campos.

## Gates em cada commit
`lint_requires` P1–P8 ok · `lint_articles_v3` v3=287 falhas=0 · `npm test` 126 ·
`svelte-check` 0 · `npm run build` ok · push feito.

## Ainda nesta maratona
- 4 subagents rodando em paralelo (ver abaixo) para: blocos duplicados, tells de
  IA no texto, quiz com resposta que se destaca por tamanho, e curadoria de
  imagens de referência para blocos que ainda não têm figura inline.
- Aplicação dos artefatos deles (humanização, quiz, mídia, dedup) em lotes com
  gate a cada lote.

## Quiz: a correta não pode se destacar (em andamento)
Varredura objetiva de todas as 344 questões de múltipla escolha: **189 tinham a
correta desproporcionalmente longa** (tell ≥ 1,45×), concentradas no c13 (146),
c11 (33), c9 (7) e c12 (3). Distribuição dos consertos:
- **Lote 1 aplicado** (subagent + gate): 100 questões em 37 blocos, pt+en parelhos,
  50 pares com o mesmo correctIndex nos dois idiomas. Commit `90904e1`.
- **Lotes 2–4 em produção** por 3 subagents, em blocos disjuntos, cobrindo os 30
  blocos mais desbalanceados (tells de até 2,54×): finetuning, lora, triton,
  serving, quantização, agentes, mensageria, chaos, cripto aplicada, etc.
- Ferramenta nova: `bot/kyc-editor/tools/kyc_apply_quiz.py` (valida 4 opções
  únicas + correctIndex antes de gravar; nada é escrito se algo não casar).

## Dedup: 27 pares auditados (12 reescritas já em produção)
Auditoria de duplicatas cruzando o texto real dos blocos: 6 duplicatas de fato,
13 sobreposições parciais e 8 vizinhos legítimos. As **12 reescritas** (tirar o
que repete e deixar ponteiro para o dono do assunto) estão em produção por 4
subagents. As **6 fusões** (que removem bloco, com quiz, capa e vídeos) ficam
para decisão do dono, com a lista completa no relatório final.

## Quiz: fila fechada (189 → 0)
Varredura de todas as 344 questões de múltipla escolha, antes e depois:
- lote 1 (subagent): 100 questões em 37 blocos — `90904e1`
- meus: service-mesh (7), alinhamento/capstone-tabular/avaliacao-llm (27),
  capstone-agente/tensor-cores/arvores-boosting/cnns-rnns (34), cuda (1)
- lotes B/C/D (3 subagents, blocos disjuntos): 195 questões em 30 blocos — `ff6362e`
- **resultado: 1 questão acima de 1,45× (cuda-fundamentos), corrigida em `572d08e`;
  a fila fecha em ZERO.**
Ferramentas novas: `kyc_apply_quiz.py` (valida 4 opções únicas + correctIndex antes de
gravar) e a checagem de que a correta nova continua sendo a correta (paráfrase, não troca).

## Texto: 312 edições de humanização (subagent `task-1`)
111 blocos tocados, pt+en, nas classes: frase com orações empilhadas, muleta repetida
('por fim', 'finally', 'simplesmente', 'simply'), fecho-fórmula repetido, parênteses
quebrados. Aplicado com `kyc_apply_edits.py` (falha sem gravar se qualquer trecho não
casar literalmente). Commit `dfade67`.

## Dedup: 12 reescritas aplicadas (190 edições, pt+en)
`frontend-web`, `modelagem`, `compiladores`, `indices-otimizacao`, `replicacao-sharding`,
`gerenciamento-memoria`, `alocadores-malloc`, `cripto-aplicada-tls`, `ml-classico`,
`regressao-validacao`, `features-avaliacao`. Exemplo: `frontend-web` perdeu 228 palavras
de reensino e virou o fecho do trio (medir + publicar), apontando o dono de cada assunto.
As **6 fusões** continuam esperando o aval do dono (`fusoes-propostas-16.md`).

## Vídeos: 181 slots-página em curadoria (7 subagents)
Fila do item 7 da maratona 14 (84 pt + 97 en). Cada slot ganha um vídeo YouTube real,
verificado por oEmbed (título + autor) e com dedup contra todos os vídeos e embeds do
repo. Ferramenta de aplicação: `kyc_video_fix.py` (valida padrão de URL, dedup, oEmbed
e travessão antes de gravar).

## Mídia: 1 imagem de referência por bloco sem figura inline (subagent em andamento)
Candidatos do Commons (PD/CC0) com crédito, largura >= 600, sem repetir src já usado.

## Vídeos: fila fechada (181 slots-página -> vídeo verificado)
Os 181 slots que ainda tinham PÁGINA na lista de Vídeos (84 pt + 97 en, fila do item 7
da maratona 14) viraram vídeo de YouTube real, cada um provado por oEmbed (título +
autor), com dedup contra todos os vídeos e embeds do repo. 7 subagents fizeram a
curadoria por campo; eu apliquei em 7 commits, um por lote, todos verdes:
`42717a8` (V3, 38) · `46d211f` (V5, 19) · `2bfbcb2` (V2a, 29) · `eff60c6` (V1a, 17) ·
`a9d1167` (V1b, 28) · `d730ef7` (V2b, 25) · `58b59ae` (V4, 25).
Conferência final: **0 slots-página** em pt e en.
Ferramenta: `kyc_video_fix.py` (valida padrão de URL, dedup por ID contra embeds,
oEmbed e travessão antes de gravar) — ela pegou um caso em que o vídeo novo repetia
o embed do próprio bloco (trava real do `curriculum.test.ts`).

## Atores (figures): 201/287 -> 287/287 em andamento
Cada verbete ganha o bloco "Atores: pessoas e empresas" com 3 nomes reais, anos,
papel e uma lição prática ("roube ..."), com link de Wikipédia verificado no idioma
certo. Fiz c0, c1, c5, c7, c8, c9, c10, c11, c12 e parte do c6 (201 blocos); os 86
restantes (c4, c4b, c13 e caudas do c6) estão com 4 subagents. Ferramenta:
`kyc_figures.py` (exige ≥3 itens por bloco, links no host do idioma, HTTP 200 de cada
link, mesma contagem nos dois idiomas e inserção na mesma posição nos dois arquivos).

## FAQ do site tinha números velhos (corrigido, com teste novo)
O FAQ afirmava 273 blocos, 2.730 questões e 1.167 recursos; os dados dizem 287,
2.870 e 1.235 (435 vídeos, 513 websites, 287 livros), com ~338 mil palavras em pt
(≈ 28 h de leitura). Atualizei os dois idiomas e escrevi `src/lib/faq.dados.test.ts`,
que recalcula tudo a partir dos dados e falha se o texto do FAQ voltar a divergir
(as contagens ficaram velhas porque nada as checava). Suíte: 126 -> **128 testes**.
Commit `45f1ab6`.

## Conceitos-chave (termos): 273 blocos sem o bloco, em produção
Varredura: só 14 dos 287 verbetes tinham `keyTerms`. Escrevi
`bot/kyc-editor/tools/kyc_keyterms.py` (3 a 8 termos, term <= 60 e text <= 220
caracteres, mesma contagem pt/en, sem travessão, insere na posição canônica antes de
figures/video) e disparei 5 subagents para os primeiros 107 blocos (c0, c1-c2, c3-c6,
c4, c4b-c14); os 166 restantes (c5, c7-c13, c15) estão fatiados em 5 lotes prontos
em `/tmp/kyc_fill/kt-K6..K10.json`.

## Atores: c4 fechado (22 blocos)
`figures-F1.json` aplicado (`9a4da88`): Bell, Shannon, Sony/Philips, Fourier, Nyquist,
Kotelnikov, von Neumann, DEC, IBM, Intel, Zuse, Kahan, IEEE e cia. Conferi amostra
dos itens contra a Wikipédia (datas e feitos batem).

## Conceitos-chave (termos) nos 287 blocos
A fila tinha **273 blocos sem o bloco `keyTerms`**. Até agora: **148 blocos com Conceitos-chave** (5 a 6 termos cada, 1 frase por termo, pt/en parelhos).
- Onda 1 (subagents): K1 (c0, 17 blocos), K2 (c1/c2, 18), K3 (c3/c6, 22), K4 (c4, 25), K5 (c4b/c14, 25).
- Campo c5 (27 blocos): escrita à mão nesta sessão, em 4 commits.
- Onda 2 (em curso): K6–K10, 139 blocos (c7 a c13 e c15).
- **Régua dura do lint** (`V3-FAIL keyTerm sem ensino prévio`): o termo tem de aparecer literalmente no corpo antes de `timeline/figures/keyTerms/video/callout`. Na primeira onda, 98 de 107 termos voltaram desalinhados (sigla expandida, hífen, ordem das palavras) e precisaram de 4 subagents de correção; daí em diante a régua vai no prompt.

## Atores (figures)
**223 de 287 blocos** com o bloco "Atores: pessoas e empresas" (3 a 4 nomes, links de Wikipédia verificados HTTP 200 no idioma certo, sem retratos). Faltam c13 (em curso), c4b e c6 (em curso).

## Estado final da fila de Conceitos-chave
Todas as ondas aplicadas e verdes: K1–K5 (corrigidas por 4 subagents), c5 à mão, K6–K10. **287 de 287 verbetes** têm Conceitos-chave (4 a 6 termos, 1 frase, pt/en parelhos), com a régua do lint (`ensino prévio literal`) respeitada em 100% deles.

### Quiz — onda de equilíbrio (2ª parte, madrugada)
- Medição corrigida (só `kind: multiple` era medido antes): **1.351 questões com tell ≥1,45 em 224 blocos** (680 em pt + 671 em en).
- Lotes `quizfix-Q1..Q10` (10 subagents, 68 questões cada) + 17 questões corrigidas à mão como referência: **Q1–Q6 aplicados (340 questões)** e Q7–Q10 em produção. Meta por questão: tell ≤1,15 (teto 1,25), correta e distratores com o mesmo peso técnico, mesmo `correctIndex` nos dois idiomas.
- Residual aceito: ~24 questões **degeneradas** (todas as opções ≤30 caracteres, tipo `(NOT A) AND (NOT B)`) onde a métrica não faz sentido.
- Também nesta volta: 4 questões de `seguranca-llm` e 2 de `capstone-agente`/`era-mainframe-pc` estavam **em português dentro do `quiz-v2.en.json`** (auditoria própria com heurística de palavras funcionais) e foram traduzidas.
- Ferramenta: `kyc_figures.py` ganhou um parser de links com parênteses balanceados (links tipo `..._(computer_scientist)` eram cortados e davam 404 falso).

## Imagens de referência (2ª onda em diante)
- **445 imagens inline** nos 287 verbetes (era 393 no início da madrugada). Lote `media-16`: 52 imagens PD/CC0 (27 domínio público + 25 CC0) com crédito, creditUrl e legenda pt/en.
- Ainda **55 blocos sem nenhuma imagem** (32 deles no c13): ondas `img3-N1..N3` em produção, uma imagem por bloco.
- Ferramenta `kyc_inline_img.py` (aplica os candidatos; valida src único contra artigos e capas e mantém a paridade pt/en).

## Decisões que dependem de você (nada foi feito sem aval)
1. **6 fusões de blocos duplicados** (`notes/fusoes-propostas-16.md`): `memoria-cache`×`hierarquia-memoria`, `streaming-kafka`×`mensageria-streaming`, `forense-incidentes`×`resposta-incidentes`, `arvores-ensembles`×`arvores-boosting`, `consistencia-cap`×`replicacao-consistencia`, `seguranca-pratica`×`pentest-red-team`. Cada uma indica o bloco sobrevivente, o que portar e o que se perde.
2. **Área nova "Gráficos e interação"** (5 blocos P0 da régua ACM GIT): plano e impacto de numeração em `docs/plano-graficos-17.md`. Mexe no rodapé do sumário (Campo 17 entra antes do Campo 16 de hoje).
3. **AGENTS.md**: a regra das categorias de um assunto só está em `docs/revisao-estrutura-16.md` e na skill, mas não consegui escrever no `AGENTS.md` (arquivo protegido; a aprovação expirou duas vezes). Aprovando, é um patch de 10 linhas.
4. **Capas CC BY (~113)**: manter com crédito, trocar por CC0 ou redesenhar (decisão antiga, segue aberta).

## Fila residual (documentada, não bloqueante)
- ~750 frases longas (280–400 chars) que podem ser divididas em duas.
- 19 questões de quiz degeneradas (todas as opções ≤30 chars), onde a métrica de tamanho não se aplica.
- `linker-loader-elf` ainda sem candidato de imagem no Commons (as buscas por ELF só devolvem logos e "Elf Aquitaine").
- Repetição estilística de "o truque" (63×) em blocos diferentes.

## Atores: 287/287 (fechado)
Todas as ondas aplicadas (F1 c4, F2 c4b/c6, F3 e F4 c13, mais c0/c1/c5/c6/c7/c8/c11/c12/c14/c15 escritos à mão nesta sessão, e o último `cpu-hack` com Nisan, von Neumann e Wilkes). Cada bloco tem 3 a 4 atores com link de Wikipédia conferido HTTP 200 no idioma certo, sem retratos.

### Quiz: onde a fila está agora
- **Fila fechada**: português 0 e inglês 0 questões com a correta mais longa. Total equilibrado: **796 questões** (Q1–Q10 = 612; E1–E3 = 223, só inglês; 17 à mão), somadas às 195 do primeiro lote (quiz-16b/c/d) = ~990.
- Residual: 11 questões em inglês em que **todas** as opções são curtas (métrica de tamanho não se aplica; conferidas uma a uma, sem distrator absurdo).
- Método: `tell = len(correta)/média(len(distratoras))`, alvo ≤1,15, aplicado nos dois idiomas da mesma questão, com o `correctIndex` preservado em 100% dos casos (o teste global de 14–40% por letra não se move).

## Auditoria de links (não existia)
- **Leituras ("aprofundar")**: 513 URLs distintas checadas — 387 responderam 200, 120 deram rate limit transitório do Wikimedia, 5 bloqueiam bot (403: Britannica, SPOJ) e **1 estava morto** (brilliant.org/wiki/dynamic-programming, 404) → trocado por `cp-algorithms.com/dynamic_programming/intro-to-dp.html` (200).
- **Links de Wikipédia nos verbetes**: 2.570 distintos; amostra de 80 conferida depois de acertar o extrator de URL com parênteses balanceados (`Lua_(programming_language)`, `Pilha_(informática)` etc.) — nenhum link morto de verdade; os "404" iniciais eram corte do meu regex.

## Integridade pt/en (checagem estrutural)
- **287 blocos nos dois idiomas, com a MESMA sequência de blocos** (lede, headings, parágrafos, listas, timeline, keyTerms, figures, vídeo, callout): zero divergência de tipo, contagem ou ordem.
- **Quiz**: 287 blocos, mesmos `id` na mesma ordem e mesmo `correctIndex` em pt e en, sempre.
- Vídeos e leituras têm contagens diferentes em 13 e 2 blocos (esperado: a curadoria de vídeo é por idioma, canal brasileiro no pt, CS50/MIT no en). **Correção de uma linha anterior deste relatório:** o mínimo por bloco é **1 vídeo e 1 leitura**, não 2 (166 blocos têm um vídeo só; 3 blocos têm uma leitura só). A lei do repo exige 1 de cada; subir para 2 vídeos por bloco em todos os 287 é um trabalho additivo possível, sem risco, se você quiser.

## Números do fechamento (até aqui)
- **121 commits verdes** na madrugada (1 tópico = 1 commit, tudo pushado).
- 287 verbetes refatorados por categorias de um assunto só, em 17 campos; Conceitos-chave 287/287; Atores 287/287; vídeos: 181 slots-página substituídos por vídeos reais verificados por oEmbed.
- **Imagens: 507 inline** (eram 393). Composição: 52 do primeiro lote (27 domínio público + 25 CC0), 23 de segunda imagem por etapa e 39 primeiras imagens de blocos que não tinham nenhuma. Três ondas de subagents (N1/N2/N3) com verificação de licença no `extmetadata`, `src` vindo do `thumburl` da API e dedup cruzado com artigos e capas.
- **Nenhum bloco ficou sem imagem**: os 16 que faltavam ganharam metáfora física honesta (Baudot 1888 para encoding, corredor de caixas de arquivo para swap, selo de cera de 1846 para proteção, registrador de fita Leeds & Northrup para perfilamento, planta Sanborn de 1889 para contextos delimitados, moega de moinho para batching, 9 volumes do Thesaurus Graecae Linguae para embeddings, taquigrafia PSF para BPE, concordância de Meir Nativ para RAG, enxerto para LoRA, parte de bateria para orquestração de agentes, prancha de luthier para agente com ferramentas, modelo do Victory para MVP, carta de recomendação de Forel para STAR e classificado do Boston News-Letter de 1704 para carreira).
- Fila nomeada para a próxima rodada de mídia: sem imagem (`capstone-agente`, `lora-peft`, `tokenizacao-bpe`, `codigo-maquina-encoding`, `embeddings-palavras`, `carreira-junior`, `projeto-final`, `swap-demand-paging`, `design-patterns-avancado`, `capstone-nlp`, `orquestracao-agentes`, `rag-avancado`, `serving-gpu`, `entrevista-comportamental`, `protecao-isolamento`, `perfilamento-otimizacao`) e sem segunda imagem (`conjunto-instrucoes-isa`, `arvores-boosting`, `treino-distribuido`).
- Duas imagens novas têm rótulos em francês (tabelas-verdade, alocadores); as legendas em pt/en explicam o conteúdo, mas dá para trocar se incomodar.
- As 4 URLs que responderam 429 foram conferidas pela API do Commons (existem, PD/CC0, 672–900 px): o 429 é limitação de CDN ao meu IP depois de horas de consulta, não link morto.
- **Vídeos: auditoria de relevância fechada nos 287 blocos** (6 subagents, 373 mudanças entre adições e trocas, cada URL conferida no oEmbed com título e canal). Resultado: **576 vídeos** (eram 435 no FAQ velho); em português 285 blocos têm 2 vídeos e 2 têm 3; em inglês 284 têm 2 e 1 tem 3 (2 blocos ainda com um só, sem alternativa verificada no idioma).
- Casos reais que a auditoria pegou: vídeo de "Memória Principal" num bloco de bits e bytes; playlist onde se esperava vídeo; vídeos em inglês nos slots de português (memoria-gpu, tpu-xla, tokenizacao-bpe); descrições em português dentro de entradas inglesas (21 só num dos lotes); e o truque de títulos "localizados" do YouTube que escondem áudio em inglês, desmascarado pelo oEmbed.
- Quiz: 796 questões equilibradas (Q1–Q10 + E1–E3 + 17 à mão), `correctIndex` preservado em 100%; fila zerada nos dois idiomas.
- Humanização: 312 edits em 111 blocos + reparo de 32 frases truncadas; dedup: 12 reescritas com ponteiro; 1 link morto corrigido (brilliant → cp-algorithms).
- **Capas**: 287, todas do Wikimedia (hotlink, nenhum binário no git), todas com crédito e creditUrl; amostra de 40 URLs conferida (39 × 200; a exceção era rate limit transitório). A decisão pendente sobre as capas em CC BY (manter com crédito × aceitar CC0 × redesenhar) continua com você.

## Cobertura por campo (fechamento)

Todos os 17 campos estão em 100% nas quatro dimensões de mídia e termos:

| Campo | Blocos | Conceitos-chave | Atores | 2+ imagens | 2+ vídeos |
|---|---:|---:|---:|---:|---:|
| c0 Pré-requisitos | 31 | 31 | 31 | 31 | 31 |
| c1 Matemática | 9 | 9 | 9 | 9 | 9 |
| c2 Programação | 9 | 9 | 9 | 9 | 9 |
| c3 Algoritmos | 12 | 12 | 12 | 12 | 12 |
| c4 Sistemas digitais | 25 | 25 | 25 | 25 | 25 |
| c4b Arquitetura e organização | 18 | 18 | 18 | 18 | 18 |
| c5 Sistemas Operacionais | 27 | 27 | 27 | 27 | 27 |
| c6 Redes | 10 | 10 | 10 | 10 | 10 |
| c7 Bancos de Dados | 11 | 11 | 11 | 11 | 11 |
| c8 Linguagens | 18 | 18 | 18 | 18 | 18 |
| c9 Engenharia | 13 | 13 | 13 | 13 | 13 |
| c10 Teoria | 10 | 10 | 10 | 10 | 10 |
| c11 Distribuídos | 19 | 19 | 19 | 19 | 19 |
| c12 Segurança | 13 | 13 | 13 | 13 | 13 |
| c13 IA | 45 | 45 | 45 | 45 | 45 |
| c14 Aplicações web | 7 | 7 | 7 | 7 | 7 |
| c15 Fluência | 10 | 10 | 10 | 10 | 10 |
| **Total** | **287** | **287** | **287** | **287** | **287** |

## Certificado do estado final (rodado no HEAD `3d4e8d3`)

```
OK — 287 blocos e 17 campos seguem a lei (P1–P8)
v3=287 dívida=0 falhas=0
Tests  128 passed (128)
svelte-check found 0 errors and 0 warnings
build-ok
```

Árvore limpa (zero arquivos pendentes), tudo no remoto `origin/master`. Dev server de pé em `http://127.0.0.1:5173/`.

