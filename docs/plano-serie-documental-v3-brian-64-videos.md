# Plano Mestre v3 — Série Documental dos 32 Campos (64 Vídeos PT-BR + EN · Voz Brian Multilingual)

> Plano aprovado pelo dono em 2026-12-28 após validação da **Demo v3 do Campo 00** (`campo-00-demo-v3.mp4`).
> Toda a execução é orquestrada com workers **DeepSeek 4.1 (`opencode-go/deepseek-v4.1-flash`)** e 100% retomável em caso de pausa.

---

## 1. Padrão oficial aprovado (inegociável em todos os 64 vídeos)

- **Voz oficial (PT-BR e EN):** **Microsoft Neural `en-US-BrianMultilingualNeural`** (`--rate="-2%"`, **sem** `--pitch`), via `uvx edge-tts` (custo **R$ 0,00**, sem limite diário de cota, 6 cenas individuais exatas por vídeo — zero risco de corte no meio de frase).
  - Normalização de voz: `-16 LUFS` / `-1.5 dBTP`, 44,1 kHz mono, aparando **somente** silêncio externo (`areverse` nas pontas).
  - Mix final verificado por `ebur128`: alvo `-14 a -13 LUFS`, pico real `<= -1.0 dBTP`.
- **Estilo visual:** **Estilo A — *Arquivo Vivo (Museu & Cinema)*** (`1920×1080`, `30 fps`, H.264 CRF 20 `+faststart`, AAC 192 kbps).
  - Tratamento fílmico aplicado via `hyperframes media-treatment` (nunca filtro CSS).
  - **Zero texto saindo de caixa ou encostando em borda/linha:** cada um dos 64 projetos deve passar `hyperframes check --json` com **0 erros e 0 avisos** em `lint`, `layout`, `contrast`, `craft` e `audio` antes do render.
  - **Cena 3 sob medida:** Campo 00 usa o gráfico animado bespoke da **Curva de Ebbinghaus × Revisão Espaçada** aprovado na Demo v3; nos demais 31 campos, os diagramas técnicos usam caixa inferior ampla (`874px`), `fit_font` conservador (`ratio=0.65`, margem interna mínima `32px`) e verificação automática pré-build + inspeção visual em folha de contato pós-render.
- **Acervo 100% aderente ao que o narrador fala naquele segundo:**
  - **Proibido** mostrar rig genérica de RAM ou técnico de colete laranja quando o texto fala de **IA / 2026** → usar os clipes reais verificados de **servidores NVIDIA Grace Hopper multi-GPU de IA** (`ai-nvidia-gpus-1.mp4` e `ai-nvidia-gpus-2.mp4`, CC BY 3.0 Charbax / Computex 2023) ou clipes HD específicos do campo (quântica IBM, rover autônomo em Marte, VR lab NASA, rede global SCaN, CERN White Rabbit).
  - **Campo 00 (`aprender-a-aprender`)** usa o acervo real aprovado na Demo v3: *Library of Congress* (PD), *Library Organization* 1951 (PD), *How to Study* 1946 (PD), *Zettelkasten* (CC BY 4.0), *Why Study Science?* 1955 (PD), turma de desenho mecânico 1899 (PD) e os 2 clipes NVIDIA Grace Hopper.
  - **Créditos legais completos na Cena 6 e em `src/lib/fieldVideos.ts`:** todos os 5 clipes e 4 fotos usados em cada campo recebem atribuição real (autor + licença PD / CC BY / CC BY-SA) + `Narração: Microsoft Neural (Brian Multilingual)`.

---

## 2. Onde os arquivos vivem

- **Versionados no git:**
  - `docs/plano-serie-documental-v3-brian-64-videos.md` (este plano)
  - `data/footage-v2.json` (catálogo atualizado com os 29 + 5 novos clipes verificados e licenças reais)
  - `data/video-scripts-v2.json` (64 roteiros PT/EN, mapeamentos de clipes atualizados sem RAM genérica em IA, títulos curtos <= 46 chars)
  - `tools/video_serie/gen_audio_brian.py` (gerador retomável dos 64 áudios com `en-US-BrianMultilingualNeural`)
  - `tools/video_serie/build_projects.py` (montagem HyperFrames com diagrama Ebbinghaus bespoke no Campo 00 + zero-overflow nos 32 campos + `media-treatment` + `hyperframes check`)
  - `tools/video_serie/render_batch.py`, `tools/video_serie/sync_site.py`, `tools/video_serie/status.py`
  - `src/lib/fieldVideos.ts` (catálogo bilíngue sincronizado com os 64 MP4s/VTTs, capítulos PT/EN, transcrições PT/EN e créditos reais)
- **Fora do git (mídia pesada):**
  - `~/Videos/kyc-aula/serie-v2/footage/{raw,clips,sheets,img}/`
  - `~/Videos/kyc-aula/serie-v2/audio/<campo>-<lang>/` (`01-gancho.wav`..`06-fecho.wav`, `timings.json`, `captions.vtt`)
  - `~/Videos/kyc-aula/serie-v2/source/<campo>-<lang>/` (projetos HyperFrames checados)
  - `~/Videos/kyc-aula/serie-v2/out/<campo>[.en].{mp4,vtt}` (64 MP4s + 64 VTTs finais)
  - `~/Videos/kyc-aula/serie-v2/qa/shard-{1..4}.jpg` (folhas de revisão visual de `scene-03` e `scene-05` de todos os 32 campos)
  - Espelho local para `vite dev` em `static/videos/campos/` (gitignored e excluído de `build/` quando `VITE_KYC_VIDEO_BASE` está vazio).

---

## 3. Orquestração em ondas com DeepSeek 4.1 (`opencode-go/deepseek-v4.1-flash`)

### Etapa 0 — Atualização da fábrica e validação piloto (1 worker DeepSeek 4.1)
- Integrar os 5 novos clipes + 3 fotos da Demo v3 em `data/footage-v2.json` e `data/video-scripts-v2.json`.
- Substituir `clip-nasa-blades` nos slots de IA (`v5a`/`v5b`) pelos clipes reais NVIDIA Grace Hopper (`ai-nvidia-gpus-1` / `ai-nvidia-gpus-2`).
- Criar `tools/video_serie/gen_audio_brian.py` e atualizar `build_projects.py` (arquétipo `ebbinghaus` para Campo 00 + margem conservadora nos demais + `voiceCredit` Brian Multilingual) e `sync_site.py`.
- Validar de ponta a ponta em `aprender-a-aprender` (PT+EN), `c18` (PT) e `computacao-quantica` (PT): `hyperframes check` **0 erros / 0 avisos** nas 5 categorias.

### Etapa 1 — Geração paralela dos 64 áudios Brian + 64 projetos validados (4 workers DeepSeek 4.1 em paralelo)
| Worker | Campos | Vídeos | Entregável |
|---|---|---|---|
| **W1** | Campos `00–07` (`aprender-a-aprender` … `programa-armazenado`) | 16 (8 PT + 8 EN) | 16 pastas `audio/` + 16 projetos `checked.ok` |
| **W2** | Campos `08–15` (`assembly-montador` … `c10`) | 16 (8 PT + 8 EN) | 16 pastas `audio/` + 16 projetos `checked.ok` |
| **W3** | Campos `16–23` (`c8` … `c11`) | 16 (8 PT + 8 EN) | 16 pastas `audio/` + 16 projetos `checked.ok` |
| **W4** | Campos `24–31` (`c16` … `c15`) | 16 (8 PT + 8 EN) | 16 pastas `audio/` + 16 projetos `checked.ok` |

### Etapa 2 — Renderização 1080p em 2 ondas controladas de 2 workers (sem saturar os 8 núcleos / GPU)
- **Onda R1 (2 workers paralelos):** **R1A** renderiza Campos `00–07` (16 MP4s) + gera folha QA `qa/shard-1.jpg`; **R1B** renderiza Campos `08–15` (16 MP4s) + gera folha QA `qa/shard-2.jpg`.
- **Onda R2 (2 workers paralelos):** **R2A** renderiza Campos `16–23` (16 MP4s) + gera folha QA `qa/shard-3.jpg`; **R2B** renderiza Campos `24–31` (16 MP4s) + gera folha QA `qa/shard-4.jpg`.
- Cada worker mede loudness (`ebur128`) e confirma duração/codec/faststart de cada MP4 gerado.

### Etapa 3 — Revisão final do coordenador (visual + auditiva + integração ao site)
1. Inspeção visual das 4 folhas QA (`qa/shard-1..4.jpg` cobrindo `scene-03` e `scene-05` dos 32 campos) — corrigir e re-renderizar qualquer frame que apresente texto apertado, corte ruim ou imagem fora de contexto.
2. Audição por amostragem (PT-BR e EN) nos MP4s finais renderizados.
3. Rodar `python3 tools/video_serie/sync_site.py` atualizando `src/lib/fieldVideos.ts` (64/64 trilhas v2) e `static/videos/campos/`.
4. Rodar `npm run check && npm test -- --run && npm run build`, atualizar a página de revisão local `http://127.0.0.1:8099/` com galeria dos 64 vídeos prontos, commitar e entregar o resumo final.

---

## 4. Retomada rápida (se qualquer etapa pausar)

```bash
python3 tools/video_serie/status.py
python3 tools/video_serie/gen_audio_brian.py
python3 tools/video_serie/build_projects.py
python3 tools/video_serie/render_batch.py
python3 tools/video_serie/sync_site.py
```
