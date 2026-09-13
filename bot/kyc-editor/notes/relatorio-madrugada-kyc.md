# Relatório — Madrugada know-your-cs
**Sessão:** 2026-09-11, 01:34 → 02:17 (-03) · perfil `kyc-editor` · máquina: desktop (felos)

## Estado final (tudo verde e empurrado)
- `HEAD = origin/master = 1bb81c3` · árvore **limpa** · **14 commits** empurrados.
- Gates: `npm test` **118/118** (15 arquivos) · `svelte-check` **0 errors / 0 warnings** · `npm run build` ok ·
  `lint_requires` OK (273 blocos, 17 campos) · `lint_articles_v3` **v3=273 dívida=0 falhas=0**.
- Baseline do prompt conferido no início: idêntico ao esperado (`v3=273`, 118 verdes, 0/0).

## O que foi feito

### Campanhas de conserto (bugs reais garimpados na auditoria)
1. **`d3495ea` — code blocks vazios**: 21 blocos guardavam o código na chave `text`; o render lê `{b.code}` →
   caixa `<pre>` vazia para o aluno. `text`→`code`; `lang`→`language` (2 blocos). Afetados: coloracao-grafos,
   treewidth-fpt, metaprogramacao-macros, mensageria-streaming, nuvem-multi-regiao, chaos-resiliencia,
   capstone-plataforma, arquitetura-gpu, bibliotecas-aceleradas, tpu-xla, serving-gpu, regressao-regularizacao,
   arvores-boosting, treino-escala, capstone-tabular, nlp-classico (pt+en).
2. **`7befdb2` — 16 questões placeholder**: ordering pedindo para ordenar `['pt','en']` e match com pares
   `('pt','')`, `(None,None)`, `('0','0')` em **11 blocos de IA** (tensor-cores-precisao, regressao-regularizacao,
   ml-probabilistico, cnns-rnns, embeddings-palavras, atencao-transformer, finetuning-instrucao, alinhamento-rlhf,
   rag-avancado, quantizacao-gguf, agentes-react). Agora cobram o conteúdo real do bloco; paridade pt/en mantida.
3. **`fb1f9f1` — `**bold**` literal**: o renderInline só linkifica `[rótulo](url)` — markdown de ênfase nunca foi
   suportado. 36 ocorrências em 4 blocos (testes-mutuacao, tokenizacao-bpe, orquestracao-agentes, capstone-agente)
   apareciam como asteriscos para o aluno. Marcas removidas do dado (pt+en).
4. **`1bb81c3` — índice regenerado**: `src/lib/dados/index.pt.json` acompanha o `d99452f` (nv do deadlock-livelock 2→1).

### Blocos curados (10 commits `feat(bloco/…)`, 1 bloco = 1 commit)
| bloco | palavras | destaques |
|---|---|---|
| sincronizacao-locks | 860→1207 | lost update nos 3 passos (41/42), code C contador sem/com mutex, futex por dentro, timeline CACM 1965/1974/POSIX.1c/OLS 2002; prova 0 tells; embed PT = aula UFRJ |
| deadlock-livelock | 881→1315 | Coffman (CSUR 1971), filósofos (Dijkstra 1965/Hoare/EWD310), code C 2 contas + cura, Postgres 40P01/MySQL 1213, timeline 1965/1971/1972/2015 (Holt entra); embed PT = Aula 15 UNIVESP |
| regressao-regularizacao | 799→1133 | 26 blocos→19 (prosa), VIF, geometria círculo-vs-losango, **corrigiu erro de conteúdo real** (a penalidade pune a unidade menor, não a maior); leituras UFPR + Deep Learning Book PT; livro ISLR 6.2 |
| inferencia-vllm | 871→1106 | números (140 GB/passo, 320 KB por token no 70B GQA, 20–38% de uso do cache), Orca OSDI'22, TTFT/TPOT, NVLink; leituras-lixo → papers vLLM/Orca; livro AI Engineering cap. 9. **Junto: deadlock perdeu a Aula 15 da lista (embed==lista quebrava teste)** |
| registradores-pilha-chamadas | 837→1021 | elenco x86-64/RISC-V, spill, anatomia do frame/backtrace; prova reescrita (distratores "ventoinha"/"e-mail" morreram) |
| journaling-recuperacao | 856→1012 | commit record, modos journal/ordered/writeback, escala replay vs fsck, preço do CoW |
| imagens-audio-digital | 863→958 | 10/12 bits HDR, conta do áudio (1,4 Mb/s; ~10 MB/min vs ~1 MB MP3), PNG contra a patente do GIF |
| codigo-maquina-encoding | 880→960 | x86 1–15 bytes vs RISC-V fixo, network byte order (htons) |
| build-make-cmake | 873→938 | triples do autoconf, ccache; 5 questões fracas consertadas |
| tokenizacao-bpe | 898→1018 | vocabulários reais (50.257/100k/128k), token tax do PT com número (**Petrov et al., NeurIPS 2023**: ~1,5× EN no GPT-4, 1,94× no GPT-2, ~1,3× no GPT-4o); leituras → HF docs + Sennrich 2016 |

Números da noite: **~90 questões** reescritas/consertadas · **~2.400 palavras** adicionadas nos blocos curados ·
0 => **tells "correta é a mais longa" zerados nos 10 blocos** (auditoria: worst ≤ 1,44).

## Fila para a próxima sessão (em ordem de prioridade)
1. **Tells restantes**: ~240 blocos (pt) / 245 (en) ainda têm ≥1 questão com o vício "correta mais longa".
   Top: comunidade-oss, agentes-mlops, amostragem-quantizacao, protecao-isolamento, alocadores-malloc,
   design-patterns-avancado, rag-avancado, agentes-react, computabilidade, git-avancado (7–8 tells cada).
2. **Blocos < 1000 palavras** (29): von-neumann-modelo (902), seguranca-llm (905), benchmark-profiling (908),
   programacao-logica (908), relogio-clock-sincronismo (912), design-patterns-avancado (916), nlp-classico (916),
   unix-c-historia (919), chamadas-sistema (922), permissoes-acesso (927), capstone-agente (928), predicao-desvios (936),
   tpu-xla (939), somadores-subtratores (941), hierarquia-memoria (943), observabilidade-sre (949), modos-enderecamento (951),
   alinhamento-rlhf (959), avaliacao-llm (971), resposta-incidentes (972), copy-on-write-fork (974),
   otimizador-consultas (975), enderecos-fisicos-virtuais (977), serving-gpu (980), triton-kernels (990), rag-avancado (996).
3. **Miudezas invisíveis**: `caption` em 4 code blocks e `text` em 2 list blocks (rótulo não renderizado — decidir:
   converter para parágrafo ou suportar no renderer, que é UI e ficou fora do escopo).
4. **Embeds EN em bloco PT** (não achei BR à altura): registradores-pilha-chamadas (LaurieWired) e
   inferencia-vllm (The Cef Experience). UNIVESP Aula 16 "Tratamento de Deadlocks II" existe (CourseHive lista),
   mas não achei o ID no YouTube — se aparecer, vira recurso de deadlock-livelock.
5. **Covers com CC BY/CC BY-SA** antigas (ex.: cover do sincronizacao-locks é CC BY 2.0) — a regra nova pede
   domínio público; auditar capas numa rodada própria.

## Aprendizados (para quem retomar)
- **Formatos de arquivo**: `data/articles.*.json` e `data/quiz-v2.*.json` são **indent=1**;
  `data/curriculum.*.json` e `data/videos.*.json` são **indent=2**. Sempre conferir round-trip
  (`json.dumps(d, ensure_ascii=False, indent=N) + '\n'`) antes de gravar — errei uma vez e reformatei o videos.pt.json inteiro.
- **git add**: `git add -A data static/dados src/lib/dados` — o índice do site (src/lib/dados/) muda quando nv/nr/nb/nq mudam.
- Testes que mordem: *article embeds never repeat in aprofunde-se lists* (embed ≠ lista do bloco), dedup de URL de
  recurso entre blocos, paridade pt/en (qids, ordem, correctIndex), ordem de timeline, e **V3: ≥4 links wiki nas etapas (PT)**.
- Lint por bloco: `python3 tools/lint_articles_v3.py <bloco>`.
- Fontes boas descobertas nesta noite: UFPR `leg.ufpr.br/~walmes/ensino/ML` (regularização), `deeplearningbook.com.br`
  (PT), `huggingface.co/docs/transformers/tokenizer_summary`, Sennrich 2016 (arXiv 1508.07909), Petrov et al. 2023
  (arXiv 2305.15425), papers vLLM (arXiv 2309.06180) e Orca (USENIX OSDI'22), EWD310 (UT Austin).
- oEmbed é o gate rápido de vídeo: `curl -s "https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=<id>&format=json"`.

## Processo
Segui o prompt: baseline → mapa (auditoria programática de 273 blocos: palavras, tells, chaves de bloco, costura
entre vizinhos) → execução bloco a bloco (pesquisa de verdade, PT primeiro, EN traduzido, prova reescrita, mídia
verificada, gates, commit+push) → este relatório. Nada ficou pela metade: todo bloco tocado está commitado e verde;
a fila acima é o ponto de retomada a partir de `1bb81c3`.
