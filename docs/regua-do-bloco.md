# A régua do bloco (organização contra o "8 ou 80")

O dono descreveu o problema assim: *"tá muito 8 ou 80 em questão de aulas"*. Medido nos 287 blocos, ele está certo, e os números mostram onde:

| Medida | Mínimo | p10 | Mediana | p90 | Máximo | Veredito |
|---|---:|---:|---:|---:|---:|---|
| Palavras de corpo | 715 | 1.209 | 1.466 | 1.667 | 2.026 | razão de 2,8x entre o menor e o maior |
| Etapas (headings) | 3 | 3 | 6 | 7 | 8 | 79 blocos com menos de 5 |
| Questões de quiz | 10 | 10 | 10 | 10 | 10 | **uniforme, não mexer** |
| Recursos (vídeos + leituras + livros) | 4 | 4 | 5 | 5 | 6 | **uniforme, não mexer** |
| Imagens | 2 | 2 | 2 | 2 | 7 | **uniforme, não mexer** |

Distribuição dos casos fora da banda:

- **18 blocos magros** (abaixo de 1.100 palavras): 15 no c0 e 3 no c13. Os menores são `git-no-dia-a-dia` (715), `introducao-ao-git` (728), `proposicoes-e-conectivos` (736), `funcoes-e-graficos` (739).
- **9 blocos gordos** (acima de 1.800): `capstone-plataforma` (2.026), `boot-kernel` (1.977), `colaboracao` (1.946), `concorrencia` (1.933), `computabilidade` (1.840) e mais quatro; c5 concentra três.
- **79 blocos com menos de 5 etapas**: c0 (20), c4 (17), c5 (17), c4b (13), c8 (7) e alguns em c3, c7, c9, c14.

## A régua proposta

| Item | Alvo | Justificativa |
|---|---|---|
| Etapas | **5 a 7** | Abaixo de 5 a aula parece incompleta; acima de 7 vira maratona. 141 blocos já estão em 6. |
| Palavras de corpo | **1.200 a 1.800** | A banda cobre 90% do acervo atual; 1.400 palavras dão cerca de 10 minutos de leitura. |
| Questões | 10 | Já uniforme. |
| Recursos | 4 a 6 | Já uniforme. |
| Imagens, atores e termos | 2+, 3 a 4, 4 a 6 | Já uniforme depois da maratona 16. |

Somando leitura (10 min) com quiz (5 min), **um bloco na régua é uma sessão de 15 minutos**. É o que dá sentido à fila do dia do plano de gamificação: "hoje: 3 blocos ou 1 bloco e 8 revisões", com tempo estimado honesto.

## Três caminhos, por caso

1. **Magro e com poucas etapas** (os 18): fundir com o vizinho do mesmo assunto, ou ganhar conteúdo de verdade até passar de 1.200 palavras. As 6 fusões propostas na auditoria de duplicatas (`notes/dedup-16.json`) encaixam exatamente aqui.
2. **Gordo** (os 9): cortar gordura e apontar para o bloco dono do assunto (mesma técnica das 12 reescritas de duplicata), ou dividir em dois blocos quando o assunto realmente são dois.
3. **Tamanho ok, mas 3 ou 4 etapas** (a maioria dos 79): **reorganizar, sem inventar conteúdo**. Quebrar uma etapa longa em duas, promover um bloco de destaque a etapa própria, agrupar duas etapas curtas. É trabalho de edição, não de escrita.

## Como aplicar

1 campo por vez, com a ordem: **c0** (o pior caso, 15 magros e 20 com etapas curtas), depois **c4, c5 e c4b** (etapas curtas em 47 blocos), depois os **9 gordos** espalhados, e por último a reorganização leve dos restantes.

Regras de sempre: um commit por campo, gates completos antes de cada commit (`kyc_gates.sh`), nenhum quiz ou recurso alterado (já estão na régua), e o texto novo seguindo o tom do projeto (sem travessão em prosa, sem muleta de IA).
