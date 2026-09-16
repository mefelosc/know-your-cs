# Maratona 16 — categorias por assunto em TODOS os campos

## O que o dono pediu
Trocar as trilhas mistas por **categorias de um assunto só** em todos os campos
(não só no Campo 0, que já tinha sido feito): "git é só com git, história apenas
com história, programação apenas com programação", com ordens que façam sentido
(origem → introdução → uso → avançado). Piso: trabalhar a janela inteira, sem
parar, usando subagents quando ajudarem.

## O que foi feito (estrutura)
- **Ferramenta nova:** `bot/kyc-editor/tools/kyc_field_sync.py` — um spec JSON por
  campo vira, de uma vez só, a ordem em `data/curriculum.{pt,en}.json`, a lista
  `blockIds` em `src/lib/fields.ts` e a seção de trilhas em `src/lib/trilhas.ts`.
  Idempotente, e o runner `kyc_apply_field.sh` só commita com tudo verde.
- **15 campos refatorados** nesta madrugada (1 commit por campo): c1, c2, c3, c4,
  c4b, c5, c6, c7, c8, c9, c10, c11, c12, c13, c14, c15 (c0 já estava).
- **Resultado:** 17 campos, 190 trilhas no total, cada uma de um assunto só.
  Exemplos: c4 saiu de 5 trilhas mistas ("Montar o computador" juntava HDL,
  amostragem, clock, hardware/software e CPU) para 9 categorias limpas; c5 saiu
  de uma trilha-de-8-misturada ("I/O, arquivos e shell") para 13 categorias
  (memória virtual, alocação, IPC, syscalls, dispositivos, arquivos, shell,
  concorrência, containers, admin...); c13 virou 30 categorias.
- **Ordem respeita a lei P4** (pai antes do filho no mesmo campo): todos os
  reordenamentos foram conferidos contra `data/requires.json` antes de aplicar,
  e `lint_requires.py` (P1–P8) passou em todos os campos.

## Gates em cada commit
`lint_requires` P1–P8 ok · `lint_articles_v3` v3=287 falhas=0 · `npm test` 126 ·
`svelte-check` 0 · `npm run build` ok · push feito.

## Ainda nesta maratona
- 4 subagents rodando em paralelo (ver abaixo) para: blocos duplicados, tells de
  IA no texto, quiz com resposta que se destaca por tamanho, e curadoria de
  imagens de referência para blocos que ainda não têm figura inline.
- Aplicação dos artefatos deles (humanização, quiz, mídia, dedup) em lotes com
  gate a cada lote.

## Quiz: a correta não pode se destacar (em andamento)
Varredura objetiva de todas as 344 questões de múltipla escolha: **189 tinham a
correta desproporcionalmente longa** (tell ≥ 1,45×), concentradas no c13 (146),
c11 (33), c9 (7) e c12 (3). Distribuição dos consertos:
- **Lote 1 aplicado** (subagent + gate): 100 questões em 37 blocos, pt+en parelhos,
  50 pares com o mesmo correctIndex nos dois idiomas. Commit `90904e1`.
- **Lotes 2–4 em produção** por 3 subagents, em blocos disjuntos, cobrindo os 30
  blocos mais desbalanceados (tells de até 2,54×): finetuning, lora, triton,
  serving, quantização, agentes, mensageria, chaos, cripto aplicada, etc.
- Ferramenta nova: `bot/kyc-editor/tools/kyc_apply_quiz.py` (valida 4 opções
  únicas + correctIndex antes de gravar; nada é escrito se algo não casar).

## Dedup: 27 pares auditados (12 reescritas já em produção)
Auditoria de duplicatas cruzando o texto real dos blocos: 6 duplicatas de fato,
13 sobreposições parciais e 8 vizinhos legítimos. As **12 reescritas** (tirar o
que repete e deixar ponteiro para o dono do assunto) estão em produção por 4
subagents. As **6 fusões** (que removem bloco, com quiz, capa e vídeos) ficam
para decisão do dono, com a lista completa no relatório final.

## Quiz: fila fechada (189 → 0)
Varredura de todas as 344 questões de múltipla escolha, antes e depois:
- lote 1 (subagent): 100 questões em 37 blocos — `90904e1`
- meus: service-mesh (7), alinhamento/capstone-tabular/avaliacao-llm (27),
  capstone-agente/tensor-cores/arvores-boosting/cnns-rnns (34), cuda (1)
- lotes B/C/D (3 subagents, blocos disjuntos): 195 questões em 30 blocos — `ff6362e`
- **resultado: 1 questão acima de 1,45× (cuda-fundamentos), corrigida em `572d08e`;
  a fila fecha em ZERO.**
Ferramentas novas: `kyc_apply_quiz.py` (valida 4 opções únicas + correctIndex antes de
gravar) e a checagem de que a correta nova continua sendo a correta (paráfrase, não troca).

## Texto: 312 edições de humanização (subagent `task-1`)
111 blocos tocados, pt+en, nas classes: frase com orações empilhadas, muleta repetida
('por fim', 'finally', 'simplesmente', 'simply'), fecho-fórmula repetido, parênteses
quebrados. Aplicado com `kyc_apply_edits.py` (falha sem gravar se qualquer trecho não
casar literalmente). Commit `dfade67`.

## Dedup: 12 reescritas aplicadas (190 edições, pt+en)
`frontend-web`, `modelagem`, `compiladores`, `indices-otimizacao`, `replicacao-sharding`,
`gerenciamento-memoria`, `alocadores-malloc`, `cripto-aplicada-tls`, `ml-classico`,
`regressao-validacao`, `features-avaliacao`. Exemplo: `frontend-web` perdeu 228 palavras
de reensino e virou o fecho do trio (medir + publicar), apontando o dono de cada assunto.
As **6 fusões** continuam esperando o aval do dono (`fusoes-propostas-16.md`).

## Vídeos: 181 slots-página em curadoria (7 subagents)
Fila do item 7 da maratona 14 (84 pt + 97 en). Cada slot ganha um vídeo YouTube real,
verificado por oEmbed (título + autor) e com dedup contra todos os vídeos e embeds do
repo. Ferramenta de aplicação: `kyc_video_fix.py` (valida padrão de URL, dedup, oEmbed
e travessão antes de gravar).

## Mídia: 1 imagem de referência por bloco sem figura inline (subagent em andamento)
Candidatos do Commons (PD/CC0) com crédito, largura >= 600, sem repetir src já usado.

