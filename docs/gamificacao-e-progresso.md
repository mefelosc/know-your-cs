# Gamificação, progresso e save (plano)

Decisões do dono em 16/09, que este plano respeita:

1. **Dispositivos:** PC, ThinkPad e celular. Tudo tem de funcionar nos três.
2. **Sem backend.** Se precisar de algo além do navegador, o projeto pode ser baixado e rodado local (Docker ou `npm run dev`), nunca com serviço na nuvem.
3. **Para mim e para compartilhar.** Simplicidade primeiro: quem baixar tem de entender sozinho, sem manual e sem conta.
4. **Streak como está.**

## 1. O que já existe (não recomeçar daqui)

| Peça | Chave no navegador | Arquivo |
|---|---|---|
| Progresso: melhor nota por bloco, autochecagem, recursos vistos, tentativas | `kyc-progress-v2` | `src/lib/progress.ts` |
| Revisão espaçada (3 dias, dobra no acerto, volta no erro) | `kyc-review-v1` | `src/lib/review.ts` |
| XP, níveis, badges, streak, com antifraude | `kyc-gamification-v1` | `src/lib/gamification.ts` |
| Marcos já celebrados (não repete animação) | `kyc-celebrated-v1` | `src/lib/celebration.ts` |
| Profundidade escolhida (essencial/completo) | `kyc-level` | `src/lib/depth.ts` |
| Idioma e tema | `kyc-lang`, `kyc-theme` | `src/lib/i18n.ts`, `src/app.html` |

Regras já decididas e que continuam valendo: sem moeda, loja, ranking social, loot box, vidas ou timer; cadeado só em sequência (campo e bloco), com a válvula do **parcial** (80% após 3 tentativas); XP não farmável (visto paga uma vez, autochecagem paga uma vez).

## 2. O buraco: o progresso morre com a origem

`localStorage` é por navegador **e por origem**. Na prática, hoje:

- PC e ThinkPad têm progressos separados.
- Celular é um terceiro progresso.
- Limpar dados do navegador apaga tudo.
- Trocar a porta do dev (5173 para 4173 no `preview`) **já cria um progresso novo**, porque a origem muda.

Sem backend, a resposta é um **arquivo de save**, como jogo de PC:

**Exportar** gera `kyc-save-2026-09-16.json` com os seis blocos de estado, mais `{ schema: 1, exportedAt, app: 'know-your-cs' }`.
**Importar** oferece duas portas: **mesclar** (padrão) ou **substituir**.

Semântica do merge, decidida campo a campo (mesclar nunca deve piorar o save):

- `quizBest`: maior nota por bloco.
- `viewed`, `badges`, `cleanFirstTry`, `blocksCompletedAt`: união (o carimbo de conclusão fica com a data mais antiga).
- `tries`, `quizAttempts`, `xp`: soma, com XP limitado pelo teto de cada bloco para não farmar na importação.
- `streak`, `lastActiveDay`: o mais recente.
- `review.due`: a entrada com maior `intervalDays` (a mais consolidada); `intervalDays` nunca diminui no merge.
- `level`, `lang`, `theme`: vence o arquivo importado (é preferência, não conquista).

O arquivo é JSON indentado e legível, com slugs de bloco como chave, então também dá para versionar no git e resolver conflito à mão.

## 3. Segundo passo, só se doer: modo servidor local

Quem roda com `npm run dev` ou Docker ganha, opcionalmente, uma pasta de save (volume): o servidorzinho local lê e grava `save.json` no disco, e a pasta pode ficar no Dropbox, no OneDrive ou num repositório git. Continua sem nuvem, sem conta e sem serviço: a sincronização é o próprio arquivo.

Ordem: **exportar/importar primeiro** (funciona até abrindo o HTML no navegador), pasta local depois, e só se o uso real pedir.

## 4. Ritmo: por que 287 blocos entedia, e o que resolve

O problema não é falta de XP. É **escala** (287 blocos de 15 a 25 minutos dão 80 a 120 horas) e **fila invisível** (o app não diz o que fazer hoje). O que muda o jogo:

- **Home vira "Hoje"**: "12 min: 4 revisões vencidas + 1 bloco novo do c5", com um botão que entra numa sessão guiada e termina com celebração.
- **Revisão espaçada como fluxo principal**, não como extra. O motor existe; falta a vitrine.
- **Intercalar campos** na revisão (misturar c2 com c12): mais difícil e por isso mais eficaz.
- **Revisão por conceito**, não só por bloco: são 1.700 termos no banco, granularidade fina é onde a memória fixa.
- **Celebração rara e merecida** (campo fechado, sequência limpa), não a cada clique.

O que **não** fazer, e o porquê: XP por marcar visto (premia passar o olho), streak que pune (o de hoje quebra no primeiro dia perdido e desmotiva), e cadeado apertado (a válvula do parcial já resolve isso e deve ficar).

## 5. Fases

| Fase | Entrega | Depende de |
|---|---|---|
| F1 | Exportar/importar save com merge + página `/progresso` (números por campo, XP, badges, revisões vencendo, reset com confirmação) | nada |
| F2 | Home "Hoje": fila do dia, estimativa de tempo, sessão guiada | F1 |
| F3 | Revisão por conceito (termos), modo prova e "explique com suas palavras" | F2 |
| F4 | Sabor: mapa da jornada, som e animação de marco | F2 |

Celular entra na F1 como requisito (testar em viewport pequeno e deixar "adicionar à tela inicial" funcionando como PWA); `localStorage` é suficiente para o volume atual, IndexedDB só se o save passar de ~1 MB (hoje fica na casa das centenas de KB).
