# C1 — plano e log da reformulação (em andamento)

> Iniciado 26/09/2026 (madrugada), por decisão do dono: "faça o mesmo [do C0] para
> o c1, pesquise, desenvolva, pense, e crie, tem o tempo que quiser."

## Premissa

- Mesmo tratamento do C0: reformulação total do Campo 1 (Matemática), bottom-up
  sem atalho, cada bloco um pré-requisito bem explicado do resto do atlas.
- Campo "a matemática que o código cobra", pode correr em paralelo desde o início.
- Zero código real (Python começa no C2); notação matemática e pseudocódigo valem.
- Escada de 6 degraus igual ao resto do atlas, quiz 10q, mídia verificada,
  sem travessão em prosa nova, paridade pt/en rígida.

## Processo (fases)

1. **Recon** (feito 26/09): estado do C1, dependentes externos, trilhas, ferramentas.
2. **Pesquisa** (5 frentes, `deleg_6f56df7d`, rodando):
   `c1-pesquisa-ordem.md` (sa-0), `c1-pesquisa-livros.md` (sa-1),
   `c1-pesquisa-trilhas.md` (sa-2), `c1-pesquisa-midia-pt.md` (sa-3),
   `c1-pesquisa-midia-en.md` (sa-4).
3. **Síntese** (feita 26/09): `memory.md` § Campo 1, este plano e
   `c1-brief-rascunho.md` completos; lista final de 17 blocos e arestas
   fechadas (pesquisa de ordem §8); scripts `kyc_c1_estrutura.py` e
   `kyc_c1_sync.py` prontos.
4. **Rascunhos** (em andamento 26/09): fan-out em lotes de 2 a 3 blocos
   (o brief é o contrato), autochecagem obrigatória por lote.
5. **Aplicação**: rascunhos via `kyc_bloco_apply.py <id> --prefix=c1`;
   depois `kyc_c1_estrutura.py` (aplica os 17, remove 7 IDs, conchas,
   ordem, scrub) + `apply_curriculum.py` + `split_curriculum.py` + gates.
6. **Revisão do zero** + `relatorio-*` + `maratona-kyc-17.md`.

## Ordem nova (17 blocos) — fechada 26/09

fracoes-razoes-porcentagem, potencias-raizes-logaritmos, algebra-basica,
funcoes-e-graficos, somas-e-series, logica-e-quantificadores,
provas-e-contraexemplos, conjuntos-relacoes-funcoes, inducao-e-recursao,
contagem-e-combinatoria, teoria-numeros, grafos-intro, prob-estatistica,
algebra-linear, calculo-otimizacao, big-o, recorrencias-divide-conquer.
Removidos: notacao-matematica, combinatoria-inducao, recorrencias-series.

## Estado atual (15 blocos, antes do redesenho)

fracoes-porcentagem, potencias-raizes, algebra-basica, funcoes-e-graficos,
notacao-matematica, logica-discreta, conjuntos-funcoes, teoria-numeros,
prob-estatistica, algebra-linear, calculo-otimizacao, combinatoria-inducao,
recorrencias-series, grafos-intro, big-o.

Inventário de mídia: `bot/kyc-editor/notes/c1-inventory.json`
(15 capas, 30+30 vídeos, ~19,5 mil palavras pt).

Dependentes externos: big-o (c2/c3/c7/c10), logica-discreta (c4/c8/c10),
combinatoria-inducao e grafos-intro (c3), prob-estatistica, algebra-linear e
calculo-otimizacao (c13), teoria-numeros (c12).

## Decisões

- 26/09: `kyc_bloco_apply.py` generalizado com `--prefix=c0|c1` (default c0).
- 26/09: rascunhos do C1 usam prefixo `c1-` em `bot/kyc-editor/notes/`.
