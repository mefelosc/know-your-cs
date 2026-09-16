# Revisão de estrutura — 16/09/2026: categorias de um assunto só

## A regra

Cada **trilha** de um campo (`TRILHAS`, em `src/lib/trilhas.ts`) tem **um assunto**.
Uma progressão do mesmo tema cabe na mesma trilha (o exemplo do dono: *história do
git → introdução ao git → uso no dia a dia → git avançado*). O que não cabe é
empilhar temas sem relação no mesmo grupo, que foi a reclamação que originou a
revisão ("vários blocos que não têm relação com um ao outro juntos no mesmo grupo").

O contrato antigo continua valendo: `FIELDS[].blockIds` é a **ordem plana** que
governa cadeado, progresso e a lei P1–P8 do `tools/lint_requires.py`. A trilha não
muda hierarquia nenhuma; ela só diz como a ordem se lê.

## Como refatorar um campo (ferramenta)

1. Desenhe o spec: `{campo: [{id, pt:{name,tagline}, en:{name,tagline}, blocks:[ids]}]}`.
   Todo bloco do campo tem de aparecer exatamente uma vez.
2. **Antes de aplicar**, extraia as arestas internas do campo de `data/requires.json`
   (pai → filho, restritas aos blocos do campo) e confira que a ordem nova continua
   topológica. Violação de P4 ("X requer Y, que vem depois no mesmo campo") se
   resolve reordenando, nunca afrouxando a lei.
3. `python3 bot/kyc-editor/tools/kyc_field_sync.py spec.json` reescreve, de uma vez:
   a ordem dos blocos em `data/curriculum.{pt,en}.json`, a lista `blockIds` em
   `src/lib/fields.ts` e a seção do campo em `src/lib/trilhas.ts`.
4. `bash bot/kyc-editor/tools/kyc_apply_field.sh spec.json "refactor(cN): …"` aplica
   um campo, roda os gates (`lint_requires`, `lint_articles_v3`, `npm test`,
   `svelte-check`, `npm run build`) e só então commita e faz push. Um campo por commit.
5. O `git add` do runner é **escopado** de propósito: com subagents trabalhando no
   mesmo repo, `git add -A` varre para dentro do commit os artefatos em produção deles.

## Estado em 16/09 (o que foi feito)

Os 17 campos (c0 a c15, incluindo o subcampo c4b) foram refatorados por assunto:
190 trilhas no total, um tema por trilha. Exemplos: o c4 saiu de 5 trilhas mistas
("Montar o computador" juntava HDL, amostragem, clock, hardware/software e CPU)
para 9 categorias limpas; o c5 trocou uma trilha de 8 temas misturados ("I/O,
arquivos e shell") por 13 categorias; o c13 (IA) ficou com 30 categorias; o c15,
que não tinha trilha nenhuma, ganhou 5.

## Pendência de documentação

A mesma regra deveria entrar no `AGENTS.md` (seção "Conteúdo bilíngue"), mas o
arquivo é protegido: o write pede consentimento explícito do dono. Texto sugerido,
para colar quando ele aprovar:

> **Categorias de um assunto só (decisão do dono, 16/09/2026)**: cada trilha de um
> campo tem UM assunto; uma progressão do mesmo tema cabe junta, temas sem relação
> não. `FIELDS[].blockIds` continua a ordem plana (lei P4–P8). Refatoração via
> `bot/kyc-editor/tools/kyc_field_sync.py` + `kyc_apply_field.sh`; antes de aplicar,
> conferir a ordem contra as arestas internas de `data/requires.json`.
