# Maratona 17 — log de retomada (Campos 0 e 1 reformulados)

Janela: madrugada de 25 → 26/09. Preâmbulo: `b1aad1d` (contrato em memory.md, 24/09 23:48).
Commits da rodada, ambos **verdes e no remoto** (github.com/mefelosc/know-your-cs):

- `62f6c14` — **feat(campo-0): reformula rampa pré-código em 17 blocos** (25/09 01:29).
- `b00e4b2` — **feat(campo-1): reformula escada de matemática em 17 blocos** (26/09 05:38).

Estado do repo em `b00e4b2`: árvore limpa, master sincronizado com origin, preview de teste
em `localhost:4174` (processo `proc_2afe46963bbd`).

## Retomar daqui

1. **Revisão em andamento**: wave `deleg_09d49fa1` (4 frentes: C1-PT, C1-EN, C1-quizzes, C0-pt/en).
   Saídas esperadas em `bot/kyc-editor/notes/`: `c1-revisao-pt.json`, `c1-revisao-en.json`,
   `c1-revisao-quiz.json`, `c0-revisao-final.json`. Aplicar achados altos/médios com o
   aplicador de edits (casamento exato 1×), rodar `kyc_gates.sh` e commitar
   `fix(campo-1): consertos da revisão de leitura` (ou por lote).
2. **Commit de docs pendente**: `relatorio-maratona-17.md` + este log + ajuste no `memory.md`.
3. **Próximo campo: C2 (Python)** sob a mesma premissa do C0/C1 (recon → pesquisa → brief →
   rascunhos → precheck → dry → estrutura → gates). C2 é onde o código real começa.

## Campo 1 — estado aplicado (para não redescobrir)

- 17 blocos na ordem: fracoes-razoes-porcentagem, potencias-raizes-logaritmos, algebra-basica,
  funcoes-e-graficos, somas-e-series, logica-e-quantificadores, provas-e-contraexemplos,
  conjuntos-relacoes-funcoes, inducao-e-recursao, contagem-e-combinatoria, teoria-numeros,
  grafos-intro, prob-estatistica, algebra-linear, calculo-otimizacao, big-o,
  recorrencias-divide-conquer.
- 7 removidos: fracoes-porcentagem, potencias-raizes, logica-discreta, conjuntos-funcoes,
  notacao-matematica, combinatoria-inducao, recorrencias-series (0 menções residuais;
  conferir com lookahead: `potencias-raizes(?!-logaritmos)`).
- qids novos por bloco: frp, prl, alg, ses, lq, pce, cbn, inr, rdc (+ mantidos: fg, tn, gi,
  pe, al, co, bo). Quiz padrão 8 multiple + 1 ordering + 1 match; tell máx 1.11; gabarito
  espelhado pt/en.
- Mídia herdada dos dissolvidos: capa do potencias vem do antigo potencias; séries herdam
  Fibonacci; recorrências herdam Koch + Barnsley e a capa do antigo recorrencias-series;
  indução herda os dominós (Pai_Gow); contagem herda Pascal ×2 + capa Poker_closeup;
  o resto mantém capa própria.
- Artefatos de preparo: `c1-pesquisa-ordem.md` (903 linhas — ordem canônica), demais
  `c1-pesquisa-*.md`, `c1-plano.md`, `c1-brief-rascunho.md`, `c1-runbook.md`,
  `c1-inventory.json`, 85 rascunhos `c1-<bloco>.{article,quiz}.{pt,en}.json` + `.meta.json`.
- Toolchain: `kyc_bloco_apply.py --prefix=c1`, `kyc_c1_precheck.py`, `kyc_c1_estrutura.py`
  (--dry primeiro), `kyc_c1_sync.py`; depois `apply_curriculum.py` + `split_curriculum.py`.

## Números do atlas (após `b00e4b2`)

- PT: 290 blocos, 17 campos, 440 mil palavras (439.739 na conta do teste), 2.900 questões,
  1.399 recursos (584 vídeos, 520 sites, 295 livros).
- EN: 1.398 recursos (581 vídeos, 522 sites, 295 livros).
- Gates do commit: P1–P8 ok; v3=289 dívida=4 falhas=0; escada=290 fora=0; 137 testes;
  svelte-check 0/0; build com 290 páginas.

## Lições novas (gravadas na SKILL do perfil)

- Rename em massa: substituição com fronteira kebab; ensaio `--dry` obrigatório.
- Resíduo de id antigo: conferir com lookahead (substring simples tem falso-positivo).
- Sets de lint com linhas gigantes: editar via AST.
- FAQ palavras: replicar a semântica exata do teste (item string = 0).
- Herança de mídia de dissolvidos: mapa por steer + `--fora`.

## Fila de pendências antigas (herdadas)

- C0: leitura fina — **coberta agora** pela wave `deleg_09d49fa1` (frente 4).
- C0: conferência de render — feita para os 4 blocos novos do C0 na rodada anterior;
  render do C1 coberto pelo smoke do preview (todas as páginas novas 200, antigas 404).
- Filas de curadoria antigas seguem em `AGENTS.md` (Ideias + Fila de entregas).
