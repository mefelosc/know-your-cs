# A didática do bloco: a mesma escada em todo lugar

Pedido do dono (16/09): *"quero padronizar, para o aluno saber que os passos são os mesmos para entender um bloco"*.

## O diagnóstico medido

Os 287 verbetes têm **1.542 etapas** e todas já usam o mesmo formato de título (`Etapa N — ...` em pt, `Step N — ...` em en). O que não é uniforme é o **papel** de cada etapa:

| Papéis canônicos presentes no bloco | Blocos |
|---|---:|
| Nenhum | 65 |
| 1 | 72 |
| 2 | 84 |
| 3 | 58 |
| 4 ou mais | 8 |

E o número de etapas varia de 3 a 8 (141 blocos têm 6, mas 38 têm 3 e 41 têm 4). Na prática, dois blocos vizinhos podem ler assim:

```
git-no-dia-a-dia (4 etapas)
  1. Branch é um ponteiro, não uma pasta
  2. O ciclo profissional em comandos
  3. Conflito: o git pedindo uma decisão
  4. Trabalho em equipe: o repositório remoto e a revisão

boot-kernel (6 etapas)
  1. A cadeia que acorda a máquina
  2. Bootloader: o mensageiro que entrega o Kernel
  3. Kernel e init: o gerente assume e abre a casa
  4. Observar a fronteira sem quebrar nada
  5. Cada elo para quê: o panorama e as armadilhas
  6. Exemplo guiado: autópsia de um boot quebrado
```

O segundo tem ritual (contexto, armadilhas, exemplo); o primeiro é uma lista de assuntos. O aluno não consegue criar hábito de leitura porque a escada muda de degrau a cada bloco.

## A espinha proposta

Seis degraus, sempre com o mesmo nome e na mesma ordem. O subtítulo depois dos dois-pontos é livre, é ele que carrega a especificidade do assunto:

| # | pt | en | Papel |
|---|---|---|---|
| 1 | `A história primeiro: {subtítulo}` | `History first: {subtítulo}` | Por que isto existe, que aperto resolveu |
| 2 | `Por dentro: {subtítulo}` | `How it works: {subtítulo}` | O mecanismo, o conceito, a engrenagem |
| 3 | `Na prática: {subtítulo}` | `In practice: {subtítulo}` | Uso real, comandos, ferramentas |
| 4 | `Onde isto se encaixa e para que serve: {subtítulo}` | `Where this fits and what it is for: {subtítulo}` | O mapa, os vizinhos, a utilidade |
| 5 | `Armadilhas clássicas: {subtítulo}` | `Classic traps: {subtítulo}` | Onde o iniciante escorrega |
| 6 | `Exemplo guiado: {subtítulo}` | `Guided example: {subtítulo}` | Fazer junto, passo a passo |

Regras da escada:

- **Os seis são padrão** (decisão do dono, 16/09): todo bloco tem os seis degraus, nesta ordem.
- Se o assunto realmente não render um degrau, ele é curto, mas existe. Fundir dois degraus deixa a escada torta para o aluno.
- Decisão de sequência: a migração começa pelo **c0**.
- Nenhum degrau novo sem mexer nesta régua: a previsibilidade é o ponto.
- O fecho do verbete continua o de sempre e já está uniforme nos 287: linha do tempo → Conceitos-chave → Atores → vídeo → callout de estudo.

## Como medir (e o que impede a escada de entortar)

`tools/lint_didatica.py` audita os 287 blocos contra a escada:

```
python3 tools/lint_didatica.py            # relatório + dívida (exit 0)
python3 tools/lint_didatica.py --todo     # lista o que falta, campo por campo
python3 tools/lint_didatica.py --strict   # falha se um bloco já migrado sair da escada
```

O `--strict` roda nos gates (`bot/kyc-editor/tools/kyc_gates.sh`), então nenhum bloco migrado volta atrás. Os 286 restantes ficam listados como dívida, como já acontece no `lint_articles_v3`: a régua cresce a cada lote e o verde nunca é comprado com exceção silenciosa.

Fotografia em 16/09, logo após o bloco de referência:

| Medida | Valor |
|---|---:|
| Tópicos na escada completa (pt+en) | **287 de 287** |
| Tópicos fora | 0 |
| Etapas por bloco (o "8 ou 80") | 3 a 8 |
| Formato dos títulos | 1.542 headings, todos `Etapa N —` |
| Referências internas fora de faixa (`Etapa 9` num bloco de 6) | 0 |

Situação em 16/09, ao fim da frente: **287 de 287** blocos na escada, nos dois idiomas, em 1.722 degraus.
listados por campo e por degrau faltante (`--todo`). O c0 saiu com 6 degraus em todos
os blocos, incluindo os nove que tinham 4 etapas e ~400 palavras.

Fechamento: as duas linhas do tempo que faltavam entraram (`introducao-ao-git` e `git-no-dia-a-dia`) e as menções de número de campo foram alinhadas ao que o aluno vê (217 renumeradas ou reescritas).

## O que a frente custou, em números

| Medida | Valor |
|---|---:|
| Blocos migrados | 287 (17 campos) |
| Degraus na régua | 1.722 |
| Itens de conteúdo reaproveitados por índice | 3.676 por idioma |
| Itens novos escritos | 1.208 por idioma |
| Proporção | ~75% reorganizar, ~25% escrever |
| Links novos de Wikipédia conferidos (HTTP 200) | ~450 |


## Por que estes nomes (e não invenção minha)

Todos os seis já existem no acervo, e são justamente os mais frequentes. A régua é **consolidação**, não invenção:

| Nome | Ocorrências hoje (pt) | Ocorrências hoje (en) |
|---|---:|---:|
| "onde isto se encaixa e para que serve" | 52 | 52 |
| "armadilhas clássicas" / "classic traps" | ~70 (somando variantes) | ~37 (+29 "pitfalls") |
| "exemplo guiado" / "guided example" | 77 | ~97 (somando "worked example") |
| "a história primeiro" / "history first" | 28 | 64 |
| "por dentro" | 57 | (equivalente a definir no en) |
| "na prática" / "in practice" | 33 | 33 |

Duas decisões de detalhe: **padronizar "classic traps"** (deixando "pitfalls" de lado, que hoje aparece em 29 blocos) e adotar **"Por dentro" / "How it works"** para o degrau 2, que é o único sem frase consagrada no acervo.

## Como fica para o aluno

O índice de etapas no topo do verbete passa a ler sempre a mesma história, e o aluno pode pular direto ao degrau que quer (quem já conhece o mecanismo vai em "Onde isto se encaixa"; quem quer treinar vai em "Exemplo guiado"). Na navegação, a promessa vira: **em qualquer bloco, os quatro primeiros passos são sempre os mesmos**, e os dois últimos são o aprofundamento.

## Migração em três ondas

| Onda | O que é | Como fica claro | Custo |
|---|---|---|---|
| 1 | **Renomear** onde o conteúdo já está no degrau certo, só com título temático | 65 blocos sem papel nenhum e parte dos 72 com um só | Baixo (edição de título, sem mover texto) |
| 2 | **Reordenar e abrir degrau** onde falta 1 ou 2 papéis | a maior parte dos 84 com dois e dos 58 com três | Médio (mover parágrafos, escrever o degrau que falta) |
| 3 | **Escrever a escada** onde o bloco é uma lista de assuntos | os 65 sem papel | Alto (conteúdo novo, mas reaproveitando o que já existe) |

Ordem de ataque sugerida: **c5** (27 blocos, o campo mais bem estruturado hoje, serve de piloto), depois **c0** (31 blocos, o mais desigual), depois os campos restantes.

## Fiscalização

Um teste novo (`src/lib/didatica.test.ts` ou extensão do lint v3) passa a cobrar:

- os degraus 1 a 4 existem, com o nome canônico, na ordem;
- os degraus 5 e 6, quando existem, também estão na ordem e com o nome canônico;
- nenhum bloco tem degrau fora da régua.

Sem essa trava, em duas madrugadas isto vira sopa de novo. A régua só vale se o repositório reclamar quando alguém sair dela.
