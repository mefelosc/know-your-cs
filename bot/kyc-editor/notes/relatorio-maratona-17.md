# Rodada 17 — Campos 0 e 1 refeitos sob a premissa bottom-up

## Resumo final (leia só isto, se quiser)

| Item | Estado |
|---|---|
| Campo 0 (pré-código) | **17 blocos** — rampa bottom-up sem atalho. Commit `62f6c14` (25/09, 01:29) |
| Campo 1 (matemática) | **15 → 17 blocos**, refeitos do zero sob a mesma premissa. Commit `b00e4b2` (26/09, 05:38) |
| Pesquisa | 5 frentes paralelas (ordem canônica em 9 fontes, livros, trilhas, mídia pt/en) — 5 arquivos em `bot/kyc-editor/notes/c1-pesquisa-*.md` |
| Rascunhos | 17 blocos × 5 arquivos (artigo/quiz/meta, pt+en), em 2 ondas de subagents (52 min + 1 h 21 min) |
| Conteúdo do C1 | 34 vídeos (17 pt + 17 en) + 17 embeds, 170 questões, 56 imagens inline, 22 livros, 29 leituras por idioma, 27.370 palavras (pt) |
| Atlas agora | **290 blocos**, 17 campos, 440 mil palavras, 2.900 questões, 1.399 recursos (584 vídeos, 520 sites, 295 livros) |
| Gates | `lint_requires` P1–P8 ok · v3=289 falhas=0 · escada=290 fora=0 · **137 testes** · svelte-check 0/0 · build com 290 páginas pré-renderizadas |
| Revisão | **concluída**: 180 achados (C1-pt 33, C1-en 56, quizzes 57, C0 34) triados; R1–R4 = 400 edits aplicados com dry-run 1× + gates verdes — commits `1f1492a` e `9548cb3` |

## O que o dono pediu

- C0 (verbatim): *"refaça todo o conteúdo, porém nessa premissa, seguindo historia da computacao, como estudar, todos os pré requisitos pro resto do projeto, então pode refazer tudo que quiser, criar, remover, mudar o agents.md ou e guardar tudo em um memory.md, preciso que cada bloco seja um pré requisito bem explicado"* + *"ao terminar revise tudo do 0"* + *"tem o tempo que quiser"*.
- C1 (verbatim): *"faça o mesmo para o c1, pesquise, desenvolva, pense, e crie, tem o tempo que quiser"*.
- Autorização: *"pode spawnar subagents se precisar de mais poder de fogo."* / modo yolo.

## Como foi feito (pipeline)

1. **Recon** — inventário do campo (15 blocos, 15 capas, 30 vídeos, 19.494 palavras), dependentes externos mapeados em c2/c3/c4/c7/c8/c10/c13.
2. **Pesquisa em 5 frentes** (subagents, 38 min): ordem canônica do assunto em 9 fontes (BottomUpCS, OSSU, CS2023, cursinhos…), livros, trilhas reais, mídia pt e en — com veredito por bloco e proposta de redesenho.
3. **Contrato** — síntese no `memory.md` (seção "Campo 1"), brief de rascunho (`c1-brief-rascunho.md`, 243 linhas) e plano (`c1-plano.md`); notação travada em **Unicode** (o site não usa LaTeX; grep confirmou zero katex/mathjax).
4. **Redesenho estrutural** — `kyc_c1_estrutura.py` (aplicar os 17 pacotes, remover 7 ids antigos, conchas, ordem, scrub de menções, arestas externas + conserto do C13) e `kyc_c1_sync.py` (fields/trilhas). Ensaio obrigatório em `--dry`.
5. **Rascunhos em 2 ondas de subagents** — 44 arquivos + 41 arquivos (artigo 6 etapas, quiz 10q, meta com mídia verificada). Herança de mídia dos blocos dissolvidos distribuída por steer (setas da cadeia em `c1-runbook.md`).
6. **Pré-checagem cross-lote** — `kyc_c1_precheck.py` (17/17 arquivos, requires/depth vs plano, kinds, dedup de vídeo/imagem/qid) + dry-run individual dos 17: **17/17 verdes**.
7. **Aplicação** — estrutura real → `apply_curriculum` (290 blocos) → `split_curriculum` → Edits de fechamento (ESCADA_TOPICS e V3_TOPICS 290/289, FAQ, teste novo do C1) → gates → commit + push.
8. **Revisão** — leitura fina em 4 frentes paralelas (pt/en/quizzes/C0) disparada após o commit; achados entram no commit de conserto.

## Os 17 blocos do Campo 1 (ordem canônica)

fracoes-razoes-porcentagem → potencias-raizes-logaritmos → algebra-basica → funcoes-e-graficos → somas-e-series → logica-e-quantificadores → provas-e-contraexemplos → conjuntos-relacoes-funcoes → inducao-e-recursao → contagem-e-combinatoria → teoria-numeros → grafos-intro → prob-estatistica → algebra-linear → calculo-otimizacao → big-o → recorrencias-divide-conquer

- 7 ids dissolvidos: fracoes-porcentagem, potencias-raizes, logica-discreta, conjuntos-funcoes, notacao-matematica, combinatoria-inducao, recorrencias-series.
- Requires com no máximo 3 pais por bloco (cascata curta; big-O ≤ 6 de profundidade).

## Decisões de desenho

- **Provas viram bloco próprio** (não apêndice de lógica) e **indução separa de combinatória**: o quiasmo clássico dos cursos que empurram indução junto de contagem.
- Frações e potências **não fundem** (são dois degraus de fluência distintos); `notacao-matematica` morre (notação se ensina dentro de cada bloco).
- **Estatística descritiva entra** junto de probabilidade; trigonometria e teoria da informação ficam fora (sem dependentes no mapa).
- Zero código real no C1: prática em conta, formalismo e exemplo guiado; Python só no C2.
- Blocos mantidos **não trocam livros/leituras** (precedente do C0); só blocos novos/renomeados receberam curadoria nova.

## Fora do campo (no mesmo commit)

- Arestas externas remapeadas (c2, c3, c4, c7, c8, c10, c13) + endurecimento no c13 (`nlp-classico`).
- `ESCADA_TOPICS` (lint_didatica) e `V3_TOPICS` (lint_articles_v3): −7 +9 → 290/289.
- `faq.ts` + `curriculum.test.ts`: 290 blocos, 440 mil palavras, 2.900 questões, teste novo "C1 is the 17-block math ramp".
- `AGENTS.md` (fila + números), `memory.md` (seção do C1), SKILL do perfil (lições novas).

## Armadilhas pagas nesta rodada

- **Scrub de rename corrompia prefixos**: `potencias-raizes` ⊂ `potencias-raizes-logaritmos` → dobra `...-logaritmos-logaritmos` e lei P4 vermelha; só apareceu porque o ensaio `--dry` roda antes do real. Corrigido com fronteira de id (não-alfanumérico/não-hífen dos dois lados).
- **`V3_TOPICS` com linhas gigantes**: parse linha-a-linha falha (vários ids por linha); regex de fechamento captura o bloco de baixo (494 "ids" com duplicatas). Solução: editar por AST.
- **Contagem de palavras do FAQ**: a semântica do teste conta itens string como 0; somar tudo infla ~13%. Medido com a fórmula exata: 439.739 → "440 mil".
- **Preview serve IPv6**: `vite preview` sobe em `[::1]`; curl em 127.0.0.1 dá 000. Usar `localhost`.
- Herança de mídia entre lotes paralelos exige mapa doador→destino por steer + `--fora` (o check de capa honra).

## Revisão do zero — resultado (26/09)

- 4 frentes em paralelo (deleg_09d49fa1, 46min): C1-pt 33 achados, C1-en 56, quizzes 57, C0 34 = **180**.
- Lotes aplicados com o applier de edits (casamento exato 1×, sem regex): R1 82 + R2 129
  (artigos e mídia) + R3 (embeds EN, induction block, reais) + R4/R4b 189 (quizzes, applier
  estendido com `file=quiz`). Checks pós-aplicação: paridade pt/en, opções únicas, razão de
  comprimento ≤1.15, zero resíduos das frases antigas.
- Classe mais grave: **gabarito na opção errada** (crf-q8, pr-q8) + opções equivalentes
  (lq-q4: contrapositiva marcada como errada). Retargets de colisão intra-bloco: 9 questões.
- Extra: 83 descrições EN de vídeos ainda em português → traduzidas e aplicadas (par block+url).
- Gates verdes nos dois commits: P1–P8 · v3=289 falhas=0 · escada=290 · 137 testes · svelte-check 0/0 · build 290.

## Próximo

- **C2 (Python) sob a mesma premissa** — é o próximo campo da rampa: é onde o código de verdade começa.
