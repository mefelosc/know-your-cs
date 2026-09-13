---
name: bilingual-curriculum-content
description: 'Use when writing bilingual PT/EN curriculum pages.'
---

# Bilingual Curriculum Content

Author curriculum/narrative content PT-first, then translate to EN, keeping strict parity and a green tree.

## Procedure

1. **Read project memory first.** Open `AGENTS.md` (or equivalent) and run `git log --oneline -5` + `git status -sb` before touching anything. Resume from the last green commit.
2. **Inspect the data model + renderer before writing.** Open the source (e.g. `src/lib/history.ts`) AND the route that renders it (`src/routes/<page>/+page.svelte`). Fit new content to the existing types; extend the renderer minimally when the shape needs more (e.g. multi-paragraph `text` split on `\n\n`).
3. **Never edit generated artifacts.** If a `data/curriculum.*.json`-style file is marked GENERATED, edit only its sources plus the generator script. Do not run the generator bare to "check flags" — some scripts execute on `--help` and dirty the tree; prefer reading the script header first.
4. **Write PT complete first, then EN translated (never copied).** Keep parity by construction: same ids, same order, same counts, same structural markers (years, quiz ids, correctIndex semantics). Long is fine when the topic demands it — never summarize away required depth.
5. **No invented references.** Names, dates, papers, URLs and IDs only when verifiable. Narrative-only pages add no new media URLs so no HTTP-200 sweep is owed. When unsure of a detail, generalize to the verifiable level (e.g. group name instead of a full name list).
6. **Media, when the page needs it, is verified or it does not ship.** Every new image: Wikimedia Commons API (`action=query`, `prop=imageinfo`, `iiprop=url|extmetadata`) with license confirmed as public-domain-equivalent (Public domain / CC0) and the `thumburl` the API returns used verbatim — never guess a width (`800px` breaks old files; files smaller than the requested width return the original). Every new YouTube ID: oEmbed with title + author matching expectations. Every new media URL: HTTP 200 with a browser User-Agent before committing; hotlink only, never download binaries into git. Full recipe in `references/media-verification.md`.
7. **Escape for the container.** In TS single/double-quoted strings prefer typographic apostrophes (`'`) inside prose to avoid escape breakage; join paragraphs with `\n\n` and make the renderer split them.
8. **Wire behavior to the exact control the user named.** A steer or annotated screenshot naming one button while you change another reads as 'nothing changed' — when two controls could plausibly own the behavior, confirm placement first. Make consequential UX unmissable: explicit confirmation (modal) beats subtle microcopy the user will never notice.
7. **Verify green before committing.** Run the test suite + typecheck + static build, then confirm the prerendered output exists (`build/<route>.html` for adapter-static, not `build/<route>/`) and contains a probe string from the new content. Commit one topic per commit with a conventional PT-BR message.

## Pitfalls

- **JSON indent varies per file in know-your-cs**: `data/articles.*.json` and `data/quiz-v2.*.json` use `indent=1`; `data/curriculum.*.json` and `data/videos.*.json` use `indent=2`. Round-trip check (`json.dumps(d, ensure_ascii=False, indent=N) + '\n' == raw`) before writing, or one write reformats the whole file.
- **`git add` must include `src/lib/dados/`**: the site index changes whenever a block's nv/nr/nb/nq (resource/question counts) change; `git add -A data static` misses it.
- **Test traps that bite**: `article embeds never repeat in aprofunde-se lists` (the article's inline `video` block must differ from the block's `videos` list); resource URLs are deduped across all blocks; PT steps need **≥4 wiki links** (V3 lint: `python3 tools/lint_articles_v3.py <block>`); timeline items must be chronological with avg ≥60 chars.
- **Quiz 'tell' QA**: reject any multiple-choice question where the correct option is >1.5× the longest distractor; keep answer index ~2-3 per letter per block; pt/en share the same correctIndex; never ship absurd distractors ('e-mail ao processador').
- **correctIndex é LEI ao reescrever opções**: ao trocar os TEXTOS das opções (equilibrar tamanhos), o payload substitui em ORDEM de array e o `correctIndex` fica; a opção correta reescrita PRECISA cair exatamente no índice que o `kyc_qview.py` imprime (`ci=N`). Ler o `ci` de cada questão e montar a lista com a correta naquela posição; NUNCA 'correta primeiro'. Verificação obrigatória: o `kyc_qfix.py` imprime '--- CORRETA APLICADA (confira o sentido!) ---' e o `kyc_qcheck.py <bloco> "<qi>:<frag>"` confere o índice. Bater o olho no print antes de commitar pegou ~20 trocas numa única madrugada.
- **Tirar travessões de IA (—)**: transformar só PROSA; preservar `Etapa N —`/`Step N —` (o `ArticleBody.svelte` faz strip por regex), `Campo N — X` (canônico), intervalos em en-dash e créditos de mídia. Pares de travessão viram parênteses SÓ quando o miolo tem vírgula E não contém parênteses próprios E não cruza fim de frase (`[.!?]\s` no meio = não parear; pareamento errado gera parêntese sem fechar). Depois: scan de `((`, `, ,`, ` —,`. Em arquivos TS de UI, aplicar só DENTRO de literais entre aspas — regex de linha inteira colapsa indentação e quebra `split(/[\s—–:|]+/)`.
- **Imagens novas**: regra de ZERO pessoas é estrita e custa buscas — folha de contato + visão antes de inserir; Commons devolve URL ORIGINAL com `?utm_...` quando o arquivo é menor que o pedido: `.split('?')[0]` sempre; `kyc_img_search.py` / `kyc_img_insert.py` / `kyc_sheet.py` (em `bot/kyc-editor/tools/` do repo) fazem busca PD, inserção por etapa bilingue e folha de contato.
- **Media gates**: YouTube = oEmbed (title+author must match); every new URL = HTTP 200 with browser UA before commit.
- Search file names with a filename/file-glob search, not a content grep — content search for a route name returns nothing and wastes a round-trip.
- Keep structural fields identical across locales; checklist/progress logic often indexes by position, so a reordered or dropped item breaks the other language silently.
- Confirm prerender path shape before asserting output is missing — adapter-static emits `route.html` files, and a wrong `ls` looks like a failed render.
- Proofread long prose for cross-language contamination before committing — PT drafts leak English words and EN drafts leak PT word order; re-read each locale in full (or grep for the other language's function words) because typecheck and tests never catch it.
- After a whole-file rewrite, check the file boundaries (stray closing tags, duplicated headers) — the rewrite path that produced the bulk content is exactly where a leftover lands.
- Treat Commons `HTTP 429` as transient rate-limit, not a dead source: wait, shrink the batch, sleep between calls, retry — the recheck returns 200.
- Read attached screenshots before acting — handwritten annotations on them are the requirement and override any guess about which control or page is meant.
- When the user reports no visible change and source plus bundle check out, debug the serving path before the code: which dev/preview process and port they are actually viewing, whether the build is stale, browser cache (hard refresh). Rebuilding identical code changes nothing they can see.
