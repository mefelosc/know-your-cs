# escada-c13b — nota de entrega

Spec: `bot/kyc-editor/notes/escada-c13b.json`, os 15 blocos de GPU, treino em escala e
NLP clássico do **Campo 15** (c13): `cnns-rnns`, `treino-escala`, `arquitetura-gpu`,
`cuda-fundamentos`, `memoria-gpu-otimizacao`, `profiling-nsight`,
`bibliotecas-aceleradas`, `tensor-cores-precisao`, `triton-kernels`,
`treino-distribuido`, `tpu-xla`, `serving-gpu`, `nlp-classico`, `embeddings-palavras`,
`tokenizacao-bpe`. Nenhum tópico se sobrepõe a `escada-c13a.json` nem a `escada-c13c.json`.

## Verificação

```bash
python3 bot/kyc-editor/tools/kyc_escada.py bot/kyc-editor/notes/escada-c13b.json --dry --refs
```

Exit 0, 15 tópicos, 6 degraus em pt e en (90 títulos compostos), paridade de tipos pt/en,
zero `AVISO`, zero `nota ... fecho não contíguo` (o fecho está contíguo nos 15). Além do
`--dry`, simulei `validar` + `montar` + o remap em memória, sem escrever em `data/`, e
rodei os dois linters sobre o resultado: `lint_articles_v3.check_topic` **0 erros** nos
30 blocos e `lint_didatica.auditar` **0 fora da régua**.

Duas correções que a simulação pegou antes de entregar, ambas de scaffolding de
`keyTerms` (o termo era ensinado por um heading antigo que vai para o `drop`):
`memoria-gpu-otimizacao` precisava de "bank conflicts" no corpo (foi para o `sub` do
degrau 3) e `tokenizacao-bpe` precisava de "multilingualism" no en (foi para o `sub` do
degrau 4, com "multilinguismo" no pt por paridade).

## Remap: não há o que reescrever

O `--refs` mostra os mapas (`1→2`, `3→2`, `4→3` etc., o esperado quando a escada
reordena), mas **nenhum texto é reescrito**: nenhum dos 15 blocos cita "Etapa N" ou
"Step N" no corpo. O texto vivo já fala de "o degrau anterior", "este bloco" e nomes de
tópico. Logo, reordenar não cria mentira interna, e o conteúdo novo não usa referência
numérica nenhuma (o aplicador não remapeia texto novo).

## Conteúdo novo (60 itens, 215 reaproveitados por índice)

| tópico | degraus com texto novo | o que faltava |
|---|---|---|
| cnns-rnns | 1, 5, 6 | história (cheque 1989, LSTM 1997); armadilha do padding contado como palavra; conta dos parâmetros da LSTM |
| treino-escala | 5, 6 | lote de 1 exemplo no BatchNorm; o que esperar do teste de faixa de taxa |
| arquitetura-gpu | 1, 4, 6 | história do GPGPU; mapa do campo pelo lado do ferro; contagem de leituras do kernel ruim |
| cuda-fundamentos | 1, 4, 6 | história do CUDA; mapa dos vizinhos; grade de 1.000.000 com blocos de 256 |
| memoria-gpu-otimizacao | 1, 5, 6 | história da virada para memória; cópia que decide o tempo; bytes de uma transposição 4096² |
| profiling-nsight | 1, 4, 5, 6 | história do PTXAS/Nsight; número que sobrevive à revisão; contador mal lido; ciclo da hipótese sobre a timeline 38/44/18 |
| bibliotecas-aceleradas | 1, 5, 6 | história BLAS/cuBLAS/cuDNN; medir dtype errado; intensidade aritmética de uma GEMM 4096³ |
| tensor-cores-precisao | 1, 4, 6 | história Volta/BF16; mapa da precisão no campo; passo da mantissa (2⁻¹⁰, 2⁻⁷, 2⁻²³) |
| triton-kernels | 1, 5, 6 | história do Triton; máscara errada e palpite de BLOCK_SIZE; piso de banda de um add |
| treino-distribuido | 1, 4, 6 | história do parameter server ao FSDP; mapa; all-reduce em anel refeito em cinco linhas |
| tpu-xla | 1, 5, 6 | história da TPU; recompilação silenciosa; ocupação de um arranjo 128×128 |
| serving-gpu | 1, 4, 6 | história do Orca/vLLM; mapa do serviço; roteiro de custo por mil tokens e p99 |
| nlp-classico | 1, 5, 6 | história (Shannon 1948); perplexidade comparada entre vocabulários; corpus de 3 frases com 19 zeros |
| embeddings-palavras | 1, 5, 6 | história (representações distribuídas 1986); corpus pequeno, janela padrão e espaço congelado; cosseno à mão |
| tokenizacao-bpe | 1, 5, 6 | história (Gage 1994 → tiktoken 2023); contar palavras em vez de tokens; três fusões do BPE à mão |

Cada degrau 6 traz conta conferível e **sem prometer saída de ferramenta**: parâmetros por
camada, passo da mantissa, bytes por transposição, tempo por passo do all-reduce, piso de
banda, custo por mil tokens, perplexidade de um corpus de brinquedo e as fusões do BPE.
Toda aritmética acima foi rodada em `python3` antes de entrar no texto (inclusive as
contas que já existiam no corpo, tipo 2 × 4096³ ≈ 1,37 × 10¹¹ e o all-reduce de 1,75 GB a
12 GB/s ≈ 146 ms).

## Links novos

22 URLs distintas (11 pt, 11 en), todas HTTP 200 conferidas com `urllib` e User-Agent
próprio: pt sempre em `pt.wikipedia.org`, en sempre em `en.wikipedia.org`. Sem travessão
(—) na prosa nova — verificado por varredura no JSON.

## Decisões que valem registro

1. **Degrau 1 novo em 14 dos 15 blocos.** Só `treino-escala` já tinha história no corpo
   (as vinte camadas que não treinavam). Nos outros, o degrau 1 é texto novo, e a
   `timeline` continua no fecho como fonte das datas.
2. **Degraus 4 sem material reaproveitável** em `arquitetura-gpu`, `cuda-fundamentos`,
   `tensor-cores-precisao` e `embeddings-palavras`: esses quatro ganharam só o mapa (que
   não existia no corpo), citando os vizinhos por nome de bloco e escrevendo o campo como
   **Campo 15** ou "este campo".
3. **`profiling-nsight` e `tensor-cores-precisao` tinham 7 headings antigos** para 6
   degraus: a fusão foi feita no fim da escada (`profiling`: medir de novo + como medir
   sem se enganar viram o degrau 6; `tensor-cores`: como medir o ganho real vai para as
   armadilhas junto do grad-check, e o degrau 6 vira a conta da mantissa).
4. **`treino-distribuido` tinha um heading sem conteúdo** ("Escale o lote junto com o
   learning rate"): o parágrafo que pertencia a ele (índice 17) foi para o degrau 5 e o
   heading entrou no `drop`.
5. **`nlp-classico` reaproveita o parágrafo solto antes do primeiro heading** (índice 1,
   sobre contar em vez de aprender) no degrau 1, junto da história nova.
