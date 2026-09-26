# Relatório — rodada 18: reformulação do Campo 2 (Programação em Python)

Data: 26/09/2026. Premissa do dono (fila do AGENTS): "Próximo da fila: C2 (Python)
sob a mesma premissa" — a mesma dos Campos 0 e 1: cada bloco um pré-requisito bem
explicado, escada didática fixa, mídia verificada, paridade rígida pt/en.

## O que mudou

**Campo 2: 8 → 14 blocos.** Três movimentos, na ordem que a pesquisa (6 frentes,
`c2-pesquisa-*.md`) recomendou:

1. **A língua** — `python-basico` → `controle-de-fluxo` → `strings-e-texto` → `funcoes`
2. **Dados, erros e ofício** — `estruturas-essenciais` → `arquivos-e-io` → `debug-erros`
   → `pacotes-ambientes` → `testes-design`
3. **Modelo e ferramentas** — `orientacao-objetos` → `tipos-memoria` →
   `iteradores-e-geradores` → `regex` (renomeado de `regex-ferramentas`) →
   `projeto-python` (capstone)

Decisões que vieram da pesquisa: venv/pip só depois dos fundamentos (gatilho
concreto = pytest), regex encurtado (kit de terminal → Campo 7, teoria → Campo 12),
memória explicada em Python com ganchos explícitos para os Campos 5/6/7, stdlib
"onde é usada" sem bloco-catálogo, e um capstone que obriga a bancada completa
(ler arquivo → validar → testar → commit).

## Números (pós-aplicação)

- 296 blocos · 17 campos · perguntas 2.900 → **2.960** · recursos 1.399 → **1.459**
  (596 vídeos / 549 websites / 314 livros PT; 593 / 551 / 315 EN) · ~459 mil palavras PT
- Currículo pt/en espelhado (mesmos ids, mesma ordem, mesmo `correctIndex`)
- Mídia: 156/156 URLs novas HTTP 200; pool de imagens 42 inline + 18 capas (PD/CC0);
  86 URLs de leitura únicas; vídeos 14/14 com embed verificado (lacuna EN dos
  iteradores fechada por rodada de complemento: Corey Schafer ×2 + context managers)

## Pipeline (o que funcionou)

recon → pesquisa (6 frentes em paralelo) → plano → brief → 3 curadorias em paralelo
(vídeos, leituras, pool) → 3 ondas de rascunho (3 + 5 + 6 escritores, autochecagem
obrigatória) → precheck 14/14 → 14 appliers + estrutura (rename, leituras, ordem,
fields/trilhas) → lints (requires/escada/v3) → apply_curriculum + split → FAQ →
gates → preview → **commit verde**.

## Gates

`lint_requires` 296 blocos P1–P8 · `lint_articles_v3` v3=295 falhas=0 ·
`lint_didatica --strict` escada=296 fora=0 · **137 testes** · `svelte-check` 0 erros/0
avisos · `build-ok` · preview 6 rotas 200 · zero resíduo do id antigo no HTML.

## Achados e correcções no caminho

1. `data/videos.en.json` estava fora do formato da casa (indent 1, sem newline) desde
   o HEAD — o applier aborta com "indent desconhecido" antes de gravar covers/requires.
   Normalizado (indent 2 + `\n`) e 14 applies reexecutados; a lição entrou na skill.
2. Varredura de rename mostrou 3 resíduos do id antigo (`ESCADA_TOPICS`,
   `V3_TOPICS`, teste do currículo) — corrigidos + 8 arquivos órfãos removidos.
3. O precheck (EXPECTED) foi a fonte da verdade quando o goal de onda divergiu:
   `strings-e-texto` exige `controle-de-fluxo`; `projeto-python` depth 2.

## Pendências

- **AGENTS.md: 3 trechos ainda dizem 290 blocos** (arquivo protegido; aprovação de
  edição expirou nesta sessão — atualizar 290 → 296 na próxima).
- Replicar a mesma reformulação nos próximos campos da fila (C2 fechou a premissa
  "pre-C2" da fila; ver fila do AGENTS).
