# Revisão do conteúdo escrito — diagnóstico e ondas (2026-12)

> Documento vivo. Escopo: **todo o conteúdo escrito do atlas** (388 blocos,
> PT/EN, 3.880 questões). Objetivo: conteúdo completo, explicativo e educativo,
> e uma camada explícita de **era da IA** em cada bloco — sem hype, sem
> substituir a escada didática de seis etapas.
>
> Estado: **CONCLUÍDO (393/393 blocos = 100% + sugestões P0–P3 aplicadas)** em
> 2026-12-26 via swarm (`opencode-go/muse-ember-1.1`) + varredura global +
> rodadas P0–P3. Ver relatório consolidado e commits finais em
> [relatorio-revisao-atlas-2026-12-26.md](relatorio-revisao-atlas-2026-12-26.md).

## 1. Inventário

| Item | Número |
| --- | --- |
| Campos | 32 |
| Blocos | 388 |
| Itens de conteúdo por idioma | 13.923 |
| Questões de quiz | 3.880 (10 por bloco) |
| Etapas didáticas por bloco | 6 (100% dos blocos) |
| Linhas do tempo / glossários / atores / vídeos | 388 de cada |
| Paridade estrutural PT/EN | 0 divergências de itens ou qids |
| Parágrafos longos idênticos PT/EN | 0 |
| Imagens sem crédito | 0 |
| Explicações de quiz vazias | 0 |
| Opções vazias ou duplicadas | 0 |
| Distribuição de gabarito (multiple) | 26,3% / 25,7% / 25,2% / 22,7% |

A base está estruturalmente sólida. O problema não é falta de seção: é
**cobertura da era da IA** e alguns defeitos pontuais de geração.

## 2. O que foi corrigido nesta rodada

- **20 questões sem enunciado em `cuda-fundamentos` e
  `memoria-gpu-otimizacao`** (10 por bloco × 2 idiomas = 40 textos): todas as
  `question` estavam nulas. Os enunciados foram reescritos a partir das opções,
  itens, pares e explicações; o teste agora barra questão vazia.
- **`somadores-subtratores` / `soma-q5`**: as opções em PT eram de outro tópico
  (processos/isolamento/kernel) enquanto o enunciado era de meio-somador. Foram
  trocadas pelas quatro saídas corretas (soma/carry) e a explicação foi
  expandida.
- **`garbage-collection`**: glossário tinha 4 termos; entrou **coletor
  geracional**, fechando o contrato de 5.
- **Duas explicações curtas** (`somadores-subtratores` e
  `multiplexadores-decodificadores`) foram expandidas para explicar o porquê,
  não só o resultado.
- **Guarda de integridade**: o teste de quiz agora cobra enunciado, opções,
  itens/pares e explicação preenchidos — a falha acima não passa mais.
- **Camada `aiEra`**: novo metadado v3 bilíngue + componente `AiEraPanel`
  (painel “IA hoje”, datado por `asOf`), renderizado no fim do verbete e no
  último passo do modo foco. Piloto: **Campo 1 + Aprender a aprender**.

## 3. Diagnóstico da era da IA

| Métrica | Estado |
| --- | --- |
| Blocos com alguma menção a IA no verbete | 109 / 388 |
| Blocos sem nenhuma menção a IA | **279 / 388 (72%)** |
| Blocos com painel `aiEra` | **17 / 388 (4,4%)** |
| Linhas do tempo que terminam antes de 2024 | **358 / 388** |
| Linhas do tempo que terminam antes de 2020 | 299 / 388 |
| Linhas do tempo com marco em 2026 | 16 / 388 |

Campos com mais blocos sem IA: `c14` Web (12/12), `c6` Redes (13/14), `c3`
Algoritmos (18/20), `c5` SO (16/18), `c7` Bancos (14/16), `c8` Linguagens
(14/17), `c11` Distribuídos (12/14), `c16` Cloud (12/14), `c1` Matemática
(15/17), `c9` Engenharia (14/17).

Isso não significa que todo bloco histórico deva falar de IA no corpo: a
escada de seis etapas continua histórica. A camada `aiEra` é a leitura
contemporânea, no fim do verbete, com três partes:

1. **o que a IA muda** neste conceito (uso concreto em 2026);
2. **o que ela ainda não resolve** (limite, risco, verificação);
3. **o que a pessoa deve saber fazer** sem ela.

Exemplo do piloto (`o-que-e-computacao`): pesos são dado, prompt é
representação, inferência é regra e texto é resultado; a IA acelera a conta,
mas não dispensa saber qual conta foi pedida.

## 4. Outros achados (não bloqueiam, mas pedem passe)

- **22 grupos de enunciados repetidos** (102 questões), quase todos de
  `ordering`/`match` com fórmulas genéricas (“Ligue cada termo ao seu papel”).
  Não estão errados, mas a variedade é baixa; reescrever por bloco melhora a
  recuperação.
- **Linhas do tempo**: 304 blocos com 4 itens, 69 com 5, 14 com 6 e 1 com 7.
  O `AGENTS.md` fala em 4; o conteúdo rico em 5–7 não é defeito. Decisão
  pendente: documentar “4–7” ou normalizar. Recomendo documentar 4–7 e manter
  o conteúdo, em vez de cortar contexto.
- **Glossários**: 253 blocos com 5 termos, 115 com 6, 8 com 7, 12 com 8. O
  contrato mínimo é 5; os extras são bem-vindos.
- **Blocos mais curtos** (para leitura qualitativa, não corte automático):
  `comunidade-oss` (1.255 palavras), `numeros-codigos` (1.320),
  `por-que-computar` (1.358), `terminal-e-shell` (1.385),
  `numeros-e-operacoes` (1.431), `git-essencial` (1.446),
  `pensamento-computacional` (1.458), `ingles-tecnico` (1.505),
  `proposicoes-e-conectivos` (1.510), `system-design` (1.523).
- **Duas explicações** ainda eram telegráficas; corrigidas nesta rodada.
- **Profundidade pedagógica**: a estrutura está completa, mas “explicativo” é
  qualitativo. A revisão por amostragem deve cobrar: termo definido antes do
  uso, cadeia causal, exemplo concreto, contraexemplo e transferência.

## 5. Régua de revisão (o que “completo” significa aqui)

1. **Completo**: seis etapas, lede com conflito, overview, glossário, linha do
   tempo, atores, vídeo, quiz e recursos; nenhuma promessa sem bloco que pague.
2. **Explicativo**: define antes de usar; mostra o porquê; liga causa e efeito;
   todo código tem entrada, saída e o que observar.
3. **Educativo**: objetivo explícito, recuperação ativa, erro previsível,
   transferência para outro contexto e critério de verificação.
4. **Era da IA**: `aiEra` específico do bloco, com uso, limite e verificação;
   `asOf` atualizado; nenhuma alegação de futuro tratada como fato.
5. **Bilíngue**: mesma estrutura e contagem; EN idiomático, não tradução
   literal; termos técnicos consistentes.
6. **Precisão**: data, URL, número e citação verificáveis; footage/links com
   licença; zero retratos.

## 6. Ondas de execução

A ordem segue as Partes e começa pela rampa (maior impacto de onboarding).

| Onda | Escopo | Blocos | Estado |
| --- | --- | ---: | --- |
| 0 | auditoria inicial + piloto (`aprender-a-aprender`, `contar-e-calcular`) | 17 | **feito** |
| 1 | Swarm `s01`–`s04` (Partes 0–1 + `assembly-montador`) | 99 | **feito** (`42ae074e`) |
| 2 | Swarm `s05`–`s08` (Parte 2 + Parte 3: `c3`, `c10`, `c8`) | 103 | **feito** (`bc1c420a`) |
| 3 | Swarm `s09`–`s12` (Parte 4 + `embarcados-iot`, `c9`, `c14`, `c11`) | 112 | **feito** (`4ba5533a`) |
| 4 | Swarm `s13`–`s16` (`c16`, `mobile`, `c13`, `c18`, `c17`, `quântica`, `c15`) | 74 | **feito** (`978db0ec`) |
| Pós | Varredura global (`Campo N`, créditos EN, callouts, `requires`, travas) | 388 | **feito** (`503c14f4`) |

Cada onda:

1. escreve `aiEra` para todos os blocos da Parte (PT/EN, específico);
2. revisa as linhas do tempo que precisam de um marco 2022–2026 **quando o
   marco existe de verdade** (não inventar);
3. corrige glossário/quiz/enunciados inconsistentes encontrados no caminho;
4. roda `tools/apply_fields_order.py`, `npm test`, `npm run check`,
   `npm run build`;
5. commita por campo ou por Parte, sempre verde.

## 7. Estado do piloto

- `aiEra` em **17 blocos**: `contar-e-calcular` (10) e
  `aprender-a-aprender` (7).
- Componente `AiEraPanel`: painel no fim do verbete, com título “IA hoje”,
  `asOf` (“atualizado em dez/2026”) e legenda de leitura de 2026.
- Teste de conteúdo: `aiEra` bilíngue, 160–900 caracteres por lado, e os dois
  campos do piloto completos.
- Nenhuma cor nova: o painel usa pedra/âmbar da identidade existente.

## 8. Próximo passo

Fechar a **Parte 0** (37 blocos restantes): `logica-e-informacao` (11), `c1`
(17) e `mapa-do-predio` (9). Depois seguir a tabela acima. A Parte 6 (IA, GPU,
gráficos, mobile, quântica, fechamento) pede uma revisão mais profunda, porque
é onde a IA é o assunto, não só a camada de leitura.
