# Handoff para o Desktop — Série Documental v4 (64 Vídeos · Google Gemini TTS `Alnilam`)

> Data: `2026-12-28`
> Motivo: o dono rejeitou a série v3 (`Brian Multilingual`, roteiros parecidos com aberturas datadas, clipe de IA reciclado no fim de 31/32 vídeos e diagrama único repetido) e pediu para **planejar aqui e executar 100% no desktop** (hardware superior para Whisper, HyperFrames e `ffmpeg`).

---

## 1. Estado exato enviado para `origin/master`

| Item | Status | Detalhe |
|---|---|---|
| Correções da auditoria swarm (`2f7acd03`) | ✅ Publicado | PWA/SW, SSR home, quiz/revisão, runners JS/Python/SQL, reatividade, docs |
| Série v3 anterior (`8c62c388`) | ⚠️ Rejeitada pelo dono | Mantida apenas como histórico/fallback até a v4 ficar pronta |
| Plano mestre v4 | ✅ Pronto | `docs/plano-serie-documental-v4-google-tts-64-videos.md` (mapa criativo único dos 32 campos) |
| Linter anti-genérico v4 | ✅ Pronto | `tools/video_serie/lint_scripts_v4.py` (`py_compile` OK) |
| Extrator Google TTS v4 + `--split` | ✅ Pronto | `tools/video_serie/gen_audio_v4.mjs` (`node --check` OK, autocontido, 5 modelos) |
| Roteiros v4 (`data/video-scripts-v4.json`) | ⏳ **0/32** | A criar no desktop |
| Áudios v4 (`data/video-v4/audio/*.flac`) | ⏳ **0/64** | **Cota da API Gemini 100% intacta** (nenhuma chamada feita neste notebook) |
| Vídeos v4 (`~/Videos/kyc-aula/serie-v4/out/`) | ⏳ **0/64** | A renderizar no desktop |

> [!NOTE]
> Os 5 arquivos modificados e 1 arquivo não rastreado em `bot/kyc-editor/` já existiam antes desta tarefa e foram deixados intactos (não entraram no commit).

---

## 2. Preparação no Desktop

```bash
git pull origin master
npm install
```

1. **Recriar `.env.local` (gitignored, nunca commitar):**
   ```env
   GEMINI_API_KEY=sua_chave_aqui
   ```
2. **Conferir ferramentas instaladas:**
   ```bash
   node -v        # >= 20
   python3 --version
   ffmpeg -version | head -n 1
   ffprobe -version | head -n 1
   which hyperframes || true
   python3 -c "import faster_whisper; print('faster-whisper OK')" 2>/dev/null || which whisper-cli || echo "opcional: instalar faster-whisper ou whisper-cli para corte exato"
   ```
3. **Conferir sintaxe dos scripts v4:**
   ```bash
   node --check tools/video_serie/gen_audio_v4.mjs
   python3 -m py_compile tools/video_serie/lint_scripts_v4.py
   ```

---

## 3. Ordem exata de execução no Desktop

### Fase 1 — Escrever os 32 roteiros únicos (PT-BR + EN) e travar no linter
- Seguir integralmente a tabela da seção 3 de `docs/plano-serie-documental-v4-google-tts-64-videos.md` (32 `hookType`, 32 `diagramArchetype`, `closingTheme` e `footagePlan` distintos).
- Ler os blocos reais de cada campo em `data/curriculum.pt.json` e `data/curriculum.en.json` para que toda afirmação seja fiel ao atlas.
- Gerar `data/video-scripts-v4.json` (copiando os metadados exatos `num`, `id`, `part`, `namePt`, `nameEn`, `firstBlockId`, `firstBlockPt`, `firstBlockEn` de `data/video-scripts-v2.json`).
- **Portão obrigatório:**
  ```bash
  python3 tools/video_serie/lint_scripts_v4.py
  # precisa imprimir: PASS 32/32 | ...
  ```

### Fase 2 — Extrair o máximo possível de áudios Google Gemini TTS (`Alnilam`)
- **Piloto obrigatório de 1 vídeo antes de gastar a cota inteira:**
  ```bash
  node tools/video_serie/gen_audio_v4.mjs --fields aprender-a-aprender --lang pt --limit 1
  ```
  Ouvir `data/video-v4/audio/aprender-a-aprender-pt.flac` e confirmar: voz `Alnilam` natural em PT-BR, boa pronúncia de nomes e termos técnicos em inglês, zero vazamento de instrução e todas as 6 cenas completas.
- **Extração em lote (1 chamada por vídeo, rotação automática pelos 5 modelos, PT `00..31` primeiro e depois EN `00..31`):**
  ```bash
  node tools/video_serie/gen_audio_v4.mjs --limit 64
  ```
  - O script pula automaticamente o que já tiver `.flac` + `.meta.json` com `scriptSha256` válido.
  - Salva `data/video-v4/audio/manifest.json` a cada arquivo concluído.
  - Se bater a cota diária de todos os 5 modelos (`gemini-3.8-flash-tts`, `gemini-3.8-flash-lite-tts`, `gemini-3.1-flash-tts-preview`, `gemini-2.5-flash-preview-tts`, `gemini-2.5-pro-preview-tts`), para com código `0` e lista os pendentes. Basta rodar o mesmo comando após a renovação diária até fechar `64/64`.
  - Se o extrator rotacionar para um segundo modelo (ex.: `gemini-3.8-flash-lite-tts` ou `gemini-2.5-flash-preview-tts`), ouvir 1 amostra desse modelo para garantir timbre consistente.

### Fase 3 — Fatiar os `.flac` em 6 cenas WAV + legendas VTT (100% offline)
```bash
node tools/video_serie/gen_audio_v4.mjs --split
```
- Gera `~/Videos/kyc-aula/serie-v4/audio/<campo>-<lang>/{01-gancho..06-fecho}.wav` (`-16 LUFS`, 44,1 kHz mono), `timings.json` e `captions.vtt`.
- Usa automaticamente `faster-whisper` → `whisper-cli` (com `WHISPER_MODEL`) → `hyperframes transcribe` → fallback `ffmpeg silencedetect`.

### Fase 4 — Curadoria e download de filmagens exclusivas por campo
- Criar `data/footage-v4.json` e `tools/video_serie/fetch_footage_v4.py` seguindo o `footagePlan` de cada campo em `data/video-scripts-v4.json`.
- **Regras duras:** domínio público ou CC BY / CC BY-SA com atribuição real; **proibido** usar `ai-nvidia-gpus` ou cenas de IA fora de `c13` e `c18`; máximo de reuso de 2 campos fortemente relacionados por clipe; conferir recortes em contact sheets.

### Fase 5 — Projetos HyperFrames sob medida (10+ motores de Cena 3)
- Criar `tools/video_serie/build_projects_v4.py` implementando motores animados distintos para os `diagramArchetype` (em vez de um único diagrama de 2 colunas reciclado), tratamento fílmico via `hyperframes media-treatment` e créditos completos na Cena 6 (`Google Gemini TTS (Alnilam)` + licenças PD/CC).
- Exigir `hyperframes check --json` com **0 erros e 0 avisos** em `lint`, `layout`, `contrast`, `craft` e `audio` para os 64 projetos.

### Fase 6 — Render paralelo 1080p, QA, sincronização e publicação
- Renderizar os 64 MP4s (`1920×1080`, `30 fps`, H.264 CRF 20 `+faststart`, AAC 192k, `-14` a `-13 LUFS`, pico `<= -1.0 dBTP`) aproveitando os núcleos/GPU do desktop em `~/Videos/kyc-aula/serie-v4/out/`.
- Gerar 4 folhas QA cobrindo `scene-03` e `scene-05` dos 32 campos + audição por amostragem PT/EN.
- Atualizar `src/lib/fieldVideos.ts` via `sync_site.py` (apontando para v4 e `voiceCredit` `Google Gemini TTS (Alnilam)`), rodar:
  ```bash
  npm run check && npm test -- --run && npm run build
  ```
- Subir os 64 MP4s/VTTs de `~/Videos/kyc-aula/serie-v4/out/` para o bucket (ex.: Cloudflare R2) e configurar `VITE_KYC_VIDEO_BASE` no deploy estático.

---

## 4. Prompt pronto para colar no agente do desktop

```text
Leia AGENTS.md, docs/plano-serie-documental-v4-google-tts-64-videos.md e docs/handoff-desktop-v4-videos.md.

Estou continuando a série documental v4 dos 32 campos (64 vídeos PT-BR + EN) aqui no meu desktop. A v3 (Brian Multilingual) foi rejeitada por roteiros repetitivos ("Em 19XX..."), clipe de IA reciclado no final de 31/32 vídeos, diagrama único repetido e pronúncia fraca em PT-BR.

O linter (tools/video_serie/lint_scripts_v4.py) e o extrator autocontido de áudio Google Gemini TTS com voz Alnilam (tools/video_serie/gen_audio_v4.mjs) já estão prontos e 0/32 roteiros, 0/64 áudios foram gerados ainda (a cota da API está intacta).

Execute na ordem do handoff:
1. Primeiro confira .env.local (GEMINI_API_KEY, nunca imprima a chave), node, python3, ffmpeg, ffprobe, whisper e hyperframes.
2. Escreva todos os 32 roteiros únicos e envolventes (PT-BR + EN) em data/video-scripts-v4.json seguindo exatamente a tabela da seção 3 do plano v4 e lendo os blocos reais em data/curriculum.{pt,en}.json. Rode python3 tools/video_serie/lint_scripts_v4.py até passar PASS 32/32.
3. Faça o piloto de 1 áudio (aprender-a-aprender PT) com node tools/video_serie/gen_audio_v4.mjs --fields aprender-a-aprender --lang pt --limit 1 e confira qualidade/pronúncia antes de disparar o lote completo (--limit 64) para extrair o máximo possível da cota diária dos 5 modelos Gemini TTS.
4. Depois fatiar com --split, montar data/footage-v4.json exclusivo (sem IA fora de c13/c18), construir build_projects_v4.py com motores de Cena 3 distintos e check 0e/0w, renderizar os 64 MP4s 1080p em paralelo, gerar as 4 folhas QA, sincronizar src/lib/fieldVideos.ts e validar check/test/build.
```
