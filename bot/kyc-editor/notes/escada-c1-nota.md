# escada-c1 — nota de entrega

Spec: `bot/kyc-editor/notes/escada-c1.json`, os 9 blocos do campo c1 (Matemática):
`conjuntos-funcoes`, `teoria-numeros`, `prob-estatistica`, `algebra-linear`,
`calculo-otimizacao`, `combinatoria-inducao`, `recorrencias-series`, `grafos-intro`, `big-o`.

## Verificação (roda de verdade)

```bash
python3 bot/kyc-editor/tools/kyc_escada.py bot/kyc-editor/notes/escada-c1.json --dry --refs
```

Exit 0. 9 tópicos, 6 degraus cada, 54 títulos compostos pela régua (pt e en), paridade
pt/en de itens em todos. As 4 linhas `nota` que aparecem são esperadas e explicadas
abaixo. Além do `--dry`, simulei o resultado da aplicação com o próprio código do
aplicador (`montar` + `_remap` + substituição) e rodei por cima:

- `tools/lint_articles_v3.py` (`check_topic`): 0 falhas nos 9 × 2 idiomas
  (scaffolding dos `keyTerms`, ≥4 links wiki, timeline, paridade pt/en).
- `tools/lint_didatica.py` (`auditar`): 0 falhas, nenhuma referência "Etapa N"/"Step N"
  fora de 1..6 depois do remap.

| tópico | itens finais | reaproveitados | novos | headings no drop |
|---|---|---|---|---|
| conjuntos-funcoes | 31 | 17 | 2 | 7 |
| teoria-numeros | 29 | 15 | 2 | 6 |
| prob-estatistica | 31 | 17 | 2 | 6 |
| algebra-linear | 32 | 18 | 2 | 7 |
| calculo-otimizacao | 26 | 13 | 1 | 6 |
| combinatoria-inducao | 28 | 16 | 0 | 7 |
| recorrencias-series | 27 | 14 | 1 | 6 |
| grafos-intro | 29 | 15 | 2 | 6 |
| big-o | 31 | 14 | 5 | 6 |

## Conteúdo novo (17 blocos)

- **conjuntos-funcoes**: degrau 1 (Cantor 1874, Russell 1901, de onde veio a necessidade
  de axiomas) e degrau 3 (conjunto como tipo de dado e o mesmo desenho em SQL).
- **teoria-numeros**: degrau 1 (de Euclides 300 a.C. a Diffie-Hellman 1976 e RSA 1977) e
  degrau 3 (as três linhas de `pow` do Python).
- **prob-estatistica**: degrau 3 (simular antes de discutir, entropia do comparador) e
  degrau 4 (o mapa dos vizinhos: ML, teste A/B, avaliação).
- **algebra-linear**: degrau 1 (Nove Capítulos, Gauss e Ceres, PageRank) e degrau 3
  (NumPy/GPU, estimar o posto antes de rodar).
- **calculo-otimizacao**: degrau 3 (o teste de ruptura da taxa).
- **recorrencias-series**: degrau 1 (Lucas 1883, Torre de Hanói, teorema mestre nos 1960s).
- **grafos-intro**: degrau 1 (teorema das quatro cores, Dijkstra 1959) e degrau 3 (lista
  x matriz de adjacência, contando arestas antes de escolher).
- **big-o**: degraus 1 (Bachmann, Hartmanis e Stearns, Knuth), 2 (**ensina o termo
  "Constante esquecida"**, que só existia num heading antigo e iria para o drop), 3
  (estimar antes de cronometrar) e 5 (três pegadinhas novas: termo dominante, tempo
  x espaço, hardware não troca de classe).

**Onde faltou material e por quê**: `combinatoria-inducao` não precisou de nada novo,
os 16 itens existentes cobrem os 6 degraus (a história já estava no corpo do degrau 1,
com Pascal, Fermat e a Ars Conjectandi). Nos outros, o que faltava era o degrau 1
(história) nos blocos onde a origem só vivia na `timeline`, que é fecho e não se toca,
e um parágrafo curto de fechamento no degrau "Na prática" quando ele era só lista + código.

## Links

32 URLs novas, todas HTTP 200 (urllib, User-Agent próprio), pt em `pt.wikipedia.org`
e en em `en.wikipedia.org`. Sem travessão na prosa nova. Duas correções de título no
caminho: `Os nove capítulos da arte matemática` e `Teorema mestre (análise de algoritmos)`
não existiam com o nome que eu tinha escrito, achei pelo `action=query&list=search` da
API do Wikipedia e conferi 200 no título certo.

## Dois pontos do aplicador (não é o spec)

1. **`REF_RE` come uma letra** quando o texto tem "Etapa N a..." ou "Step N a.../to...".
   Em `recorrencias-series` o callout diz "Depois estenda o programa da Etapa 6 até
   `range(21)`" e o substituidor troca `Etapa 6 a` por `Etapa 6`, sobrando
   "da Etapa 6té `range(21)`". O mesmo padrão existe em 28 pontos do corpus (ex.:
   `automatos` en, "the Step 1 automaton"; `logica-computacional` en, "Steps 2 and 3"),
   ou seja, é defeito latente do tool, e o meu lote tem 1 vítima.
   Correção de uma linha, com o número da faixa dentro do grupo opcional:

   ```python
   REF_RE = re.compile(r"(Etapas?\s+|Steps?\s+)(\d+)(?:\s*(?:a|–|-|to)\s*(\d+))?")
   ```

   (os grupos passam de 4 para 3, então `repl` muda junto). **Recomendo aplicar antes
   de rodar o escada-c1**, senão uma palavra do callout de `recorrencias-series` sai
   comida no `data/articles.pt.json`.

2. **`interactive` não é fecho para o `kyc_escada`** (`FECHO_TIPOS` não o inclui), então
   `prob-estatistica` (índice 26) e `big-o` (índice 23) obrigam a colocar o playground
   dentro de um degrau. Foi o que fiz, no degrau "Na prática", e é a causa das 4 linhas
   `nota ... fecho não contíguo` do `--dry`. Se a intenção for deixar playground no
   fecho, é curadoria do tool (somar `interactive` a `FECHO_TIPOS`), não decisão do spec.

3. De menor: referências "Etapa N" dentro de itens de `list` não são remapeadas
   (`_remap` só olha `paragraph`/`lede`/`callout`). Há 63 no corpus, nenhuma nos meus 9.

## Aplicação

Depois do conserto do item 1 e de marcar os 9 tópicos em `ESCADA_TOPICS`:

```bash
python3 bot/kyc-editor/tools/kyc_escada.py bot/kyc-editor/notes/escada-c1.json
```

O `--force` não é necessário: nenhum dos 9 tópicos está hoje em `ESCADA_TOPICS`. Os 9
já estão em `V3_TOPICS` do `lint_articles_v3.py`, então esse lint cobra os 9 hoje e
continua verde depois da escada (foi o que a simulação acima mostrou). O commit precisa
somar os 9 nomes a `ESCADA_TOPICS` no `tools/lint_didatica.py`, como nas ondas do c0.
