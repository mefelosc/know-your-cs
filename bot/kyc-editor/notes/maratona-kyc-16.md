# Maratona 16 (madrugada de 16/09) — log de retomada

Janela: 8h contínuas, começando ~00:05. Régua do dono: "nada de fazer menos de 8h, só continue até acabar o tempo".
Commit inicial da sessão: `5151ca8` (fim do trabalho de 15/09). Todos os commits abaixo são verdes (gates completos: `apply_curriculum` + `split_curriculum` + `lint_requires` + `lint_articles_v3` + `npm test` 128 + `svelte-check 0` + `build`), sempre com `git push`.

**Estado final: todos os tópicos da maratona fechados.** O resumo em tabela está no topo de `relatorio-maratona-16.md`; este arquivo é o log de retomada técnico.

## O que ficou pronto

### 1. Categorias de um assunto só em TODOS os 17 campos (a régua do dono)
- Exemplo do dono: *história do git > introdução ao git > uso do git hoje > git avançado*. Cada trilha tem um assunto; temas sem relação não dividem mais a mesma categoria.
- Ferramenta: `bot/kyc-editor/tools/kyc_field_sync.py` (spec JSON → reescreve `curriculum.{pt,en}.json`, `src/lib/fields.ts` e `src/lib/trilhas.ts` de uma vez) + `kyc_apply_field.sh` (só commita se ficar verde).
- Arestas de `data/requires.json` extraídas antes de cada spec, para garantir ordem topológica (lei P4).
- 17 de 17 campos refatorados (c1 a c15, incluindo c4b).

### 2. Quiz: a resposta certa não se destaca por ser a mais longa — FECHADO
- Métrica: `tell = len(correta) / média(len(distratoras))`; meta ≤1,15; gatilho de fila ≥1,45.
- Fila inicial medida errado (só `kind:'multiple'`, 688 questões). Medição correta: **1.351 questões em 224 blocos**.
- **Zero restantes nos dois idiomas** ao fim da madrugada: 796 questões equilibradas (lotes Q1–Q10 = 612; E1–E3 = 223, só inglês; 17 à mão) + 195 do primeiro lote. `correctIndex` preservado em 100% (teste global de 14–40% por letra intacto).
- Residual aceito: 11 questões em inglês em que todas as opções são curtas (métrica de tamanho não se aplica; conferidas uma a uma).
- Armadilha: **`qid` não é único global** (`pl-q1` existe em `portas-logica` e `portas-logicas-familias`; `rc-q9` em `recursao` e `registradores-contadores`) → aplicar sempre ancorado em `(block, qid)`.

### 3. Humanização (tirar cara de IA)
- 312 edições literais em 111 blocos (validadas uma a uma, sem reformatar o JSON) + 32 reparos de frases truncadas da expansão de 2026-09.
- Varredura própria: 0 travessão de prosa, 0 "de verdade" fora de termo técnico.
- Tics brandos que sobraram e **ficaram de propósito** (não são tell de IA): "o truque" (88), "é aí que entra" (9), "a mágica" (casos legítimos, ex.: a caixinha do instalador).
- **Frente nova na mesma janela**: 340 frases de 340+ caracteres separadas em 6 lotes (`notes/split-1..6.json`) para quebrar só as que empilham orações independentes; enumerações naturais ficam intactas e toda edição é literal e validada pelo aplicador.
- Achado de paridade: o EN dizia "The LGPD came from nowhere" (o PT dizia o oposto) → corrigido nos dois arquivos; `in-q3` citava um distrator removido → explicação reescrita.

### 4. Duplicatas entre blocos (auditoria + reescrita)
- Auditoria de 27 pares (6 duplicatas, 12 sobreposições, 9 vizinhos legítimos) em `notes/dedup-16.json`.
- 12 reescritas aplicadas (190 edições): quem perdeu detalhe ganhou ponteiro para o bloco dono do assunto.
- 6 fusões propostas, **esperando o aval do dono** (removem bloco, com quiz, capa e vídeos) — o plano está no `dedup-16.json`, campo `sugestao`.

### 5. Vídeos — FECHADO nos 287 blocos
- 181 slots-página trocados por vídeo real (oEmbed), e depois **auditoria de relevância nos 287 blocos**: 373 adições/trocas em 6 lotes (`notes/vidaudit-1..6.json`).
- Total: **576 vídeos** (435 antes). Em pt, 285 blocos com 2 vídeos e 2 com 3; em en, 284 com 2 e 1 com 3 (2 blocos ficaram com 1, sem alternativa verificada no idioma).
- Achados: vídeo de "Memória Principal" num bloco de bits e bytes; playlists em slot de vídeo; vídeos EN em slots pt (memoria-gpu, tpu-xla, tokenizacao-bpe); 21 descs em português dentro de entradas EN; títulos "localizados" do YouTube que escondem áudio em inglês (só o oEmbed desmascara).
- Ferramenta: `kyc_video_fix.py` — slot `-1` **acrescenta**, slot N substitui; valida URL YouTube, oEmbed, dedup por URL e por ID contra listas e embeds, e recusa travessão na desc.

### 6. Atores ("pessoas e empresas") — FECHADO
- **287 de 287 blocos** com `figures` (3 a 4 nomes, links de Wikipédia HTTP 200 no idioma certo, sem retratos, texto "roube dele").
- `kyc_figures.py`: dry-run valida todos os links antes de gravar, exige ≥3 itens (trava do teste) e tem parser de URL com **parênteses balanceados** (`Danny_Cohen_(computer_scientist)` era cortado e dava 404 falso).
- Quando o ator ideal não tem página em pt, o item pt usa outro ator com página própria (contagem preservada).

### 7. Conceitos-chave (termos) — FECHADO
- **287 de 287 blocos** (4 a 6 termos, 1 frase cada, pt/en parelhos).
- Régua dura do lint: o termo tem de ser substring literal do corpo antes do corte (`timeline/figures/keyTerms/video/callout`). Termos EN devem casar com o vocabulário do corpo EN.

### 8. Imagens de referência
- **527 imagens inline** (393 antes): lotes em `notes/media-16.json`, `img2-M1.json`, `img3-N1/N2/N3.json`, `img4-1/2.json`.
- 106 blocos com uma só e **16 sem nenhuma** — a busca no Commons só devolveu CC BY-SA, retrato (proibido) ou nada ligado ao assunto. Não é falha silenciosa: é fila.
- O Commons limita por IP (429/503 em série). Estratégia que funciona: **poucos subagents ao mesmo tempo** (2), consultas espaçadas ≥30s, backoff, e fechar o arquivo com o que deu (~70% de cobertura por lote).
- Aplicador: `kyc_inline_img.py` (duas línguas, `after_paragraph`, alt/caption por idioma, dedup de src).

### 9. FAQ do site — números travados por teste
- `src/lib/faq.dados.test.ts` falha se o FAQ divergir dos dados (foi assim que pegamos "273 blocos / 2.730 questões" velhos). Números atuais: **1.376 recursos, 576 vídeos**.
- Suíte: 128 testes.

### 10. Ordem canônica dos blocos especiais
- Verificado nos 287 verbetes: `timeline → keyTerms → figures → video → callout`.

### 11. Auditoria de links (nova)
- 513 leituras conferidas: 387 × 200, 120 rate limit transitório, 5 bloqueiam bot (403) e **1 morto** (brilliant.org dynamic-programming, 404) → trocado por `cp-algorithms.com/dynamic_programming/intro-to-dp.html`.
- 2.570 links de Wikipédia nos verbetes: amostra de 80 conferida depois de acertar o extrator com parênteses balanceados; nenhum morto real.
- 287 capas: todas hotlink do Wikimedia, todas com crédito; amostra de 40 URLs ok.

### 12. Integridade pt/en (checagem estrutural)
- 287 blocos nos dois idiomas com a **mesma sequência de blocos** (zero divergência de tipo, contagem ou ordem).
- Quiz: mesmos `id` na mesma ordem e mesmo `correctIndex` sempre.
- Vídeos/leituras têm contagens diferentes em 13 e 2 blocos (esperado: curadoria por idioma).

## Pendências que precisam do dono
1. **6 fusões** de blocos duplicados (`notes/dedup-16.json`) — removem bloco.
2. **Área nova "Gráficos e interação"** (5 blocos P0) — plano em `docs/plano-graficos-17.md`.
3. **Capas em CC BY** (~113): manter com crédito, aceitar CC0 ou redesenhar.
4. **`AGENTS.md`**: a regra das "categorias de um assunto só" não pôde ser gravada (arquivo protegido); está em `docs/revisao-estrutura-16.md` e na skill.

## Armadilhas pagas nesta sessão (já na skill)
- `git add -A` em runner automático varria artefatos de subagents para dentro do commit → `git add` escopado.
- `npm test | grep -E "Tests"` **mascara falha** (grep sai 0) → runner `kyc_gates.sh` com exit code de verdade.
- `kyc_field_sync.py` com regex `\],` não casava a última seção de `trilhas.ts` (sem vírgula final) → `\],?`.
- `figures` exige ≥3 itens por bloco (teste).
- `keyTerms` exige ensino prévio literal.
- `qid` de quiz não é único global (ver §2).
- Extrator de URL com `[^)]+` **corta parênteses balanceados** (falso 404 em `Lua_(programming_language)` e nos atores `..._(computer_scientist)`).
- Vídeo/lote de mídia: validar sempre com o **dry-run do próprio aplicador** (`kyc_video_fix.py --dry`, `kyc_inline_img.py ... --dry`) antes de dizer que o lote está pronto.
