# Maratona kyc-editor — noite 2026-09-12 (madrugada 2)

**Projeto:** /home/felos/projects/foss/know-your-cs · perfil kyc-editor · sessão desktop
**Início:** 2026-09-12 04:03 (-03) · **Baseline:** `e686cad` (= origin/master, árvore limpa)
**Baseline gates:** npm test ok · svelte-check 0/0 · lint_requires OK · lint_articles_v3 v3=273 dívida=0 falhas=0

## Missão da noite (fila herdada do relatório de 11/09)
1. **Tells do quiz** (vício "correta é a mais longa"): 989 questões severas (ratio>1.5) em 240 blocos.
   - Critério (skill): rejeitar correta > 1.5× o distrator mais longo. Meta por bloco: max ratio ≤ ~1.3.
   - 1 bloco = 1 commit `fix(quiz): ...` (pt+en juntos, mesmo correctIndex nos dois idiomas).
   - Ordem: piores primeiro (comunidade-oss, agentes-react, agentes-mlops, rag-avancado,
     design-patterns-avancado, protecao-isolamento, amostragem-quantizacao, alocadores-malloc [8 sev cada],
     depois os de 7: pesquisa-eficaz, ingles-tecnico, computabilidade, git-avancado, ml-classico,
     deep-learning, maquinas-estado, mmap-arquivos, visao-cnn, union-find, llms-pratica, drivers-modulos,
     embeddings-rag, memorias-sram-dram, docker-compose; e os de max ratio alto:
     internet-como-funciona (12.67!), kubernetes-basico (6.17), numeros-codigos (4.50), relogio (4.40)).
2. **Capas CC BY → domínio público** (regra do repo): auditar `data/covers.json`, trocar violadoras por PD.
3. **Miudezas**: 2 embeds EN em bloco PT (registradores-pilha-chamadas, inferencia-vllm);
   rótulos órfãos (caption em 4 code blocks, text em 2 list blocks); caçar UNIVESP Aula 16 de deadlocks.
4. **Relatório final** para o dono + gates completos + push.

## Protocolo (do AGENTS.md, seção "Protocolo de execução autônoma")
- 1 tópico = 1 commit, PT-BR convencional. Só commita verde: `npm test` + `svelte-check` 0 + build + HTTP 200 mídia nova.
- Nunca travar esperando usuário — decisão pendente vira nota no commit e segue.
- Quiz editado ⇒ regen: `python3 tools/apply_curriculum.py && python3 tools/split_curriculum.py`,
  `git add -A data static/dados src/lib/dados` (indent=1 em quiz-v2/articles, =2 em curriculum/videos; round-trip antes de gravar!).
- Push a cada bloco (remote privado). Skills: `bilingual-curriculum-content` (lida; tem pitfalls).

## Arquivos-chave
- Quiz: `data/quiz-v2.pt.json` / `.en.json` (dict bloco → lista de questões {id, question, options[4], correctIndex, explanation})
- Auditoria salva em `/tmp/tells.json` (linhas: blk, qi, qid, ratio, lc, ld, ci)
- Capas: `data/covers.json` · Artigos: `data/articles.*.json`

## Progresso (atualizar a cada commit)
- [x] T1 comunidade-oss — `8baf1d8` (8 questões; ratios ≤1,13)
- [x] T2 agentes-react — `51d031a` (8 questões; ≤1,16)
- [x] T3 agentes-mlops — `937802a` (8 questões; ≤1,22)
- [x] T4 rag-avancado — `cbc1dcf` (8 questões; ≤1,22)
- [x] T5 design-patterns-avancado — `70e9a45` (10 questões; ≤1,28)
- [x] T6 protecao-isolamento — `5d22659` (8 questões; ≤1,25)
- [x] T7 amostragem-quantizacao — `b702880` (10 questões; ≤1,21)
- [x] T8 alocadores-malloc — `96a3bc5` (10 questões; ≤1,18)
- [x] T9 internet-como-funciona — `bd38b6f` · T10 kubernetes-basico — `00caa24` · T11 numeros-codigos — `e904bd9` · T12 relogio-clock — `10b04ed`
- [x] ESTILO: fora os travessões de IA — `973a5db` (verbetes) · `d582593` (quiz) · `00015fb` (mídia) · `073140a` (UI)
- [x] IMG-1 calculo-otimizacao (5) `72a6ef4`+`59fc1ae` · IMG-2 combinatoria-inducao (3) `3cf03f8` · IMG-3 git-avancado (3) `e42d5a8`
- [x] IMG: 20 blocos com imagens novas (calculo-otimizacao 5, combinatoria 3, git-avancado 3, frontend-web 1, dp-greedy 2, grafos-avancados 2, arvores-avancadas 2, coloracao-grafos 2, treewidth-fpt 1, inteiros 2, ponto-flutuante 1, paridade 1, imagens-audio 1, isa 1, modos-enderecamento 2, benchmark 1, deadlock 1, cow 1, paginacao 1, tlb 1) — commits `72a6ef4`…`0991199`
- [x] Tells extra: teoria-numeros, grafos-intro, consenso-raft, arquitetura, consistencia-cap, transacoes-saga, entrevista, ip-subredes, comunicacao-tecnica, armazenamento + swap-fix `1dd4510`
- [x] IMG: 46 blocos com 62 imagens novas; capas PD: 11. Tells: 45 blocos reequilibrados + auditoria de gabaritos (9 trocas finais corrigidas em 9a10718). Travessões: fechados. Relatório: /home/felos/relatorio-madrugada-2-kyc.md (baseline e686cad, 78 commits, último c1f0da4).
- [ ] IMG retry: drivers-modulos, garbage-collection, swap-demand-paging, registradores-pilha, disco (feito), journaling (feito)… (+ ~65 blocos na fila)
- [ ] C capas CC BY: 9/123 trocadas; PD escasso nos temas modernos → relatório explica e propõe
- [ ] R relatório final (a partir das 08:30)

## Log da noite
- 04:0x baseline conferido; auditoria refeita (989 sev / 1737 soft / 240 blocos).
