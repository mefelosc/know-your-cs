# Relatório — maratona 14/09 (estrutura, trilhas, mídia e recomendados)

**Janela desta rodada:** 14/09 07:48 → 08:15 (commits) · **baseline:** `2f9b6ae~1` → **HEAD** `37962eb` + docs
**Autorização do dono:** *"pode fazer mudanças estruturais grandes… pode criar novos blocos, tirar se
não for bom o bastante… layout estilo netflix… relatório final ao terminar, tempo que quiser."*

---

## 1. O que mudou no produto

### 1.1 Trilhas dentro dos campos (a "forma melhor" pedida)

Cada um dos **17 campos** agora tem **trilhas** — agrupamentos didáticos **na ordem plana** do
campo, sem tocar no contrato que governa cadeado, progresso e a lei de pré-requisitos
(`FIELDS[].blockIds` continua mandando em tudo).

- **Código novo:** `src/lib/trilhas.ts` (dados + funções puras: `fieldTrilhas`,
  `fieldTrilhasProgress`, `trilhaScore`, `trilhaOf`) e `src/lib/trilhas.test.ts` (6 testes:
  cobertura, ordem, unicidade de ids, `trilhaOf` para os 273 blocos, progresso).
- **C0 na ordem combinada:** *O mapa da máquina* (7 blocos de história) → *Método e oficina*
  (3) → *Fundamentos de entrada* (6). Era fila única de 16 assuntos misturados.
- **C13 (IA), 45 blocos:** 8 trilhas (mapa, panorama, LLMs na prática, ML clássico, GPU,
  NLP, LLM em produção, capstones). **C5 (SO), 27:** 5 trilhas. E assim nos 17.

### 1.2 Página do campo em estilo catálogo (a surpresa visual)

`src/lib/components/TrilhaRail.svelte` (novo) + página do campo reescrita: **uma fileira por
trilha**, com nome, tagline, contagem e **barra de progresso da trilha**, selo **Continue** no
próximo bloco ("sua vez"), arrasto com **inércia** (componente `dragscroll` já existente),
setas, navegação por teclado, **fade nas bordas** e **entrada escalonada** por trilha
(`.rail-in` em `app.css`), tudo respeitando `prefers-reduced-motion`.
O **bloco** ganhou a trilha na manchete (`Trilha Memória virtual · blocos 3/10`) e na Ficha.

### 1.3 Campo 0 e o erro que você apontou

- **Sputnik/ARPANET (corrigido):** a imagem estava na Etapa 6 com legenda que prometia uma
  conexão que o texto não fazia. Agora **texto e legenda contam a mesma história**
  (Sputnik 1957 → ARPA 1958 → Arpanet 1969 → Web 1989), commit `2f9b6ae`.
- **6 "vídeos" do C0 que eram páginas** (curso em vídeo, Cloudflare, Neps, suporte do Google,
  busca avançada, doc do GitHub) → **vídeo real, verificado por oEmbed** (título + autor).

---

## 2. Achados sistêmicos (e o que fiz com eles)

| Achado | Números | Ação |
|---|---|---|
| **"Vídeos" que são páginas web** (docs, cursos, visualizadores) | **98 de 410 PT (24%)** e **120 de 410 EN** | Troca por vídeo real verificado, campo a campo: **C0 (12), C1–C3 (24)**; **restam 182 slots** na fila |
| **Imagens repetidas entre blocos** | **7 pares** | 5 removidas do bloco onde eram redundantes; 1 trocada por imagem nova PD (central telefônica manual em `distribuidos`); 1 exceção declarada: o **diagrama de CDN** fica nos dois blocos porque o texto de `caching-estrategias` o cita |
| **Legenda desamarrada do texto** (classe Sputnik) | 1 caso confirmado | corrigido; a varredura por similaridade automática é ruidosa (195 falsos positivos em 389) → a revisão continua **por bloco, à mão**, com a régua "imagem, legenda e parágrafo falam do mesmo objeto" |
| **Leituras com HTTP não-200** | 1 (Britannica devolve 403 a bots) | mantida: é bloqueio de rede/bot, não link morto (mesmo precedente documentado no repo) |

**Travas do próprio repo que guiaram a correção** (todas verdes no fim): todo bloco precisa de
≥1 vídeo com URL válida; nenhuma URL de recurso pode repetir entre blocos; leitura não pode ser
o livro; e o embed do artigo nunca pode repetir um vídeo da lista Aprofunde-se.

### 2.1 O rótulo do card agora segue o host (correção de engenharia, `3e423e7`)

Em vez de reescrever 218 itens à mão, a raiz do problema foi resolvida no código: **`isYoutubeUrl()`
em `src/lib/media.ts`** decide, e a página do bloco **reclassifica o item no ato de renderizar**
(uma página que mora na lista de vídeos aparece como *website*, com favicon e sem o selo ▶). O
índice `idx` **não muda** — as chaves de "vistos" do progresso do usuário continuam válidas.
Efeito: a coluna **Vídeos** só mostra YouTube verificado; docs, cursos e visualizadores
(VisuAlgo, Sound of Sorting, Cloudflare, Khan, MIT OCW, nand2tetris…) aparecem em **Websites**,
com o valor deles preservado. O FAQ passou a mostrar os números reais:
PT **326 vídeos / 568 websites / 273 livros**; EN **306 / 584 / 273**.
Coberto por `src/lib/media.test.ts` (5 testes).

---

## 3. Documento novo: `docs/revisao-estrutura-14.md`

Traz a auditoria completa contra a **régua tripla que você escolheu, verificada na fonte**:
OSSU (Intro → Core → Advanced → Final Project, alinhado ao CS2013), **roadmap.sh CS** (PDF
oficial baixado em 14/09) e **ACM CS2023** (as 17 knowledge areas, do site oficial).

Resumo do veredicto: **14 das 17 áreas ACM estão cobertas**; faltam/pareiam:
**GIT (gráficos) ausente**, **HCI parcial** (1 bloco), **SPD parcial** (só web),
**MSF parcial** (sem a base "do zero"), **SF parcial** (falta "como o computador liga"),
**SEP parcial** (ética é 1 bloco), mais 5 tópicos pequenos do roadmap.sh
(endianness, caches LRU/LFU, bitwise, views/procedures, PACELC).
Prioridades propostas: **P0** blocos de *Matemática do zero* e *Computação gráfica*;
**P1** HCI, plataformas (mobile/embarcados/jogos), sistemas fundamentals.

---

## 4. Fila para a próxima rodada (ordem)

1. **Criar os blocos P0** (1 bloco = 1 commit verde, com capa Commons PD, verbete pt/en,
   quiz 10q parelho, vídeo PT/EN verificado e leituras vivas):
   *Matemática do zero* (números/operações, frações e porcentagem, álgebra básica, funções e
   gráficos, notação) e *Computação gráfica* (rasterização, pipeline 3D, ray tracing,
   shaders, animação).
2. **Trocar "vídeos"-página por vídeo real onde a página é fraca** (o rótulo já está certo desde
   `3e423e7`: página vira *website*). Continuar por curadoria **manual** campo a campo
   (c4, c4b, c5, c6, c7, c8, c9, c10, c11, c12, c13, c14, c15), com busca assistida por `yt-dlp`
   e prova por oEmbed; um campo por commit.
3. **Varredura de amarração de imagem** bloco a bloco (a régua do Sputnik), começando pelos
   blocos que ainda não passaram por revisão.
4. **C14 "Aplicadas" → "Aplicações e plataformas"** quando os blocos SPD existirem.

---

## 5. Como verificar (tudo verde no HEAD)

```bash
npm test            # 125 testes, 16 arquivos
npm run check       # svelte-check: 0 erros, 0 avisos
npm run build       # adapter-static ok
python3 tools/lint_requires.py      # 273 blocos e 17 campos seguem P1–P8
python3 tools/lint_articles_v3.py   # v3=273 dívida=0 falhas=0
npm run preview -- --port 4173      # /campo/c0 mostra as 3 trilhas; /bloco/two-pointers mostra o vídeo novo
```

**Commits desta rodada:** `2f9b6ae` (Sputnik) · `b44f289` (trilhas + catálogo) ·
`7f78f3c` (dedup de imagens) · `792afe3` (doc de estrutura) · `da78e8a` + `811d21f`
(recomendados C0) · `37962eb` (recomendados C1–C3).
