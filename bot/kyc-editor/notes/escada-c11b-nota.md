# escada-c11b — nota de entrega

Spec: `bot/kyc-editor/notes/escada-c11b.json`. 19 blocos, 6 degraus cada, pt/en:

- **c11 (Campo 13, Distribuídos / Distributed), segunda parte):** `armazenamento-distribuido`,
  `transacoes-saga`, `kubernetes-basico`, `service-mesh-observabilidade`, `terraform-iac`,
  `cloud-aws`, `nuvem-multi-regiao`, `nuvem-devops`, `capstone-plataforma`.
- **c15 (Campo 16, Fluência / Fluency), os 10 blocos:** `projeto-final`, `entrevistas-tecnicas`,
  `entrevista-comportamental`, `system-design-entrevista`, `portfolio-github`, `contribuicao-oss`,
  `carreira-junior`, `comunicacao-tecnica`, `etica-tecnologia`, `futuro-tendencias`.

## Verificação

```bash
python3 bot/kyc-editor/tools/kyc_escada.py bot/kyc-editor/notes/escada-c11b.json --dry --refs
```

Passa (exit 0) nos 19 tópicos: 114 headings na régua (19 × 6 pt), paridade de tipos pt/en.
Além do `--dry`, rodei `validar()` + `montar()` do próprio aplicador e o `check_topic` de
`tools/lint_articles_v3.py` sobre os 38 blocos montados: **0 erros**, todos os `keyTerms`
seguem ensinados no corpo antes do glossário.

Três tópicos imprimem a nota "fecho não contíguo" e nada é perdido (`timeline`/`keyTerms`/
`figures`/`code` que moravam no meio do texto descem para o fecho):
`transacoes-saga` (19, 21-24), `kubernetes-basico` (19, 21-24) e `nuvem-devops`
(7, 16, 17, 25, 26).

## Conteúdo novo (48 itens por idioma, 96 no total)

Reaproveitamento por índice: 275 elementos existentes usados nos degraus e 115 headings
antigos em `drop`. Onde cada bloco precisou de texto novo:

| tópico | degraus com texto novo | itens novos (pt) |
|---|---|---|
| `armazenamento-distribuido` | 3, 4 | 3 |
| `transacoes-saga` | 1 | 1 |
| `kubernetes-basico` | 1, 3, 4 | 3 |
| `service-mesh-observabilidade` | 1, 4, 5, 6 | 6 |
| `terraform-iac` | 4 | 1 |
| `cloud-aws` | 4, 5 | 3 |
| `nuvem-multi-regiao` | 1, 6 | 3 |
| `nuvem-devops` | 1, 4 | 2 |
| `capstone-plataforma` | 1, 4, 6 | 4 |
| `projeto-final` | nenhum | 0 |
| `entrevistas-tecnicas` | 5, 6 | 2 |
| `entrevista-comportamental` | 5, 6 | 3 |
| `system-design-entrevista` | 1, 4, 6 | 4 |
| `portfolio-github` | 4 | 1 |
| `contribuicao-oss` | 1, 6 | 3 |
| `carreira-junior` | 4 | 1 |
| `comunicacao-tecnica` | 4 | 1 |
| `etica-tecnologia` | 1, 4, 6 | 4 |
| `futuro-tendencias` | 5, 6 | 3 |

Padrões do lote:

- **Degrau 1 novo** onde o corpo não contava história (só a `timeline` tinha datas):
  `transacoes-saga` (artigo de 1987 e o retorno com microsserviços), `kubernetes-basico`
  (Borg e 2014), `service-mesh-observabilidade` (Dapper, Hystrix, Linkerd, Istio),
  `nuvem-multi-regiao` (as quedas de região), `nuvem-devops` (a fila de deploy),
  `capstone-plataforma` (GitOps e as medidas de fluxo), `system-design-entrevista`,
  `contribuicao-oss` (software livre → primeiro PR), `etica-tecnologia` (1950 → 2018).
- **Degrau 5 novo** onde o bloco só tinha armadilhas diluídas nos outros degraus:
  `service-mesh-observabilidade`, `cloud-aws`, `entrevistas-tecnicas`,
  `entrevista-comportamental`, `futuro-tendencias`.
- **Degrau 6 novo** (exemplo guiado) em `service-mesh-observabilidade` (SLI → orçamento em
  5 passos), `nuvem-multi-regiao` (ensaio de failover com gabarito) e `capstone-plataforma`
  (publicar pela plataforma e medir os 4 números).
- **Blocos de carreira e entrevista com gabarito explícito no degrau 6:** `entrevistas-tecnicas`
  (régua de correção por rodada), `entrevista-comportamental` (correção eixo por eixo),
  `system-design-entrevista` (marcos esperados do simulado), `contribuicao-oss` (gabarito do
  PR pronto). `projeto-final`, `portfolio-github` e `carreira-junior` já traziam resposta-modelo
  no próprio texto (script com carimbo, STAR preenchido, checklist do CV) e ficaram como estão.

Referências a campo usam o número exibido (`Campo 13` no c11, `Campo 16` no c15) ou "este campo".

## Links novos

25 URLs, todas HTTP 200 conferidas (urllib, User-Agent próprio), pt em `pt.wikipedia.org` e
en em `en.wikipedia.org`: Apache Hadoop/Cassandra, Kubernetes, Docker, Netflix, Git, Norbert
Wiener, Joseph Weizenbaum, software livre, código aberto, viés algorítmico, vigilância em massa
e LGPD (pt); Apache Hadoop/Cassandra, Kubernetes, Docker (software), Git, Netflix, free software,
open source, Norbert Wiener, Joseph Weizenbaum, algorithmic bias e mass surveillance (en).
Nenhum travessão (—) na prosa nova.

## Remap de referências: o que foi ajustado para não apontar o degrau vizinho

O aplicador reescreve "Etapa N"/"Step N" pela regra de maioria (para onde foi a maior parte do
conteúdo daquela etapa antiga). Três casos caíam no vizinho e foram corrigidos mudando a
atribuição do spec, não o texto:

1. `portfolio-github` e `projeto-final`: o callout manda "rodar o checklist da Etapa 6", e o
   script do checklist é o degrau 6 novo. Como a etapa antiga 6 se partia 2-2 entre armadilhas
   (5) e checklist (6), a maioria caía em 5 e o texto passaria a apontar as armadilhas.
   Correção: em `portfolio-github` a lista de conferência da vitrine (índice 19) foi para o
   degrau 6; em `projeto-final` a lista de regras semanais (índice 18) foi para o degrau 3.
   Com isso a votação fica 3-1 pelo degrau 6 e a frase continua certa.
2. `cloud-aws` (en): o exemplo guiado usa numeração própria ("Step 1" a "Step 4" dentro do
   parágrafo). A etapa antiga 3 caía no degrau 2 e o remap renumerava "Step 3"→"Step 2" e
   "Step 4"→"Step 3", criando um "Step 2" repetido no mesmo parágrafo (o pt nunca sofreu, porque
   escreve "Passo"). Correção: as duas imagens de datacenter (índices 8 e 10) foram para o
   degrau 3, a votação fecha em 3 e o remap vira identidade para as etapas 1 a 4.
3. `carreira-junior`: "classifique sua semana no panorama da Etapa 4" apontava para a lista do
   panorama (índice 14) no degrau 4, mas a maioria da etapa antiga 4 caía em 3. Correção: o
   parágrafo que apresenta o panorama (índice 13) foi para o degrau 4, junto da lista.

Reescritas que sobram, todas conferidas contra o novo destino do conteúdo:

| tópico | reescrita | destino | certo? |
|---|---|---|---|
| `transacoes-saga` | Etapa 5→4, 6→5, 7→6 (callout) | cardápio (4), armadilhas (5), exemplo (6) | sim |
| `nuvem-devops` | Etapa 2→3 (callout) | parágrafo do rollback está no degrau 3 | sim |
| `projeto-final` | Etapa 5→4 (exemplo guiado) | critério de pronto está no degrau 4 | sim |
| `system-design-entrevista` | Etapa 1→2 | requisito/estimativa estão no degrau 2 | sim |
| `portfolio-github` | Etapa 4→3 (script + callout) | roteiro do estranho está no degrau 3 | sim |
| `contribuicao-oss` | Etapa 2→3 (callout) | comentário da issue está no degrau 3 | sim |
| `etica-tecnologia` | Etapa 4→6 (callout) | os três casos são o degrau 6 | sim |
| `futuro-tendencias` | Etapa 6→3 (callout) | o placar de 5 critérios está no degrau 3 | sim |

Avisos para quem aplicar ou editar depois:

- `capstone-plataforma` tem remap não monotônico (1→2, 2→2, 3→4, 4→5, 5→3). Não há nenhuma
  referência numérica no texto do bloco hoje, então nada é reescrito; mas se alguém escrever
  "Etapa 5" ali no futuro, o remap manda para o degrau 3.
- `armazenamento-distribuido` manda as etapas antigas 3 e 4 para o degrau 2 (o mestre e o anel
  e o objeto ficaram juntos em "Por dentro"). O callout só cita as Etapas 5 e 6, que continuam
  certas.
- `service-mesh-observabilidade` (6→4), `terraform-iac` (6→4, 7→5) e `nuvem-multi-regiao`
  (1→2 … 4→4) deslocam etapas inteiras, sem nenhuma referência numérica no texto.
- `cloud-aws` (en) continua com a numeração interna "Step 1-4" do exemplo guiado, que não é a
  numeração do bloco. Quem for editar aquele parágrafo, cuidado para não perder a distinção
  (o pt usa "Passo", que o remap não toca).

## Aplicação

Depois de marcar os 19 tópicos em `ESCADA_TOPICS` (`tools/lint_didatica.py`):

```bash
python3 bot/kyc-editor/tools/kyc_escada.py bot/kyc-editor/notes/escada-c11b.json
python3 tools/apply_curriculum.py
```

Só `bot/kyc-editor/notes/` foi tocado nesta rodada: `data/` fica com quem aplica.
