# Plano Mestre v4 — Série Documental Personalizada dos 32 Campos (64 Vídeos PT-BR + EN · Google Gemini TTS `Alnilam`)

> Plano criado em 2026-12-28 a pedido do dono após rejeição da série v3 (Brian Multilingual).
> Objetivo: **zero trabalho genérico**, 32 episódios verdadeiramente únicos e envolventes, voz **Google Gemini TTS (`Alnilam`)** e **100% da execução realizada no desktop** (hardware melhor para Whisper, HyperFrames e `ffmpeg`). Nenhum roteiro v4, nenhum áudio v4 e nenhum render v4 foi executado neste notebook — a cota da API do Google foi preservada intacta para o desktop.

---

## 1. Por que a v3 foi rejeitada e substituída

Na revisão local de `2026-12-28`, o dono identificou quatro falhas estruturais na série v3 (`8c62c388`):

1. **Roteiros repetitivos e pouco envolventes:** 8 campos abriam com fórmulas datadas (*"Em mil oitocentos/novecentos..."*) e vários outros caíam em *"Antes de existir..."* ou *"Nos primeiros..."*, com tom enciclopédico frio e fechos padronizados (*"Este é o Campo N..."*).
2. **Encerramento reciclado em quase todos os vídeos:** o clipe `ai-nvidia-gpus-2` aparecia no slot 5 em **31 dos 32 campos** e `ai-nvidia-gpus-1` em **21 dos 32 campos**, forçando *"na era da inteligência artificial"* mesmo em temas como redes, compiladores, bancos de dados ou contadores mecânicos.
3. **Diagrama visual único repetido:** 31 dos 32 campos reciclavam o mesmo layout de 2 caixas na Cena 3 (`build_generic_scene03`), em vez de diagramas animados específicos para o mecanismo ensinado.
4. **Voz PT-BR com pronúncia fraca:** `en-US-BrianMultilingualNeural` errava nomes próprios e termos técnicos em inglês em português (e oscilava entonação em frases curtas).

A v3 permanece apenas como histórico técnico no git até que a v4 conclua a renderização e rode `sync_site.py`. **Nenhum vídeo v4 deve copiar o template de roteiro ou o final reciclado da v3.**

---

## 2. Os 4 padrões inegociáveis da v4

1. **Voz oficial: Google Gemini TTS `Alnilam`**
   - Extração em **1 chamada por vídeo** (6 cenas separadas por pausa de parágrafo) usando rotação automática pelos **5 modelos Gemini TTS disponíveis na chave**:
     1. `gemini-3.8-flash-tts` (API `/v1beta/interactions` + `speech_metadata` nativo)
     2. `gemini-3.8-flash-lite-tts` (idem)
     3. `gemini-3.1-flash-tts-preview` (API `:generateContent` + fallback `/v1beta/interactions`, PCM → WAV)
     4. `gemini-2.5-flash-preview-tts` (API `:generateContent`, PCM → WAV)
     5. `gemini-2.5-pro-preview-tts` (API `:generateContent`, PCM → WAV)
   - Armazenamento lossless compacto em **FLAC 24 kHz mono** (`data/video-v4/audio/<campo>-<lang>.flac`, ~1,2–2,2 MB cada) versionado no git para sincronizar com o desktop sem perda de qualidade.
   - Prioridade de extração: **PT-BR (`00..31`) primeiro**, depois **EN (`00..31`)**.
   - **Nunca** misturar prompt em inglês no texto narrado pelos modelos antigos e **nunca** commitar `.env.local` / `GEMINI_API_KEY`.

2. **Roteiros 100% únicos e verificados por linter (`data/video-scripts-v4.json`)**
   - Cada campo tem **gancho narrativo próprio (`hookType`)**, **mecanismo visual próprio (`diagramArchetype`)**, **fecho contextual próprio (`closingTheme`)** e **plano de filmagens específico (`footagePlan`)**.
   - Validado por `tools/video_serie/lint_scripts_v4.py` com saída `PASS 32/32` obrigatória:
     - **Proibido** abrir Cena 1 com *"Em mil..."*, *"Em 19XX"*, *"Antes de existir..."*, *"Nos primeiros..."*, *"No início/começo/fim dos anos..."*, *"Durante décadas..."*, *"Por milênios..."* (e equivalentes EN).
     - **Proibido** mencionar *"era da inteligência artificial"*, *"servidores de IA"*, *"age of artificial intelligence"*, *"AI servers"*, *"ai-nvidia-gpus"*, *"Grace Hopper"* ou *"2026 ·"* na Cena 5 ou no `footagePlan` fora de **`c13` (IA)** e **`c18` (GPU e paralelismo)**.
     - **Proibido** dois campos adjacentes repetirem `hookType` ou `diagramArchetype`.
     - **Proibido** dois campos compartilharem as mesmas 4 primeiras palavras normalizadas em Cena 1, Cena 2 ou Cena 5 (PT e EN separados).
     - **Fecho variado:** no máximo 3/32 campos podem abrir Cena 6 com *"Este é o Campo"* / *"This is Field"*; todos devem citar o nome do campo e o título exato do primeiro bloco (`firstBlockPt` / `firstBlockEn`).
     - **TTS limpo:** `135–205` palavras totais por idioma (`14–50` por cena), zero travessões (`—`) na narração, zero URLs/HTML/Markdown/slugs crus com hífen.

3. **Visuais sob medida e acervo específico (etapa do desktop)**
   - Pelo menos **10 motores gráficos distintos** de Cena 3 (em vez de uma única caixa de 2 colunas): curva, engrenagens posicionais, funil de codificação, elevador de camadas, pilha de memória, DAG de commits, corrida de complexidade, anéis de Chomsky/complexidade, pipeline de compilador, handshake TLS, fluxo Raft, mapa de pacotes, orçamento móvel, circuito quântico etc.
   - Novo catálogo `data/footage-v4.json` seguindo o `footagePlan` de cada um dos 32 campos. **Limite rígido:** nenhum clipe genérico no final; reuso máximo de 2 campos fortemente relacionados por clipe (ex.: hardware NVIDIA Grace Hopper **somente** em `c13` e `c18`).
   - Créditos legais completos (PD / CC BY / CC BY-SA) na Cena 6 e em `src/lib/fieldVideos.ts`, com `voiceCredit: "Google Gemini TTS (Alnilam)"`.

4. **Pipeline de renderização e publicação no desktop**
   - `node tools/video_serie/gen_audio_v4.mjs` → retoma extração restante até completar `64/64`.
   - `node tools/video_serie/gen_audio_v4.mjs --split` → decodifica cada `.flac` e fatia em 6 WAVs (`01-gancho.wav`..`06-fecho.wav`, `-16 LUFS`, 44,1 kHz mono) + `timings.json` + `captions.vtt` usando Whisper local (`whisper-cli` / `faster-whisper` / `hyperframes transcribe`) com fallback `ffmpeg silencedetect`.
   - `fetch_footage_v4.py` → baixa, gera folhas de contato e recorta os clipes exclusivos de `data/footage-v4.json`.
   - `build_projects_v4.py` → monta projetos HyperFrames (com os motores de Cena 3 distintos + `media-treatment`) e exige `hyperframes check --json` com **0 erros e 0 avisos** nas 5 categorias (`lint`, `layout`, `contrast`, `craft`, `audio`).
   - Render paralelo 1080p CRF 20 `+faststart` (`-14` a `-13 LUFS`, pico `<= -1.0 dBTP`), 4 folhas QA cobrindo `scene-03` e `scene-05` de todos os 32 campos + audição amostral PT/EN.
   - `sync_site.py` + `npm run check && npm test -- --run && npm run build` + upload dos 64 MP4s/VTTs para Cloudflare R2 + `VITE_KYC_VIDEO_BASE`.

---

## 3. Mapa criativo único dos 32 campos

| # | Campo (`id`) | `hookType` | `diagramArchetype` | Foco do fechamento (`closingTheme`) | Direção de filmagem (`footagePlan`) |
|---|---|---|---|---|---|
| 00 | `aprender-a-aprender` | `myth-bust` | `ebbinghaus-curve` | Domínio ativo e modelos mentais em vez de copiar respostas prontas | Sala de leitura, anotações manuscritas, fichas Zettelkasten, revisão em quadro branco |
| 01 | `contar-e-calcular` | `tactile-mechanism` | `positional-gears` | Precisão numérica em aeroespacial e finanças onde arredondamento quebra sistemas | Engrenagens da Máquina de Diferenças, cartões de Jacquard, tabulador Hollerith, telemetria orbital |
| 02 | `logica-e-informacao` | `sensory-reduction` | `encoding-funnel` | UTF-8, compressão e correção de erro transmitindo vídeo 4K sem bits corrompidos | *Communications Primer* (Eames), onda binária no osciloscópio, fita teleimpressora/Morse, fibra |
| 03 | `c1` | `pain-point-flip` | `math-bridge-graph` | Provas, probabilidade e álgebra linear operando em criptografia, busca e gráficos | Tabuleiro de Galton, curvas geométricas/ótica, mapa de grafos, transformações matriciais |
| 04 | `mapa-do-predio` | `realtime-xray` | `ten-station-elevator` | Depuração de ponta a ponta do pixel no navegador até o silício | Switch mecânico em macro, trilhas de placa-mãe, disparo em osciloscópio, subpixels RGB |
| 05 | `eletricidade-ao-chip` | `scale-shock` | `cmos-switch-zoom` | Litografia EUV em salas limpas levando portas atômicas à escala de 2 nm | Lingote de silício, wafer em sala limpa, válvula acesa, zoom microscópico em microchip |
| 06 | `logica-digital` | `lego-paradox` | `nand-to-alu-ladder` | Hardware descrito em Verilog/SystemVerilog sintetizado em bilhões de portas | Protoboard e analisador lógico, pastilha de CPU, pulso de clock, placa FPGA |
| 07 | `programa-armazenado` | `physical-absurdity` | `fetch-decode-execute-ring` | Pipelines superescalares e predição de desvio executando bilhões de operações/s | Painel de cabos ENIAC, console UNIVAC/EDSAC, vista térmica de CPU, cache/clock |
| 08 | `assembly-montador` | `metal-truth` | `register-stack-frame` | Leitura de disassembly real (`perf`/`objdump`) para achar gargalos invisíveis | Chaves binárias em painel, placa RISC-V/ARM, rastreamento de instrução, disassembly ao vivo |
| 09 | `primeira-geracao` | `skepticism-reversal` | `language-family-tree` | Apostas dos anos 1950 (Fortran, Lisp, COBOL, Algol) vivas nas linguagens atuais | Fitas magnéticas da era Hopper, maço de cartões Fortran, lab vintage, fluxo multi-linguagem |
| 10 | `c-e-unix` | `portability-bet` | `memory-layout-map` | Kernel Linux, SQLite, Redis, Git e motores de navegador ainda escritos em C | Era Bell Labs/PDP-11, terminal fósforo verde, dump hexadecimal, boot do kernel Linux |
| 11 | `bancada` | `craftsman-contrast` | `unix-pipe-flow` | Pipelines no shell, GDB/Valgrind e SSH remoto sob pressão de produção | Terminal VT100/teletipo, pipe e build `make` reais, console de rack, depuração passo a passo |
| 12 | `controle-versao` | `relatable-nightmare` | `git-commit-dag` | Times globais integrando código com diffs atômicos e `git bisect` | Chapas de revisão de prensa, diff lado a lado, grafo DAG de commits, log open-source |
| 13 | `c2` | `tradeoff-reveal` | `cpython-pipeline` | Python conectando automação, ciência, pipelines de dados e extensões C/Rust | REPL interativo, instrumentação científica, telas de dados, robótica com script |
| 14 | `c3` | `numbers-shock` | `complexity-race-chart` | Transformar um job de 4 horas em resposta de 40 ms via escolha algorítmica | Classificador mecânico de cartões, visualização de ordenação/busca, rotas, telemetria |
| 15 | `c10` | `impossible-paradox` | `chomsky-complexity-rings` | NP-completude guiando quando abandonar exatidão e adotar aproximações | Autômato de fita mecânica, rodas de lógica/cifra, grade de circuitos, árvore combinatória |
| 16 | `c8` | `black-box-crack` | `compiler-pipeline-stages` | LLVM, JIT de navegadores e sistemas de tipos pegando erros antes do deploy | Precisão de linotipo, árvore AST, execução de bytecode, flamegraph de JIT |
| 17 | `c5` | `grand-illusion` | `virtual-memory-scheduler` | Containers Linux, memória virtual e `eBPF` inspecionando o kernel em nanossegundos | Console de mainframe, barras Gantt de escalonador, lâminas de compute, traces de kernel |
| 18 | `c6` | `ocean-journey` | `packet-encapsulation-hop` | BGP global, QUIC/HTTP3 e cabos submarinos movendo terabits em milissegundos | Mesa telefônica histórica, cabos submarinos/antenas NASA SCaN, patch cords em rack |
| 19 | `c7` | `power-cord-test` | `btree-wal-engine` | Transações ACID, MVCC e planejador SQL achando 1 linha em bilhões em ms | Cabeçote de HD aberto (1994), arquivo físico de fichas, storage arrays, plano SQL |
| 20 | `c12` | `locked-room-riddle` | `tls-handshake-flow` | TLS 1.3, passkeys e zero-trust protegendo cada clique e pagamento | Rotores Enigma/cifra mecânica, macro de fibra e cadeado, cadeia de certificados, SOC |
| 21 | `c9` | `engineering-stakes` | `ci-test-pyramid-loop` | Testes automatizados, CI/CD, observabilidade e postmortems sem culpa | Pilhas de software Apollo, ensaio estrutural aeroespacial, esteira CI, painel de incidentes |
| 22 | `c14` | `evolution-twist` | `browser-render-pipeline` | UIs reativas, WebAssembly em velocidade quase nativa e APIs na borda | Tela de hipertexto CERN, pintura DOM/layout no navegador, mapa global de CDN |
| 23 | `c11` | `split-brain-horror` | `raft-consensus-cluster` | Consenso Raft, logs replicados e chaos engineering sobrevivendo a quedas de região | Sincronismo White Rabbit CERN, corredor de racks, mapa de quórum, failover em falha |
| 24 | `c16` | `packaging-revolution` | `container-vs-vm-stack` | Kubernetes multi-região, infraestrutura como código e FinOps em escala | Guindastes de contêineres em porto, virtualização mainframe, pods modulares, painel cluster |
| 25 | `embarcados-iot` | `invisible-world` | `rtos-interrupt-timeline` | Firmware determinístico, LoRa/BLE de baixo consumo e hardware operando por anos | Braço robótico Arduino, macro de PCB/microcontrolador, NASA Astrobee/Perseverance, sensores |
| 26 | `c13` | `paradigm-flip` | `neural-gradient-flow` | Redes neurais, transformers e clusters multi-GPU NVIDIA treinando modelos em escala *(IA autêntico)* | Arquivo de robótica/Perceptron, visão autônoma Perseverance, servidor NVIDIA Grace Hopper |
| 27 | `c18` | `traffic-jam-analogy` | `cpu-vs-gpu-warp-grid` | CUDA e compute shaders acelerando física científica, render e tensores *(GPU autêntico)* | Simulação de fluidos NASA Orion, hardware NVIDIA Grace Hopper, racks de computação científica |
| 28 | `c17` | `light-physics-illusion` | `graphics-3d-pipeline` | Ray tracing em tempo real, shaders PBR, VR e WebGPU a 120 fps | História CAD wireframe/Sketchpad, lab VR NASA JSC, prisma óptico, malha 3D em tempo real |
| 29 | `mobile` | `pocket-constraint` | `mobile-budget-gauge` | Apps offline-first sustentando 120 fps sob limite rígido de bateria, rádio e calor | Rádio transistorizado de bolso (1960), interior de smartphone, conectividade urbana móvel |
| 30 | `computacao-quantica` | `natures-wall` | `bloch-interference-circuit` | Qubits lógicos com correção de erro e criptografia pós-quântica | Montagem IBM Quantum em hyperspeed, óptica de fótons BB84/QKD, criostato de diluição |
| 31 | `c15` | `full-circle-synthesis` | `full-atlas-stack-cutaway` | Entregar projetos reais de fim a fim, defender trade-offs e seguir evoluindo | Montagem própria: pastilha de silício, código ao vivo, fibra óptica, telemetria espacial, bancada |

---

## 4. Onde cada artefato vive

- **Versionados no git (prontos para o desktop):**
  - `docs/plano-serie-documental-v4-google-tts-64-videos.md` (este plano)
  - `docs/handoff-desktop-v4-videos.md` (inventário exato + passo a passo + prompt de retomada)
  - `tools/video_serie/lint_scripts_v4.py` (trava anti-genérico permanente)
  - `tools/video_serie/gen_audio_v4.mjs` (extrator retomável 5 modelos + modo `--split` offline)
- **A serem criados no desktop e versionados no git:**
  - `data/video-scripts-v4.json` (32 campos × PT/EN = 64 roteiros validados com `PASS 32/32`)
  - `data/video-v4/audio/*.flac` + `*.meta.json` + `manifest.json` (áudios Google Gemini TTS `Alnilam` extraídos em lossless compacto)
  - `data/footage-v4.json`, `tools/video_serie/fetch_footage_v4.py`, `tools/video_serie/build_projects_v4.py`
- **Fora do git (gerados no desktop em `~/Videos/kyc-aula/serie-v4/`):**
  - `audio/<campo>-<lang>/{01-gancho..06-fecho}.wav`, `timings.json`, `captions.vtt`
  - `footage/{raw,clips,sheets,img}/`
  - `source/<campo>-<lang>/` (projetos HyperFrames validados)
  - `out/<campo>[.en].{mp4,vtt}` (64 vídeos finais 1080p)
  - `qa/shard-{1..4}.jpg` (folhas de revisão visual)
