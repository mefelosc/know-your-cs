# Runbook de fechamento do C1 (checklist do executor)

Vale para a reformulação do Campo 1 (Matemática, 26/09). Atualizar conforme
frentes fecham. Nada aqui substitui o brief (`c1-brief-rascunho.md`).

## 1. Rascunhos (subagents em lotes)

- **W1 (deleg_ff0ca002):** algebra-basica, fracoes-razoes-porcentagem,
  potencias-raizes-logaritmos | funcoes-e-graficos, somas-e-series |
  conjuntos-relacoes-funcoes, inducao-e-recursao | prob-estatistica,
  algebra-linear, calculo-otimizacao.
- **W2 (deleg_788c11d9):** logica-e-quantificadores, provas-e-contraexemplos |
  contagem-e-combinatoria, teoria-numeros, grafos-intro | big-o,
  recorrencias-divide-conquer.

### Divisão de herança de mídia (steers aplicados 26/09)

| imagem | dono antigo | destino |
| --- | --- | --- |
| Arithmetick_Fleuron_T022409-3 | notacao-matematica | somas-e-series |
| Highlighted_LaTeX_example | notacao-matematica | somas-e-series (opc.) |
| Fibonacci_Spiral.svg | recorrencias-series | somas-e-series |
| Koch_curve_(IFS).jpg | recorrencias-series | recorrencias-divide-conquer |
| Barnsley_fern | recorrencias-series | recorrencias-divide-conquer |
| Pai_Gow.jpg (dominós) | combinatoria-inducao | inducao-e-recursao |
| TrianguloPascal.jpg | combinatoria-inducao | contagem-e-combinatoria |
| PascalTriangleAnimated2.gif | combinatoria-inducao | contagem-e-combinatoria |
| Pascal_Triangle_14x14 | combinatoria-inducao | contagem (opc.) |
| capa Poker_closeup.jpg | combinatoria-inducao | capa de contagem-e-combinatoria |
| capa girassol (sunflower) | recorrencias-series | capa de recorrencias-divide-conquer |

Provas-e-contraexemplos e inducao-e-recursao: capa nova (Commons) quando não
herdada. Kept blocks herdam a própria capa.

### Varredura de menções aos 7 IDs antigos (26/09, pré-estrutura)

- `articles/quiz-v2/videos` ×2 idiomas: ZERO menções fora das próprias chaves
  dos 7 blocos (nada a scrubs nesses arquivos).
- `curriculum.{pt,en}`: únicas menções embutidas em prosa são buildsOn de
  conjuntos-funcoes (morre com o bloco), teoria-numeros e grafos-intro (os dois
  refrescam via meta). requires arrays antigos são regenerados pelo pipeline.
- `requires.json`: 15 refs aos ids antigos; as que sobrevivem aos applies são
  exatamente as 4 externas do remap (recursao, algebra-booleana, automatos,
  computabilidade) + os 4 blocos C1 mantidos (refrescados).
- Pendente: scan final pós-pipeline (grep src/tools/docs) — ver seção 5.

Entrega por bloco: `bot/kyc-editor/notes/c1-<id>.{article.pt,article.en,quiz.pt,quiz.en,meta}.json`.

## 2. Dry-run por bloco (antes de qualquer apply real)

Feito na W1 em 26/09 (10/10 verdes) e nos 5 blocos da W2 já entregues (15/15
até agora; faltam logica/provas do lote C). W2 restante: rodar igual.

**PRÉ-CHECK OBRIGATÓRIO (cross-lote):** antes de rodar estrutura, extrair de
TODOS os 17 rascunhos os IDs de vídeo (embeds + listas) e detectar duplicados
entre blocos: lotes diferentes podem ter escolhido a MESMA candidata do banco
(ex.: tema 9 compartilhado entre inducao e rdc). Duplicado = trocar no lote
mais novo antes do apply.


```
python3 bot/kyc-editor/tools/kyc_bloco_apply.py <bid> --dry --prefix=c1 [--fora=<ids>]
```

FORA: renomeados usam o id antigo; novos usam doadores:
- somas-e-series -> notacao-matematica,recorrencias-series
- inducao-e-recursao -> combinatoria-inducao
- contagem-e-combinatoria -> combinatoria-inducao
- recorrencias-divide-conquer -> recorrencias-series
- fracoes-razoes-porcentagem -> fracoes-porcentagem
- potencias-raizes-logaritmos -> potencias-raizes
- logica-e-quantificadores -> logica-discreta
- conjuntos-relacoes-funcoes -> conjuntos-funcoes

## 3. Estrutura + curriculum

```
python3 bot/kyc-editor/tools/kyc_c1_estrutura.py --dry   # ensaio (metas devem existir)
python3 bot/kyc-editor/tools/kyc_c1_estrutura.py         # real
python3 tools/apply_curriculum.py
python3 tools/split_curriculum.py
```

## 4. ESCADA_TOPICS (tools/lint_didatica.py)

Substituir o conjunto pela união ordenada:
- remover: fracoes-porcentagem, potencias-raizes, logica-discreta,
  conjuntos-funcoes, notacao-matematica, combinatoria-inducao, recorrencias-series;
- adicionar: fracoes-razoes-porcentagem, potencias-raizes-logaritmos,
  logica-e-quantificadores, conjuntos-relacoes-funcoes, somas-e-series,
  provas-e-contraexemplos, inducao-e-recursao, contagem-e-combinatoria,
  recorrencias-divide-conquer.
- Total esperado: 290 (288 - 7 + 9); ids ordenados.

## 4. Edits de fechamento (executar após o pipeline)

1. **ESCADA_TOPICS** (`tools/lint_didatica.py`): remover os 7 ids antigos,
   adicionar os 9 novos (união ordenada; total 290).
2. **V3_TOPICS** (`tools/lint_articles_v3.py`): MESMO delta (+9/-7) — os 17
   blocos do C1 ficam todos no conjunto do lint v3.
3. **FAQ** (`src/lib/faq.ts`): recalcular com a fórmula do `faq.dados.test.ts`
   (blocos, questões, recursos, vídeos, websites, livros, mil palavras) nos
   dois idiomas.
4. **`curriculum.test.ts`**: adicionar "C1 is the 17-block math ramp" (espelho
   do teste do C0) com os 17 ids na ordem.
5. `docs/` (roadmap/taxonomias): históricos, NÃO mexer (nota no relatório).

## 5. Gates + commit

```
bash bot/kyc-editor/tools/kyc_gates.sh   # esperado: escada=290 fora=0; P1-P8 ok; tests 137+; 0 erros
```

Commit único: `feat(campo-1): reformula Matemática em 17 blocos`
(+ push). Fechamento: `relatorio-c1.md`, `maratona-kyc-17.md`, atualizar
AGENTS.md (contagens 288 -> 290 e seção do C1) e a SKILL.

## Pendências conhecidas (não esquecer)

- `kyc_bloco_apply.py` (--prefix) está modificado e sem commit: entra no
  commit do C1.
- `memory.md`, `c1-*` (notas), scripts `kyc_c1_*.py`: entram no commit do C1.
- docs antigos (`docs/campo-0-reformulacao.md`) são históricos: não mexer.
