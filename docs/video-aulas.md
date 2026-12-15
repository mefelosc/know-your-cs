# Vídeos de aula — contexto, decisões e plano (2026-12-13)

> Documento de retomada. Se você abriu uma conversa nova: leia isto e o
> `AGENTS.md` antes de produzir. O objetivo é uma **série documental sobre
> ciência da computação**, com episódios curtos que dão overview e desejo antes
> da leitura — não screencasts do site.
>
> **Handoff rápido para o agente do desktop:** `docs/handoff-video-aulas.md`
> (objetivo, estado, comandos do Zonos3/Vulkan, contrato de áudio, footage e
> falso positivo do GitGuardian).

## 1. O que já foi validado

- Demo de aula animada **“Por que computar?”** (1min55, 1920×1080/30, 5,1 MB):
  `~/Videos/kyc-aula/kyc-aula-por-que-computar.mp4` + `.srt` + `transcript.md`.
- Fonte editável (HyperFrames) em `~/Videos/kyc-aula/source`: 8 cenas HTML/SVG/GSAP,
  narração Edge TTS, trilha ambiente e SFX gerados localmente, imagem de 1890 em
  domínio público (Scientific American, Wikimedia Commons).
- Receita: `npx hyperframes check` → `npx hyperframes render` → `ffmpeg -crf 22`.
  Render local: ~1 min por 1min55. Check: **0 erros de contrato**.
- Pipeline da demo: roteiro em segmentos → TTS → `ffprobe` mede cada segmento →
  1 cena por segmento → render → SRT/transcript.
- O HyperFrames também aceita `<video>`/`<audio>` com `data-start`/`duration` e
  overlays — ou seja, o mesmo projeto serve para **editar footage real** com
  texto animado por cima, como um documentário.

## 2. Teste de vozes — rodada 3 (2026-12-13)

Página: **http://127.0.0.1:8098/vozes-3/**
Arquivos: `~/Videos/kyc-aula/vozes-3/` e `/tmp/opencode/hf-lesson/voices3/`.
Rodada 2 (histórico): `http://127.0.0.1:8098/vozes-2/`.

Kokoro, Edge e Piper foram **descartados pelo dono** (timbre sintético). Depois
de ouvir a rodada 2, o dono também rejeitou o **Qwen3-TTS** — o português saiu
com sotaque de **Portugal**, não do Brasil — e achou o **Chatterbox** “estranho”.
O pedido agora é explícito: **voz masculina, pt-BR**, para uso no desktop com
**RX 6800 XT (16 GB, gfx1030)**.

### 2.1 O que a rodada 3 mostrou

| Voz | Modelo | Licença | Tamanho / runtime | Resultado |
| --- | --- | --- | --- | --- |
| Zonos3-Mini · **Thiago** | Zonos3-Mini 886M (100M ativos) | Apache 2.0 | ~3,3 GB; C++/ggml com **Vulkan/CPU** | **melhor plug and play**; voz masculina portuguesa embutida; 12,5s, transcrição perfeita |
| VoxCPM2 · clone de Thiago | VoxCPM2 2B | Apache 2.0 | ~8 GB; PyTorch/ROCm | 48 kHz; timbre muito próximo da referência; 11,4s, transcrição perfeita (números por extenso) |
| VoxCPM2 · voz desenhada | VoxCPM2 2B | Apache 2.0 | ~8 GB; PyTorch/ROCm | timbre novo por descrição (“narrador brasileiro, 48 anos, grave, documentário”); 9,8s |
| Chatterbox pt-BR · clone de Thiago | Chatterbox Multilingual pt-BR 0.5B | MIT | ~3,2 GB; PyTorch/ROCm | 15,4s, transcrição perfeita com referência limpa; melhora muito em relação às referências sintéticas |
| Chatterbox pt-BR · ref. literária | idem | MIT | idem | 11,8s; ainda tropeçou em “levava”/“resultado” — referência de leitura literária não é ideal para narração |

Arquivos de teste: `voices2/zonos3-thiago.wav`,
`voices2/voxcpm2-clone-thiago-num.wav`, `voices2/voxcpm2-masc-doc-num.wav`,
`voices2/chatterbox-thiago.wav`, `voices2/chatterbox-ptbr-felipe.wav`.

### 2.2 Leitura

- **Zonos3-Mini** é o melhor encaixe para o desktop do dono: os pesos são
  **Apache 2.0**, o modelo tem code `pt_br` explícito (`docs/languages.md` e
  `registries/languages.json`), vem com **27 vozes padrão** — incluindo o
  masculino **Thiago** (`gguf/voices/Portuguese/Thiago_pt_M_1.*`) — e o runtime
  C++/ggml roda em **Vulkan** ou CPU, sem CUDA/ROCm. Na máquina de teste (sem
  GPU), 12,7s de áudio saíram em ~5,4s de CPU. No 6800 XT, o caminho é
  `cmake -DGGML_VULKAN=ON` + `zonos3-cli --speaker-embedding .../Thiago_pt_M_1.embedding.npy`.
- **VoxCPM2** é a melhor qualidade/liberdade: 2B, Apache 2.0, 30 idiomas, 48 kHz,
  VoiceDesign e clonagem. O português tem WER 1,48% no relatório; com números
  escritos por extenso a transcrição fica perfeita. Pede PyTorch/ROCm (ou ZLUDA
  no Windows); ~8 GB cabem nos 16 GB da 6800 XT. Não tem code `pt_br` separado —
  testar o sotaque com uma referência BR antes de escalar.
- **Chatterbox pt-BR** continua relevante pelo **MIT** e pelo tamanho (0,5B,
  ~3,2 GB), mas é sensível à referência: com Dora/Alex (sintéticas) ficou
  estranho; com uma referência masculina limpa e neutra, a transcrição ficou
  perfeita. Foi aposentado em 2026 (arquivo MIT, sem manutenção) e não tem voz
  masculina pt-BR embutida.
- **Qwen3-TTS** fica de fora para pt-BR: o demo só oferece “Portuguese” e o
  resultado tem sotaque de Portugal. Mesmo com clonagem, o prior do modelo
  empurra para pt-PT; não vale o esforço.
- **Descartados por licença**: XTTS-v2 (pesos não comerciais), OpenAudio/Fish
  S1-mini e S2-Pro/Drama 3 (CC BY-NC / Fish Audio Research License), OmniVoice
  (pesos CC BY-NC; ótimo pt-BR, mas não para projeto que pode virar receita),
  F5-TTS (pesos não comerciais).

### 2.3 Recomendação

Para o atlas, começar com **Zonos3-Mini + Thiago**: voz masculina em pt-BR
pronta, Apache 2.0, runtime Vulkan/CPU que funciona na 6800 XT sem a dor do
ROCm 7.x (que largou `gfx1030`), e velocidade de sobra para trailers de 60–90s.
Se o timbre do Thiago não convencer, o próximo teste é **VoxCPM2** com uma
referência masculina BR (48 kHz, voz desenhada) — e, se a prioridade for MIT e
clonar uma voz específica, **Chatterbox pt-BR** com referência limpa.

**Regras práticas aprendidas:**

- A qualidade da **referência** decide o Chatterbox. 10–20s, voz neutra, sem
  música, sem reverb, mesmo idioma; referência literária/marcada piora.
- Escrever **números por extenso** no roteiro (“mil oitocentos e noventa”) evita
  o erro de normalização do VoxCPM2 e melhora a transcrição de todos.
- Não clonar voz de terceiro sem consentimento; para uma voz exclusiva, gravar a
  voz do próprio dono ou usar uma voz padrão licenciada do pacote.
- Saída do Chatterbox leva marca-d’água **PerTh**; o Zonos3 não. Se o vídeo for
  publicado, a marca é inaudível, mas existe.

## 3. Onde os vídeos entram (trailers de campo implementados em 2026-12-15)

A unidade natural é o **campo**, não o bloco. A primeira série está **pronta**:

- **1 trailer por campo (32 vídeos, ~44–52s)** no topo da página do campo
  (`/campo/[id]`), com poster + play (nunca autoplay), legenda `.vtt` e
  transcrição recolhida. Cada trailer tem 5 cenas: gancho, a frase do campo,
  três paradas, “2026 · IA hoje” e o fecho com o primeiro bloco.
- **Voz:** Zonos3-Mini, voz Thiago (pt-BR). **Imagem:** capa do campo,
  creditada na tela e na transcrição.
- **Dados:** `src/lib/fieldVideos.ts` (gerado com `src`, `captions`, `duration`,
  `transcript`). **Componente:** `FieldTrailer.svelte`, renderizado logo depois
  do cabeçalho do campo, inclusive em campo travado (é prévia).
- **Arquivos:** MP4/VTT/SRT em `~/Videos/kyc-aula/campos/out/`; fonte
  HyperFrames por campo em `~/Videos/kyc-aula/campos/source/<id>/`; cópia local
  servida em `static/videos/campos/` (**fora do git**). Para publicar, trocar a
  base `/videos/campos/` em `fieldVideos.ts` por CDN/YouTube ou subir os MP4s.
- **Ainda proposto:** link curto no primeiro bloco (“Ver o trailer do campo”),
  **7 intros de Parte** como abertura de temporada, **20–30 explicadores de
  bloco** (30–60s) em conceitos emblemáticos e narração em inglês. O vídeo
  **não conta como recurso visto** e **não trava o quiz**; o texto continua
  canônico.

Se o dono preferir “um por Parte”, a série fica em 7 episódios mais longos
(2–4 min) e os campos usam um cartão “Saiba mais neste episódio”. A decisão
muda o custo (7 vs. 32 roteiros) e a granularidade do overview.

## 4. Formato documental (a referência “Netflix sobre CC”)

- Cold open de 10–20s com **footage de arquivo** (PD/CC) + narração; lower
  thirds com ano/local; mapas e diagramas animados; capítulos discretos.
- Sem talking head. A narração conduz; a tela mostra o artefato, o diagrama e o
  texto mínimo.
- Identidade do site: papel quente/ink/âmbar, Fraunces + Inter + Plex Mono;
  não virar template de YouTube.
- Som: narração, trilha ambiente, SFX de ações visíveis (cartão, transistor,
  tecla, relé); nada de música épica genérica.
- 16:9 1080p30 como master; cortes 9:16 para social depois (mesma cena, outro
  enquadramento).
- Legenda/transcrição obrigatórias; `prefers-reduced-motion` no player.

## 5. “Agent reach” / pesquisa de conteúdo e footage

O verbete é a fonte de verdade. O agente pode **enriquecer** com fatos e footage
verificáveis, mas nunca inventar URL, data, número, citação ou clipe.

### 5.1 O que a pesquisa de licenças mostrou (2026-12-13)

- **NASA:** footage é domínio público; creditar “NASA”. Cuidado com pessoas
  reconhecíveis (direito de imagem) e não sugerir endosso. Ex.: Apollo 11 16 mm,
  Mission Control, Apollo Guidance Computer.
- **Prelinger Archives:** **não** é tudo domínio público. Cada item tem (ou não)
  uma licença CC na página de detalhe; muitos são PD/CC, outros são orphan works.
  Creditar “Internet Archive / Prelinger Archives”; alta resolução comercial via
  Getty.
- **Computer History Museum (CHM):** o site proíbe uso comercial sem permissão
  escrita; o dataset OPENCHM é CC0, mas **imagens/vídeos não estão incluídos**.
  Para footage/oral history, pedir licença a `research@computerhistory.org`.
- **“Mother of All Demos” (Engelbart, 1968):** o footage é da **SRI
  International**; pedir permissão via SRI Press Relations. Está no Internet
  Archive, mas isso não o torna livre.
- **Internet Archive:** a licença varia por item; checar “Usage/Rights” em cada
  detalhe. Não assumir PD pela coleção.
- **Wikimedia Commons:** licença por arquivo (PD, CC0, CC BY, CC BY-SA); checar
  e creditar.
- **Cortes de documentários (Netflix/BBC/WGBH):** são obras protegidas. **Não
  ripai**; usar como referência de ritmo/estrutura ou licenciar. “Fair use” não
  é base segura para um produto público.
- **Vendor footage** (IBM, Intel, NVIDIA, Google, Apple): quase sempre
  proprietário; pedir licença ou usar diagramas/arte própria.

### 5.2 Ideias emblemáticas por Parte (verificar licença antes)

- **Parte 0 — antes da máquina:** Vannevar Bush e o memex (1945), ábaco,
  Babbage/Lovelace, Hollerith e o censo de 1890. Footage: gravuras PD,
  Library of Congress; foto do Difference Engine (Science Museum Group, CC BY).
- **Parte 0 — aprender:** Engelbart 1968 (SRI, licença), PARC Alto/Smalltalk
  (CHM, permissão), Seymour Papert/Logo (MIT archives), “As We May Think”.
- **Parte 1 — o chip:** transistor Bell Labs (1947), Fairchild, Intel 4004,
  Colossus/Zuse, EDSAC/Manchester Baby. NASA e arquivos militares são PD;
  Bell/IBM/Intel exigem licença ou arte própria.
- **Parte 2 — a primeira geração:** Grace Hopper (fotos US Navy PD?), IBM 704,
  FORTRAN, COBOL, PDP-11/Unix (CHM, permissão), teletype e cartões perfurados.
- **Parte 3 — algoritmos/teoria:** Dijkstra, Knuth, Turing, Gödel; sorting
  dances/Sound of Sorting (checar CC), B-tree/grafo animados por nós.
- **Parte 4 — sistemas/redes/bancos:** ARPANET IMP, Cerf/Kahn, Codd/System R,
  Multics/Unix, Xerox Alto, Ethernet; mapas de cabos submarinos (CC/vendor).
- **Parte 5 — web/cloud/engenharia:** Berners-Lee no CERN (fotos CC), Mosaic,
  Google data center (licença Google), Apollo AGC (NASA PD), containers/K8s
  (CNCF/vendor).
- **Parte 6 — fronteira:** Dartmouth 1956, Perceptron Mark I, AlexNet, AlphaGo
  (DeepMind), ChatGPT (OpenAI press), NVIDIA/ray tracing (vendor), Apple/Android
  (vendor), IBM/Google quantum (vendor).
- **Pessoas:** evitar retratos sem licença; preferir fotos PD/CC, áudio de
  arquivo licenciado ou reconstrução gráfica. Não sugerir endosso.

### 5.3 Formatos de episódio (para não virar slideshow)

- **Biografia de um objeto:** um cartão perfurado, um transistor, um disco, um
  cabo submarino atravessa o campo.
- **Antes/depois:** a conta à mão × a máquina; o erro que aparece mais rápido.
- **A falha:** Apollo 1201/1202, Therac-25, Ariane 5, outage — sempre com fonte.
- **O lugar:** Bell Labs, PARC, Bletchley, CERN, data center.
- **A pessoa:** Hopper e o nanossegundo, Hamilton e o Apollo, Engelbart e o demo.
- **O diagrama:** pacote, B-tree, pilha de rede, atenção do transformer.
- **O som:** relé, fita, modem, teclado, válvula — som próprio ou PD; dá textura
  sem footage.
- **O arquivo:** manchete, anúncio, manual, catálogo; PD/CC.

### 5.4 Pipeline de pesquisa (obrigatório)

1. Buscar em Wikimedia/IA/NASA/LoC/CHM/Prelinger por tema.
2. Abrir o item e ler **Usage/Rights**; classificar:
   `clear` (PD/CC0), `license` (CC BY/BY-SA), `permission` (CHM/SRI/vendor),
   `avoid` (documentário proprietário).
3. Registrar em `data/footage.json`: `id`, `src`, `license`, `credit`,
   `creditUrl`, `start`, `end`, `aspect`, `status`, `note`.
4. Só escrever a cena com `clear`/`license`; `permission` só depois do ok.
5. Credit roll no vídeo + descrição; guardar o comprovante da licença.

## 6. Pipeline de produção

1. **Roteiro em segmentos** (1 segmento = 1 cena; 30–90s).
2. **TTS** (voz escolhida), medir durações com `ffprobe`.
3. **Cenas HyperFrames** (HTML/SVG/GSAP), com o texto e o footage já verificados.
4. `hyperframes check` (0 erros de contrato) e `render`.
5. `ffmpeg -crf 22` para entrega; gerar `.srt` e `transcript.md`.
6. Publicar: YouTube não listado (ou CDN) — **MP4 não entra no git**.
7. Embutir com poster, play, transcrição e créditos; fora da contagem de vistos.

## 7. Dados/UI (implementado em 2026-12-15)

- `src/lib/fieldVideos.ts` — 32 entradas com `src` (`/videos/campos/<id>.mp4`),
  `captions` (`/videos/campos/<id>.vtt`), `duration` e `transcript`; gerado a
  partir de `~/Videos/kyc-aula/campos/source/{scripts.json,projects_timings.json}`.
- `FieldTrailer.svelte` — player nativo com poster da capa do campo, faixa de
  legenda `.vtt`, transcrição recolhida e crédito; no topo de `/campo/[id]`,
  depois do cabeçalho e antes do próximo passo (aparece também em campo travado).
- **Vídeos fora do git:** `static/videos/` entrou no `.gitignore`; os MP4s
  finais ficam em `~/Videos/kyc-aula/campos/out/` e a cópia local em
  `static/videos/campos/`. O build estático copia a cópia local.
- **i18n:** narração e legendas em pt-BR; na página em inglês o player aparece
  com o aviso “This trailer is narrated in Portuguese” e a transcrição é
  identificada como portuguesa. Narração EN fica para a próxima rodada.
- **Pendente:** link curto no primeiro bloco, card “Assista” nos blocos
  flagship, intros de Parte e explicadores de bloco.

## 8. Próximos passos (ordem)

1. Assistir aos 32 trailers em `/campo/[id]` e ajustar tom/duração se preciso
   (roteiros em `~/Videos/kyc-aula/campos/source/scripts.json`; render em
   `npx hyperframes render --quality looks`).
2. Adicionar o link curto “Ver o trailer do campo” no primeiro bloco.
3. Decidir e produzir as 7 intros de Parte (2–4 min) e os 20–30 explicadores
   de bloco (30–60s), agora com footage PD/CC verificado e `footage.json`.
4. Avaliar narração em inglês (mesmo roteiro, voz EN do Zonos3) e publicação
   dos MP4s em CDN/YouTube não listado.

## 9. Prompt para a próxima conversa

> Leia `docs/video-aulas.md` e o `AGENTS.md`. Os 32 trailers de campo já estão
> no topo de `/campo/[id]` (voz Zonos3 Thiago). Quero o próximo lote:
> **[1 intro de Parte / explicador de bloco]** em formato documental, com
> footage PD/CC verificado, `footage.json`, legenda e transcrição. Mostre o
> roteiro antes de renderizar.

## 10. Referências no repo

- Pipeline resumido: `AGENTS.md` § “Vídeos de aula”.
- Demo: `~/Videos/kyc-aula/` (MP4, SRT, transcript, source, vozes).
- Trailers de campo: `~/Videos/kyc-aula/campos/out/`,
  `~/Videos/kyc-aula/campos/source/` e cópia local em `static/videos/campos/`.
- Site: `npm run dev` em `http://127.0.0.1:5173`; vídeos servidos em
  `/videos/campos/` (ou `http://127.0.0.1:8098/` para as amostras de voz).
