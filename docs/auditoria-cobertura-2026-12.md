# Auditoria de cobertura e profundidade — primeiro passe (2026-12-20)

> Encomenda: confirmar que nenhum tema importante de ciência da computação
> ficou de fora e que os blocos têm profundidade suficiente **antes** de
> congelar a v1.0.
>
> **Atualização (2026-12-26):** todas as 4 lacunas prioritárias CS2023
> mapeadas na Seção 3 foram fechadas no commit `8f11161f` (**388 → 393 blocos**):
> `design-de-interacao` e `usabilidade-testes` em `c17` (HCI),
> `aprendizado-por-reforco` em `c13` (RL), `programacao-paralela-cpu` em `c18`
> (PDC) e `requisitos-e-especificacao` em `c9` (SE). Ver fechamento completo em
> [relatorio-revisao-atlas-2026-12-26.md](relatorio-revisao-atlas-2026-12-26.md).

## 1. Régua

- **OSSU** (`cs.ossu.dev`): Intro CS → Core → Advanced → Final Project.
- **roadmap.sh — Computer Science**: tópicos mínimos de mercado.
- **ACM/IEEE CS2023**: 17 knowledge areas — AL, AR, AI, DM, FPL, GIT, HCI,
  MSF, NC, OS, PDC, SEC, SEP, SDF, SE, SPD, SF.
- **Mapa atual**: 32 campos, 388 blocos; documento anterior de estrutura
  (`docs/revisao-estrutura-14.md`, 2026-09-14) usado como ponto de partida.

Critério: cobertura não é “um bloco por área”; é ter uma trilha coerente,
com conceito, prática, armadilhas e avaliação. Profundidade se mede por régua
qualitativa, não só por contagem de palavras.

## 2. Matriz de cobertura (estado atual)

| KA CS2023 | Onde está | Blocos | Veredito |
| --- | --- | ---: | --- |
| AL — Algoritmos e complexidade | `c3` + `c10` | 32 | coberto |
| AR — Arquitetura e organização | `eletricidade-ao-chip` (9), `logica-digital` (15), `programa-armazenado` (13), `c18` (10) | 47 | coberto |
| AI — Inteligência artificial | `c13` | 20 | coberto, **RL ausente** |
| DM — Dados | `c7` | 16 | coberto |
| FPL — Linguagens | `c8` | 17 | coberto |
| GIT — Gráficos e técnicas interativas | `c17` | 8 | coberto |
| HCI — Interação humano-computador | `c17` (`hci-e-usabilidade`) + `c14` (`acessibilidade-web`) | 2 | **parcial** |
| MSF — Matemática e estatística | `c1` | 17 | coberto |
| NC — Redes | `c6` | 14 | coberto |
| OS — Sistemas operacionais | `c5` (+ `c16`) | 18 | coberto |
| PDC — Paralelo e distribuído | `c11`, `c18`, `c5` (concorrência) | 24+ | coberto; **padrões CPU ausentes** |
| SEC — Segurança | `c12` | 13 | coberto |
| SEP — Sociedade, ética e profissão | `c15` + `etica-tecnologia`/`privacidade-lgpd` | 9+ | **parcial** |
| SDF — Fundamentos de desenvolvimento | `c2`, `c-e-unix`, `primeira-geracao` | 34+ | coberto |
| SE — Engenharia de software | `c9` | 17 | coberto; **requisitos/UML ausentes?** |
| SPD — Plataformas especializadas | `c14` (web), `mobile`, `embarcados-iot` | 27 | coberto (web/mobile/embarcados); **jogos ausentes** |
| SF — Fundamentos de sistemas | `eletricidade`, `programa-armazenado`, `logica-digital`, `c16` | 40+ | coberto |

Campos adicionais fora das 17 KAs: `c-e-unix`, `bancada`, `controle-versao`,
`computacao-quantica`, `c15` (fechamento). Todos têm função no mapa; não são
“extras” a remover.

## 3. Lacunas candidatas (precisam de decisão)

### 3.1 HCI — o maior buraco de cobertura

Hoje há **um bloco** de HCI (`hci-e-usabilidade` em `c17`, mais
`acessibilidade-web` em `c14`). CS2023 trata HCI como área própria:
interação, prototipação, avaliação com usuários, acessibilidade, design de
sistemas interativos.

**Proposta:** 2–3 blocos dentro de `c17` (não criar campo novo):
- `usabilidade-testes` — testes com usuários, heurísticas, métricas (tempo,
  erro, satisfação), validade ecológica, viés de moderador;
- `design-de-interacao` — prototipação, fluxo, affordance, feedback,
  estados de erro, design systems;
- `hci-pesquisa` (opcional) — métodos qualitativos/quantitativos, entrevista,
  observação, triangulação.

### 3.2 AI — aprendizado por reforço

`c13` tem 20 blocos, de perceptron a agentes/MLOps, mas **não há bloco de
aprendizado por reforço** (busca por “reforço”, “RL”, “Q-learning”: 0).
RL é tópico clássico de IA e explica agentes, jogos e alinhamento (RLHF).

**Proposta:** `aprendizado-por-reforco` em `c13`: estado, ação, recompensa,
política/valor, exploração × aproveitamento, Q-learning em grid world,
equilíbrio entre curto e longo prazo; ponte para RLHF em
`finetuning-alinhamento`. CV e NLP já existem (`visao-cnn`, `nlp-embeddings`,
`atencao-transformer`, `difusao-e-multimodal`); revisar profundidade, não
criar bloco apenas para “bater meta”.

### 3.3 PDC — programação paralela em CPU

`c18` é GPU/CUDA/Triton/WebGPU; `c11` é distribuído; `c5` cobre concorrência.
Faltam padrões de paralelismo em CPU (threads, pool, OpenMP/MPI, speedup,
Amdahl, condição de corrida). O OSSU/CS2023 PDC pede os dois lados.

**Proposta:** `programacao-paralela-cpu` em `c18` (ou `c3`), com threads,
pool, memória compartilhada, OpenMP/MPI como modelos, medição de speedup e
limites; sem transformers/GPU.

### 3.4 SE — requisitos e especificação

`c9` tem 17 blocos de processos, padrões, arquitetura, testes, ADR, CI/CD e
agentes. Não há bloco dedicado a **requisitos** (elicitação, especificação,
critérios de aceite) nem **UML/modelagem** (busca por “requisito”/“UML” em
títulos: 0). Pode estar diluído em `crise-do-software-1968` e
`arquitetura-software`, mas não tem contrato próprio.

**Proposta:** `requisitos-e-especificacao` em `c9` (funcional/não funcional,
história/contrato, caso de uso, critério de aceite verificável, UML como
notação, não como fim). Avaliar se UML precisa de bloco ou apêndice.

### 3.5 Lacunas opcionais / especializações

- **Jogos** (SPD): zero blocos dedicados. É especialização (motor, loop,
  assets, física), não núcleo CS2023. **Recomendo backlog**, não v1.0.
- **Robótica**: zero blocos; não é KA das 17. Backlog.
- **Métodos numéricos / computação científica**: `c1` tem cálculo e
  otimização; não há método numérico dedicado. Backlog.
- **Banco/roadmap**: views/stored procedures, PACELC explícito, LRU/LFU,
  KMP/Boyer-Moore podem estar dentro dos blocos atuais; revisar conteúdo
  antes de criar blocos novos.

## 4. Profundidade — o que já está provado e o que não

### 4.1 Estrutura (automatizado, verde)

- 388/388 blocos com as seis etapas; 13.923 itens por idioma; paridade
  estrutural PT/EN exata; 388 linhas do tempo, glossários, atores e vídeos.
- 3.880 questões (10 por bloco); 4 opções nas questões de múltipla escolha;
  distribuição de gabarito 26,3% / 25,7% / 25,2% / 22,8%; 0 explicação vazia
  após a auditoria de 2026-12 (2 blocos tiveram 20 enunciados vazios
  corrigidos e 1 questão PT com opções de outro tópico foi consertada).
- 0 parágrafos longos idênticos PT/EN; 0 imagens sem crédito; 0 opções
  vazias/duplicadas (último passe).

### 4.2 Sinais de profundidade insuficiente / dívida

- **10 blocos abaixo de 1.500 palavras** (contagem do último passe):
  `comunidade-oss` (1.255), `numeros-codigos` (1.320), `por-que-computar`
  (1.358), `terminal-e-shell` (1.385), `numeros-e-operacoes` (1.431),
  `git-essencial` (1.446), `pensamento-computacional` (1.458),
  `ingles-tecnico` (1.505), `proposicoes-e-conectivos` (1.510),
  `system-design` (1.523). Nem todos precisam crescer; os que forem
  flagship precisam de revisão qualitativa.
- **22 grupos de enunciados repetidos** (102 questões), sobretudo
  `ordering`/`match` com fórmula genérica (“Ligue cada termo ao seu papel”).
- **279/388 blocos sem menção a IA no verbete**; `aiEra` cobre 17/388;
  linhas do tempo de 358/388 terminam antes de 2024. A camada “IA hoje” é
  a forma escolhida para atualizar sem inventar marcos históricos.
- **Profundidade qualitativa não é provada por contagem de palavras.** Falta
  amostragem com régua: termo definido antes do uso; cadeia causal; exemplo
  concreto; contraexemplo/armadilha; transferência; quiz que cobra
  aplicação; código com entrada/saída; recursos com justificativa.

### 4.3 Proposta de amostragem de profundidade

1. **Todos** os blocos com menos de 1.500 palavras e todos os blocos
   flagship (1 por campo).
2. **Todas** as questões dos campos de IA, Sistemas, Redes, Segurança e
   Engenharia (onde há mais risco de raso).
3. 10% aleatório do restante, com semente fixa e registro do resultado.
4. Nota 0–2 por critério; bloqueia v1.0 se média < 1,5 ou se qualquer
   flagship tiver critério 0.

## 5. Fechamento da v1.0 — proposta

1. Decidir as lacunas 3.1–3.4; criar os blocos faltantes (1 bloco = 1 commit
   verde) e incluir `requires`/ordem/lecture.
2. Rodar a amostragem de profundidade e corrigir os piores casos; reescrever
   os 22 enunciados repetidos.
3. Expandir `aiEra` para os 388 (leitura de 2–4 frases; `aiLab` só nos
   flagship) e revisar os 10 blocos curtos.
4. Fechar o escopo: **32 campos + blocos das lacunas**, congelar temas novos
   (jogos/robótica/númérica ficam no backlog).
5. Só então: modo livre + posicionamento, FSRS, trailers EN, hospedagem
   GitHub e documentário.

## 6. Decisões pendentes

- Aprovar os 4 blocos de lacuna: HCI (2–3 em `c17`), RL (1 em `c13`),
  paralelismo CPU (1 em `c18`), requisitos/especificação (1 em `c9`)?
- Jogos, robótica e métodos numéricos ficam fora da v1.0 (backlog)?
- Aceitar a amostragem de profundidade e a régua 0–2?
