# Handoff — vídeos de aula (para o agente do desktop)

> Leia junto com `docs/video-aulas.md` e `AGENTS.md`.
> Atualização 2026-12-15: os **32 trailers de campo** (~45s cada, 5 cenas,
> narração Zonos3 Thiago) estão prontos e integrados no topo de `/campo/[id]`
> via `FieldTrailer.svelte` + `src/lib/fieldVideos.ts`; fonte em
> `~/Videos/kyc-aula/campos/source/`, MP4/SRT/VTT em
> `~/Videos/kyc-aula/campos/out/` e cópia local em `static/videos/campos/`
> (fora do git). O próximo lote é: 7 intros de Parte, 20–30 explicadores de
> bloco e narração EN.
>
> **Escopo deste handoff:** a série de vídeos documentais do Know Your CS.
> O site/currículo não muda nesta tarefa; não regenerate `data/curriculum.*.json`
> nem mexa em `bot/kyc-editor/` sem pedido explícito do dono.

## 1. Objetivo

Produzir uma **série documental curta sobre ciência da computação** para o
Know Your CS: episódios que dão overview e desejo antes da leitura, no espírito
“Netflix sobre computação” — motion graphics + narração + footage de arquivo +
overlays. **Não** são screencasts do site nem aulas expositivas longas.

O primeiro piloto é o **trailer do Campo 1 — Contar e calcular** (60–90s):
o censo de 1890, Hollerith, a passagem da conta manual para a máquina. O
formato já foi validado com a demo “Por que computar?” (1min55).

## 2. Decisões já tomadas

- **Formato:** documental, 16:9 1080p30; narração conduz; sem talking head;
  texto mínimo; identidade visual do site (papel quente, ink, âmbar; Fraunces +
  Inter + IBM Plex Mono). Legenda/transcrição obrigatórias.
- **Voz recomendada:** **Zonos3-Mini com a voz Thiago** (masculina, code
  `pt_br` no runtime, Apache 2.0, ~3,3 GB, runtime C++/ggml com Vulkan/CPU).
  Foi a que melhor combinou naturalidade, licença e facilidade no 6800 XT.
- **Alternativas:** **VoxCPM2** (2B, Apache 2.0, 48 kHz, VoiceDesign/clonagem;
  ~8 GB, exige PyTorch/ROCm 6.4 ou ZLUDA no Windows) e **Chatterbox pt-BR**
  (MIT, 0,5B, ~3,2 GB; exige referência masculina limpa). **Qwen3-TTS está
  descartado** para pt-BR: o português sai com sotaque de Portugal.
- **Placement (proposta, validar com o dono antes de implementar UI):**
  1 trailer por **campo** (32 vídeos, 60–90s) no topo de `/campo/[id]`, com
  poster + play; link discreto no primeiro bloco. 7 intros de Parte só como
  “temporada”. Explicadores de bloco apenas em ~20–30 blocos flagship.
- **Vídeo não conta como “visto”** e **não trava o quiz**. O texto continua
  canônico; o vídeo é orientação.
- **Footage:** só PD/CC claro, com crédito e `creditUrl`; nada de cortes de
  Netflix/BBC/WGBH. NASA é PD (creditar); Prelinger é por item; CHM e SRI
  exigem permissão escrita; Internet Archive/Wikimedia são por item. Detalhes
  em `docs/video-aulas.md` §5.
- **Sem retratos de pessoas** em `figures`/imagens (regra do projeto); usar
  objetos, diagramas e footage de época.

## 3. O que já está pronto

- Demo **“Por que computar?”** (1min55, 8 cenas, 1920×1080/30) renderizada:
  `~/Videos/kyc-aula/kyc-aula-por-que-computar.mp4` + `.srt` +
  `transcript.md`.
- Fonte editável HyperFrames da demo: `~/Videos/kyc-aula/source` (HTML/SVG/GSAP,
  `tts.py`, assets). A narração da demo é **Edge antiga**; ela serve de
  referência de formato, não de voz final.
- Página de teste de vozes: `http://127.0.0.1:8098/vozes-3/` (local) e
  `~/Videos/kyc-aula/vozes-3/`. Amostras: Zonos3 Thiago, VoxCPM2 clone/design,
  Chatterbox pt-BR.
- Pesquisa de footage/licenças e ideias por Parte: `docs/video-aulas.md`.
- Build/teste do Zonos3 nesta máquina (sem GPU) em
  `/tmp/opencode/hf-lesson/ZONOS3-Mini`; no desktop, refaça o build com Vulkan.
  No CPU desta máquina: 12,7s de áudio em ~5,4s.

## 4. O que NÃO está no git

Binários e mídia ficam fora do repo, por regra:

- `~/Videos/kyc-aula/` — MP4, SRT, transcript, poster, amostras de voz.
- `~/Videos/kyc-aula/source/` — projeto HyperFrames da demo.
- `~/Videos/kyc-aula/vozes-3/` — WAVs/MP3s e página de vozes.
- Build do Zonos3, GGUFs e modelos: fora do repo (cache/HF).
- `bot/kyc-editor/.env`, `state.db`, chaves: **nunca** vão para o git.

O que **está** no git: `docs/video-aulas.md`, `docs/handoff-video-aulas.md`
(este arquivo), `AGENTS.md` e o código do site.

## 5. O que fazer no desktop (6800 XT)

### 5.1 Puxar o estado

```bash
cd <raiz-do-repo>
git pull
git log --oneline -3   # deve conter 925381d ou mais novo
```

O desktop pode usar Orca normalmente; o repo é o mesmo
`github.com/mefelosc/know-your-cs` (privado).

### 5.2 Construir o Zonos3 com Vulkan

A 6800 XT é RDNA2 (`gfx1030`), 16 GB. O runtime C++/ggml com **Vulkan** evita
o ROCm 7.x (que largou `gfx1030`). Instale Vulkan SDK/headers e Rust.

```bash
git clone --recurse-submodules https://github.com/Zyphra/ZONOS3-Mini.git
cd ZONOS3-Mini/servers/ggml

cmake -B build-vulkan -DGGML_VULKAN=ON -DCMAKE_BUILD_TYPE=Release
cmake --build build-vulkan -j

hf download Zyphra/ZONOS3-Mini \
  gguf/backbone-ptq.gguf gguf/zac-keep2.gguf gguf/spk-encoder.gguf \
  --local-dir .
hf download Zyphra/ZONOS3-Mini --include 'gguf/voices/*' --local-dir .
```

No Windows, use `build-vulkan\zonos3-cli.exe` e o Vulkan SDK; no Linux, o
binário é `build-vulkan/zonos3-cli`.

### 5.3 Gerar a narração

Uma cena = um WAV. Não gere um arquivo gigante; o HyperFrames mede cada
segmento com `ffprobe`.

```bash
./build-vulkan/zonos3-cli gguf/backbone-ptq.gguf --gpu \
  --tts "Em mil oitocentos e noventa, contar a população..." \
  audio/01-gancho.wav \
  --speaker-embedding gguf/voices/Portuguese/Thiago_pt_M_1.embedding.npy \
  --seed 7
```

Regras de ouro:

- **Escreva números por extenso** no roteiro (“mil oitocentos e noventa”).
- WAV cru, 44,1 kHz mono; não normalize nem corte na origem.
- `--seed 7` para reprodutibilidade; se uma cena sair estranha, tente outro
  seed e guarde o escolhido no manifest.
- Se o dono rejeitar o Thiago, não troque de voz por conta própria: teste
  VoxCPM2 (clone/design) ou Chatterbox com referência limpa e mostre as
  amostras antes de escalar.

### 5.4 Estrutura do projeto do piloto

```text
~/Videos/kyc-aula/campo-01/
  audio/
    01-gancho.wav
    02-censo.wav
    03-hollerith.wav
    ...
  manifest.json
  footage.json
  source/            # projeto HyperFrames (HTML/SVG/GSAP)
  out/               # MP4, SRT, transcript, poster
```

`manifest.json` mínimo:

```json
{
  "project": "campo-01",
  "voice": "zonos3-thiago",
  "seed": 7,
  "sampleRate": 44100,
  "segments": [
    { "id": "01-gancho", "text": "...", "file": "audio/01-gancho.wav", "duration": 8.4 }
  ]
}
```

Meça `duration` com `ffprobe`; o texto do manifest é a fonte do SRT/transcript.

### 5.5 Montar e renderizar

- Copie a estrutura da demo em `~/Videos/kyc-aula/source` como template.
- 1 cena HyperFrames por segmento; o áudio entra com `data-start`/`duration`.
- `npx hyperframes check` (0 erros) → `npx hyperframes render` →
  `ffmpeg -crf 22` para entrega.
- Gerar `.srt` + `transcript.md`; conferir créditos e licenças.
- **Vídeo final não entra no git**; vai para `~/Videos/kyc-aula/campo-01/out/`.

## 6. Conteúdo e footage

- O verbete é a fonte de verdade; o vídeo pode enriquecer com fatos
  verificáveis, mas **nunca inventar** URL, data, número, citação ou clipe.
- Registrar cada clipe em `footage.json` com `id`, `src`, `license`, `credit`,
  `creditUrl`, `start`, `end`, `aspect`, `status`, `note`.
- Só usar `clear` (PD/CC0) ou `license` (CC BY/BY-SA); `permission` só depois
  do ok escrito; `avoid` para documentário proprietário.
- Credit roll no vídeo + descrição; guardar comprovante da licença.
- Não usar footage de documentário protegido, mesmo “só um trechinho”.

## 7. Segurança (GitGuardian)

O GitGuardian acusou 3 tipos de “segredo” em commits antigos. **São falsos
positivos didáticos**, não credenciais reais:

- `POSTGRES_PASSWORD: app` e `postgresql://app:app@db:5432/app` no exemplo de
  Docker Compose;
- `{"usuario":"ana","senha":"segredo"}` no exemplo de `curl` de autenticação;
- `senha123` no laboratório de hash;
- `sk-live-9f2b41c7` / `sk-live-abc123456` no bloco de code review (token
  propositalmente falso para ensinar `HARDCODED_SECRET`).

**Não rotacione nada e não reescreva histórico por causa disso.** No
GitGuardian, marcar como falso positivo/ignorado com a nota “exemplo didático;
não é credencial real”. Se um dia limpar os exemplos, trocar por
`${POSTGRES_PASSWORD}`, `<senha>` e `EXEMPLO_DE_TOKEN`, e adicionar
`.gitleaks.toml`; isso é cosmético e deve ser um commit separado.

## 8. Estado do repositório

- `master` em `925381d`, sincronizado com `origin/master`.
- `925381d` contém `AGENTS.md` e `docs/video-aulas.md` da rodada 3 de vozes.
- Há mudanças **não commitadas** em `bot/kyc-editor/` e
  `.opencode/opencode.json` nesta máquina. Elas não fazem parte deste handoff e
  não devem ser commitadas às cegas; se o desktop precisar delas, o dono avisa.

## 10. Atualização 2026-12-27 — Revisão integral dos 32 trailers

Na revisão integral do atlas (2026-12-27), todos os **32 roteiros** em
`~/Videos/kyc-aula/campos/source/scripts.json` e todas as **160 cenas HyperFrames**
(`~/Videos/kyc-aula/campos/source/<campo>/compositions/scene-*.html`) foram
atualizados fora do git, e o player do site (`FieldTrailer.svelte` +
`src/lib/fieldVideos.ts`) foi modernizado:

- **Tipografia alinhada ao site:** `Fraunces + Inter` substituídos por
  `Instrument Serif + Plus Jakarta Sans + IBM Plex Mono` em todas as 5 cenas.
- **Princípios de Mayer aplicados à cena `scene-ai.html`:** substituído o
  parágrafo estático de 15,3 s (violação de redundância/ritmo) por **3 beats
  visuais sequenciais** (`01 · Cenário 2026`, `02 · O que permanece`,
  `03 · O que você confere`) sincronizados ao longo da duração da cena com trilho
  âmbar animado.
- **Roteiros corrigidos (0 travessões, 393 blocos exatos):**
  - 5 números de campo atualizados após reordenação monotônica: `c10` (18→15),
    `c8` (19→16), `c5` (15→17), `c6` (16→18), `c7` (17→19).
  - 7 blocos iniciais atualizados: `logica-e-informacao`, `c1`,
    `programa-armazenado`, `c6`, `c7`, `c10`, `c9`.
  - Títulos truncados eliminados: `mapa-do-predio` (*"Panorama e Panorama"* →
    três paradas distintas), `c-e-unix` (*"C e C em 2026"* → *"C: ponteiros e
    memória"*), `assembly-montador` (*"Comece por Assembly"* → *"Assembly: falar
    a língua da CPU"*).
  - Parte de `controle-versao` corrigida (4→2) e contagens pós-P1 atualizadas
    (`c9`: 18, `c13`: 21, `c18`: 11, `c17`: 10).
- **Player do site (`FieldTrailer.svelte`):** movido abaixo do CTA principal em
  `/campo/[id]`, com **capítulos clicáveis** (timestamps reais de
  `projects_timings.json`), **velocidade (`1× / 1.25× / 1.5×`)**, **legendas
  bilíngues PT + EN** (`static/videos/campos/*.en.vtt`), **transcrição bilíngue**
  e **briefing editorial de fallback** quando o MP4 não está hospedado.

### Fila exata de re-render no desktop (6800 XT + Zonos3 Vulkan) — atualizada após a revisão profunda (2026-12-27)

- **Concluído nesta máquina (2026-12-27):**
  - **18 arquivos `.woff2` locais** (`Instrument Serif`, `Plus Jakarta Sans`, `IBM Plex Mono`) baixados em `~/Videos/kyc-aula/campos/shared-fonts/` + `fonts.css` — eliminando 100% dos fetches externos de fontes em tempo de renderização.
  - **Todas as 32 composições HyperFrames** (`~/Videos/kyc-aula/campos/source/<campo>/`) atualizadas com `@font-face` local, prefixo `Campo N — ` limpo nos títulos de cena, piso tipográfico `>= 28px`, 0 `first_frame_empty`, 0 `line_unread`, paradas de `scene-map` alinhadas ao `audio.json` narrado e `scene-ai` em 3 beats Mayer (`npx hyperframes@0.10.41 check --json` = **0 erros / 0 avisos** em `layout`, `contrast`, `craft` e `audio`).
  - **20/20 trailers com voz já sincronizada re-renderizados em 1080p 30fps (CRF 16)** e copiados para `~/Videos/kyc-aula/campos/out/*.mp4` e `static/videos/campos/*.mp4` (fora do git), verificados quadro a quadro: `aprender-a-aprender`, `contar-e-calcular`, `eletricidade-ao-chip`, `logica-digital`, `primeira-geracao`, `bancada`, `controle-versao`, `c2`, `c3`, `c12`, `c14`, `c11`, `c16`, `embarcados-iot`, `c13`, `c18`, `c17`, `mobile`, `computacao-quantica` e `c15`.
- **Resta apenas no desktop (6800 XT + Zonos3 Vulkan) — 12 campos com roteiro de fala alterado (`needsAudioSync: true`):**
  - `logica-e-informacao`, `c1`, `mapa-do-predio`, `programa-armazenado`, `assembly-montador`, `c-e-unix`, `c10`, `c8`, `c5`, `c6`, `c7`, `c9`.
  - Gerar apenas os novos MP3s de voz Thiago a partir de `scripts.json`, rodar `npx hyperframes@0.10.41 render` (as composições HyperFrames já estão prontas com `shared-fonts/` e 3 beats), atualizar `projects_timings.json`, copiar `.mp4`/`.vtt` para `static/videos/campos/` e limpar `needsAudioSync` em `src/lib/fieldVideos.ts`.

