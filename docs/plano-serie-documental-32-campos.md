# Plano de Produção — Série Documental dos 32 Campos (64 Vídeos PT-BR + EN)

> Documento mestre e guia de retomada. Se a sessão ou a cota da API pausar no meio, basta ler a seção **Retomada rápida** no fim deste arquivo e continuar exatamente de onde parou, sem refazer nada.

---

## 1. Decisões aprovadas pelo dono (2026-12-27)

- **Estilo visual aprovado:** **Opção A — *Arquivo Vivo (Museu & Cinema)***, validada no piloto `~/Videos/kyc-aula/pilot-v2/demo-a/` (`60 s`, 1080p/30 fps, `0 erros / 0 avisos` no `hyperframes check`).
  - Planos respirados (4–6 s) abrindo direto em **imagens históricas reais** e **filmagens reais em Domínio Público / CC** em tela cheia.
  - Carimbos limpos de ano e local no rodapé (sem paredes de texto, sem listas de bullets, sem cartões em linha, sem logo fixo no canto).
  - **Cena 3 sob medida em cada campo:** diagrama técnico animado que nasce peça por peça em sincronia exata com os 3 verbos/etapas narrados pela voz.
  - Tratamento fílmico de grão fino e vinheta via `npx hyperframes media-treatment` (nunca filtros CSS).
  - Cartela final em papel quente (`#faf6ee`, `Instrument Serif + Plus Jakarta Sans + IBM Plex Mono`) com nome do campo, primeiro bloco e créditos oficiais do acervo.
- **Voz oficial aprovada:** **Gemini `Alnilam`** (escolhida por não errar a pronúncia em português brasileiro), via `gemini-3.8-flash-tts` (com `gemini-3.8-flash-lite-tts` / `gemini-2.5-flash-preview-tts` apenas se validado que mantêm o mesmo timbre e pronúncia limpa).
  - Números e anos **sempre escritos por extenso** no texto enviado ao TTS (*"mil novecentos e quarenta e seis"*, *"nineteen forty-six"*).
  - Normalização de estúdio: `-16 LUFS` e pico real `-1.5 dBTP` em 44,1 kHz mono; trilha ambiente em `0.13`; mix final medido em torno de `-14 LUFS` e `<= -1 dBTP`.
- **Escopo total:** **64 vídeos** — **32 em PT-BR** + **32 em EN** (áudio nativo separado por idioma + legendas `.vtt` em PT e EN).
- **Onde os arquivos ficam:**
  - **No git (leve, versionado):** este plano (`docs/plano-serie-documental-32-campos.md`), roteiros bilíngues (`data/video-scripts-v2.json`), registro de licenças do acervo (`data/footage-v2.json`), scripts da linha de produção (`tools/video_serie/`) e integração do player (`src/lib/fieldVideos.ts`, `src/lib/components/FieldTrailer.svelte`).
  - **Fora do git (mídia pesada):** `~/Videos/kyc-aula/serie-v2/` (clipes brutos, contact sheets, clipes recortados, WAVs normalizados, projetos HyperFrames, `state.json` de retomada e MP4s finais em `out/`), com cópia local servida em `static/videos/campos/` (gitignored).

---

## 2. Estrutura fixa de 6 cenas por campo (~65–85 s cada, ritmo natural)

| Cena | Papel narrativo | Visual obrigatório (Estilo A) | Duração típica |
|---|---|---|---|
| `scene-01` | **Gancho histórico** — o problema real antes da ideia | Foto histórica real com push-in lento (`1.03 → 1.11`) + corte na palavra-âncora para filmagem real de arquivo em tela cheia + carimbo `ANO · ARTEFATO · LOCAL` | 8–10 s |
| `scene-02` | **A virada** — a solução que mudou a área | Filmagem real de arquivo em tela cheia → wipe horizontal limpo (`clip-path`) revelando segunda foto histórica + tese de 2–4 palavras no canto superior direito | 8–10 s |
| `scene-03` | **O mecanismo (objeto explica a ideia)** | **Diagrama técnico animado exclusivo daquele campo**, desenhado peça por peça em 3 fases (`01`, `02`, `03`) sincronizadas às palavras faladas, com foto real do campo em marca-d'água sutil (`10%`) no fundo | 10–12 s |
| `scene-04` | **Escala e engenharia** — o gargalo e os avanços | Filmagem real histórica em tela cheia → corte para macro fotográfico real do campo com **3 rótulos de engenharia** aparecendo um por um no momento exato em que o narrador cita cada conceito | 9–11 s |
| `scene-05` | **Em 2026 / Era da IA** — por que a base manda hoje | Duas filmagens reais em HD do mundo moderno (supercomputação, rede, robótica, laboratório, data center, quântica) mostrando o mesmo princípio vivo hoje | 9–11 s |
| `scene-06` | **Fecho de museu** | Cartela limpa em papel quente `#faf6ee`: `KNOW YOUR CS · CAMPO NN`, título em `Instrument Serif`, `Comece por: <1º bloco> →` e créditos completos PD/CC + `Narração: Gemini (Alnilam)` | 6–8 s |

---

## 3. Mapa editorial e de acervo real para os 32 campos

Todas as filmagens abaixo foram verificadas em fontes de **Domínio Público / CC0 / CC BY / NASA** e todas as fotos vêm dos mais de 700 registros já verificados em `data/covers.json` e `data/articles.pt.json`. Nenhum clipe entra em cena antes de passar por **contact sheet com timestamp** e recorte sem barras pretas nem vinhetas de terceiros.

### Parte 0 — Antes da máquina (Campos 00–04)
| # | Campo (`id`) | 1º bloco (PT / EN) | Clipes de vídeo real (PD/CC) | Fotos históricas reais (acervo do repo) | Diagrama animado exclusivo (`scene-03`) |
|---|---|---|---|---|---|
| 00 | `aprender-a-aprender` | Por que computar / Why compute | `Printing1947` (IA PD — livros, leitura e imprensa), `nasa-apollo-mcc` | Biblioteca universitária, cartões de estudo, mapa do atlas | **Curva de retenção e revisão espaçada** (`01 Leitura → 02 Prática → 03 Revisão`) |
| 01 | `contar-e-calcular` | O que é computação / What is computing | `Printing1947` (IA PD), `sharp_calculator_2` (IA PD 1970), `univac-room` (cartões perfurados 1956) | Motor de Babbage, Pascalina, Tabuladora de Hollerith 1890 | **Caminho da conta mecânica** (`01 Posição → 02 Vai-um → 03 Registro`) |
| 02 | `logica-e-informacao` | Proposições e conectivos / Propositions & connectives | `communications_primer` (Eames 1953 IA PD — teoria da informação de Shannon!), `univac-tape` | Relé eletromecânico, tabela ASCII/Unicode, disco/som digital | **Canal de Shannon** (`01 Fonte → 02 Bits → 03 Canal`) |
| 03 | `c1` (Matemática) | Frações, razões e porcentagens / Fractions & ratios | `communications_primer` (IA PD), `nasa-sim` (simulação matemática HD) | Tabuleiro de Galton, crivo/grafos, matrizes geométricas | **Do número ao modelo** (`01 Estrutura → 02 Prova → 03 Escala`) |
| 04 | `mapa-do-predio` | Da tecla ao pixel / From keystroke to pixel | `univac-room` (1956), `zoom-microchip` (Commons CC BY), `nasa-aisle` | Interior de placa-mãe, teclado/tela, arquitetura em camadas | **Corte vertical das 8 camadas** (`01 Silício → 02 Sistema → 03 Rede e IA`) |

### Parte 1 — Do elétron ao processador (Campos 05–07)
| # | Campo (`id`) | 1º bloco (PT / EN) | Clipes de vídeo real (PD/CC) | Fotos históricas reais (acervo do repo) | Diagrama animado exclusivo (`scene-03`) |
|---|---|---|---|---|---|
| 05 | `eletricidade-ao-chip` | O piso declarado / The declared floor | `principles_of_electricity` (GE 1945 PD), `transistor-engineerguy` (Commons CC BY), `zoom-microchip` (Commons CC BY) | Lingote de silício, primeiro transistor Bell Labs 1947, wafer litográfico | **Chave MOSFET em silício** (`01 Tensão → 02 Canal → 03 Chave`) |
| 06 | `logica-digital` | Portas lógicas, NAND / Logic gates & NAND | `electronics_at_work` (1943 PD), `dod-circuits-1968` (DoD 1968 PD), `oscilloscope-1963` (Commons CC BY) | Pastilha Pentium II, circuitos TTL, relés e flip-flops | **Da porta NAND ao somador e estado** (`01 Porta → 02 Soma → 03 Memória`) |
| 07 | `programa-armazenado` | Arquitetura de computadores / Computer architecture | `univac-room` (1956 PD), `univac-tape` (1956 PD), `apollo-mcc` (1969 PD), `nasa-aisle` + `nasa-blades` (PD) | ENIAC 1946, EDSAC 1949, RISC-I die 1981, MOS 6502 die | **Ciclo de Von Neumann** (`01 Busca → 02 Decodifica → 03 Executa`) *(já provado no Piloto A)* |

### Parte 2 — Primeira geração e bancada (Campos 08–13)
| # | Campo (`id`) | 1º bloco (PT / EN) | Clipes de vídeo real (PD/CC) | Fotos históricas reais (acervo do repo) | Diagrama animado exclusivo (`scene-03`) |
|---|---|---|---|---|---|
| 08 | `assembly-montador` | Assembly: falar a língua da CPU / Assembly language | `univac-room` (1956 PD), `apollo-mcc` (1969 PD), `zoom-microchip` | Pastilha RISC II, DSKY Apollo, painel de registradores | **Do mnemônico ao opcode binário** (`01 Mnemônico → 02 Montador → 03 Binário`) |
| 09 | `primeira-geracao` | Grace Hopper e o A-0 / Grace Hopper & A-0 | `univac-tape` (1956 PD), `apollo-mcc` (1969 PD), `nasa-aisle` | IBM System/360 fitas, cartões FORTRAN/COBOL, UNIVAC | **Compilação de alto nível** (`01 Código fonte → 02 Compilador → 03 Máquina`) |
| 10 | `c-e-unix` | Unix e o C / Unix and C | `univac-tape` (1956 PD), `hard-drive-1994` (Commons CC BY-SA), `nasa-blades` | PDP-11/Unix, teletipo, mapa de memória real | **Mapa de memória em C** (`01 Pilha → 02 Ponteiro → 03 Heap`) |
| 11 | `bancada` | Terminal e shell / Terminal and shell | `oscilloscope-1963` (CC BY), `voyager-eng` (NASA PD), `nasa-aisle` | Terminal VT100/TTY, bancada Linux, Makefile | **Pipe Unix em cadeia** (`01 Entrada → 02 Filtro → 03 Saída`) |
| 12 | `controle-versao` | diff e patch / diff and patch | `voyager-eng` (NASA PD — engenharia colaborativa), `nasa-aisle` | Código em equipe, controle de revisão, repositórios | **Grafo de objetos Git** (`01 Blob → 02 Árvore → 03 Commit`) |
| 13 | `c2` (Python) | Python essencial / Essential Python | `nasa-sim` (simulação científica), `voyager-eng` (NASA PD), `nasa-blades` | Terminal Python, scripts científicos, interpretador | **Execução no interpretador Python** (`01 Fonte → 02 Bytecode → 03 Máquina Virtual`) |

### Parte 3 — Algoritmos, teoria e compiladores (Campos 14–16)
| # | Campo (`id`) | 1º bloco (PT / EN) | Clipes de vídeo real (PD/CC) | Fotos históricas reais (acervo do repo) | Diagrama animado exclusivo (`scene-03`) |
|---|---|---|---|---|---|
| 14 | `c3` (Algoritmos) | Estruturas lineares / Linear structures | `nasa-sim` (simulação em escala), `mars-rover-ai` (NASA PD — busca de rota), `nasa-blades` | Labirinto/grafos, ordenação, árvores balanceadas | **Salto de complexidade** (`01 Linear → 02 Dividir → 03 Logarítmico`) |
| 15 | `c10` (Teoria) | Linguagens regulares / Regular languages | `communications_primer` (1953 PD), `univac-tape` (fita mecânica!), `ibm-quantum` | Máquina de Turing, Bletchley Park, autômatos | **Fita e estados de Turing** (`01 Símbolo → 02 Estado → 03 Limite`) |
| 16 | `c8` (Compiladores) | Sintaxe e gramáticas / Syntax & grammars | `univac-room` (1956 PD), `zoom-microchip`, `nasa-blades` | Gramática BNF, compilador moderno, otimização LLVM | **Pipeline do compilador** (`01 Tokens → 02 Árvore AST → 03 Otimizador`) |

### Parte 4 — Sistemas, redes, bancos e segurança (Campos 17–20)
| # | Campo (`id`) | 1º bloco (PT / EN) | Clipes de vídeo real (PD/CC) | Fotos históricas reais (acervo do repo) | Diagrama animado exclusivo (`scene-03`) |
|---|---|---|---|---|---|
| 17 | `c5` (SO) | Processos: PCB e contexto / Processes & context | `apollo-mcc` (1969 PD), `hard-drive-1994` (disco real!), `nasa-blades` | IBM mainframe, disco rígido aberto, memória virtual | **Núcleo e memória virtual** (`01 Processo → 02 Paginação → 03 Kernel`) |
| 18 | `c6` (Redes) | Modelos OSI e TCP/IP / OSI & TCP/IP models | `communications_primer` (1953 PD), `nasa-scan` (NASA PD — redes globais!), `white-rabbit-sync` (CERN CC BY-SA) | Mapa ARPANET 1969, fibra óptica, cabos submarinos | **Encapsulamento TCP/IP** (`01 Aplicação → 02 Pacote → 03 Rota`) |
| 19 | `c7` (Bancos) | Do arquivo ao registro / From file to record | `univac-tape` (1956 PD), `hard-drive-1994` (disco real!), `nasa-aisle` | Fitas magnéticas, discos de mainframe, data center | **Índice Árvore B e WAL** (`01 Raiz → 02 Folha → 03 Commit ACID`) |
| 20 | `c12` (Segurança) | De César a Enigma / From Caesar to Enigma | `quantum-key-dist` (Commons CC BY — criptografia!), `nasa-scan`, `nasa-aisle` | Máquina Enigma, chaves públicas, cadeado TLS | **Handshake e túnel TLS** (`01 Chave → 02 Assinatura → 03 Túnel`) |

### Parte 5 — Engenharia, Web, Distribuídos e Cloud (Campos 21–24)
| # | Campo (`id`) | 1º bloco (PT / EN) | Clipes de vídeo real (PD/CC) | Fotos históricas reais (acervo do repo) | Diagrama animado exclusivo (`scene-03`) |
|---|---|---|---|---|---|
| 21 | `c9` (Engenharia) | A crise do software de 1968 / The 1968 software crisis | `apollo-mcc` (1969 PD), `voyager-eng` (NASA PD — engenharia crítica), `nasa-aisle` | Listagem do Apollo AGC, engenharia de sistemas, CI/CD | **Ciclo de engenharia confiável** (`01 Contrato → 02 Teste → 03 Entrega`) |
| 22 | `c14` (Web) | Berners-Lee 1989 / Berners-Lee 1989 | `communications_primer` (PD), `white-rabbit-sync` (CERN), `nasa-scan` | NeXTcube do CERN (1º servidor web), navegadores, protocolo HTTP | **Do HTTP ao pixel no navegador** (`01 Pedido → 02 Árvore DOM → 03 Quadro`) |
| 23 | `c11` (Distribuídos) | Sistemas distribuídos / Distributed systems | `white-rabbit-sync` (CERN nanosegundo!), `nasa-scan`, `nasa-aisle` | Relógios distribuídos, racks em múltiplas regiões, consenso | **Consenso e quórum Raft** (`01 Líder → 02 Réplicas → 03 Quórum`) |
| 24 | `c16` (Cloud) | CP-40 1967: virtualização / CP-40 1967 virtualization | `univac-room` (mainframe), `nasa-aisle`, `nasa-blades` | IBM CP-40/360, racks de data center, contêineres | **Camadas de cloud e orquestração** (`01 Isolamento → 02 Nó → 03 Escala`) |

### Parte 6 — Fronteira e fechamento (Campos 25–31)
| # | Campo (`id`) | 1º bloco (PT / EN) | Clipes de vídeo real (PD/CC) | Fotos históricas reais (acervo do repo) | Diagrama animado exclusivo (`scene-03`) |
|---|---|---|---|---|---|
| 25 | `embarcados-iot` | Microcontrolador / Microcontroller | `arduino-robot` (Commons CC BY-SA), `nasa-astrobee` (NASA PD — robô embarcado), `dod-circuits-1968` | Placa microcontroladora, sensores, Arduino/ARM Cortex | **Loop embarcado e economia de energia** (`01 Sensor → 02 Interrupção → 03 Sono`) |
| 26 | `c13` (IA) | IA e aprendizado de máquina / AI & machine learning | `mars-rover-ai` (NASA PD — navegação autônoma!), `nasa-blades`, `nasa-sim` | Perceptron Mark I, redes neurais, cluster de treino | **Fluxo de rede e atenção** (`01 Pesos → 02 Atenção → 03 Gradiente`) |
| 27 | `c18` (GPU) | Arquitetura de GPU / GPU architecture | `nasa-blades` (lâminas de computação), `nasa-sim` (simulação paralela HD), `zoom-microchip` | Pastilha de GPU, cluster HPC, paralelismo massivo | **CPU serial × grade SIMT da GPU** (`01 Núcleos → 02 Warps → 03 Memória`) |
| 28 | `c17` (Gráficos) | Rasterização / Rasterization | `nasa-vr-lab` (NASA PD — VR & gráficos 3D reais!), `nasa-sim` | Bule de Utah, malha 3D, ray tracing | **Pipeline gráfico 3D** (`01 Vértices → 02 Raster → 03 Luz`) |
| 29 | `mobile` | Mobile: por que um smartphone / Mobile architecture | `savoy-transistor-radio` (1960s portátil CC BY-SA), `nasa-astrobee`, `zoom-microchip` | Smartphone/SoC ARM, sensores móveis, rádio celular | **Ciclo móvel e sincronização offline** (`01 Toque → 02 Fila local → 03 Rede`) |
| 30 | `computacao-quantica` | Qubit e superposição / Qubit & superposition | `ibm-quantum` (Commons CC BY — montagem real em hyperspeed!), `quantum-key-dist` (CC BY) | Refrigerador de diluição, chip quântico, esfera de Bloch | **Superposição e estado de Bell** (`01 Qubit → 02 Hadamard → 03 Bell`) |
| 31 | `c15` (Fechamento) | Projeto final / Final capstone | `univac-room` (1956), `apollo-mcc` (1969), `nasa-aisle`, `ibm-quantum` | ENIAC 1946 + supercomputador moderno + mapa completo do atlas | **Síntese das 8 camadas ao ofício** (`01 Alicerce → 02 Sistemas → 03 Criação`) |

---

## 4. Arquitetura de produção retomável (resistente a limites de API e sessão)

Toda a linha de produção usa 4 scripts idempotentes em `tools/video_serie/` lendo os artefatos versionados no repo e gravando estado em `~/Videos/kyc-aula/serie-v2/state.json`:

1. **`tools/video_serie/fetch_footage.py`**
   - Baixa todos os vídeos PD/CC listados em `data/footage-v2.json` para `~/Videos/kyc-aula/serie-v2/footage/raw/` (pula o que já existe).
   - Gera automaticamente contact sheets 4×3 com timestamp (`footage/sheets/<id>.jpg`) para inspeção visual antes do corte.
   - Recorta clipes limpos em 1080p/30 fps sem áudio e com keyframes curtos (`-g 10`, crop sem barras pretas) em `footage/clips/<clip_id>.mp4`.
   - Baixa as fotos históricas reais de cada campo a partir de `data/covers.json` / `data/articles.pt.json` para `footage/img/<campo>/` (cacheado por URL).

2. **`tools/video_serie/gen_audio.mjs`**
   - Lê `.env.local` (`GEMINI_API_KEY`) sem nunca imprimir o segredo.
   - Usa **`Alnilam`** (família `gemini-3.8-flash-tts` / `gemini-3.8-flash-lite-tts` com `speech_metadata`, ou `gemini-2.5-flash-preview-tts` sem instrução concatenada).
   - **Modo padrão (`--mode single`):** sintetiza os 6 trechos em 1 única requisição por vídeo e fatia com alinhamento local via `whisper.cpp` (fallback por `silencedetect`), economizando 6× cota no Free Tier; `--mode beats` fica disponível quando desejar 1 chamada determinística por cena.
   - **Retomável:** pula todo arquivo `.wav` já existente e válido; se bater `HTTP 429` de cota diária, pausa limpo preservando tudo que já foi salvo.
   - Normaliza cada segmento em `-16 LUFS / -1.5 dBTP` (44,1 kHz mono) e grava `timings.json` + legendas `.vtt` (PT e EN).

3. **`tools/video_serie/build_projects.py`**
   - Gera para cada `(campo, idioma)` o projeto HyperFrames completo no **Estilo A (Arquivo Vivo)** em `~/Videos/kyc-aula/serie-v2/source/<campo>-<lang>/`:
     - `index.html` + 6 sub-composições (`scene-01.html` … `scene-06.html`);
     - Fontes locais `.woff2` (zero fetch externo);
     - `scene-03.html` com o diagrama SVG animado específico daquele campo sincronizado aos 3 marcos temporais da voz;
     - `npx hyperframes media-treatment` aplicado em todas as fotos e clipes reais (grão e vinheta fílmica, zero filtro CSS);
     - `npx hyperframes check --json` exigindo **0 erros** antes de liberar para render.

4. **`tools/video_serie/render_batch.py`**
   - Renderiza em fila (por Parte ou lista de campos) via `npx hyperframes render` → `ffmpeg -crf 20 -movflags +faststart -c:a aac -b:a 192k`.
   - Mede áudio final (`loudnorm` integrado e pico real), copia para `~/Videos/kyc-aula/serie-v2/out/<campo>.<lang>.mp4` + `.vtt` e espelha em `static/videos/campos/`.
   - Atualiza automaticamente `src/lib/fieldVideos.ts` (com `src` PT, `srcEn` EN, `captions`, `captionsEn`, `chapters`, `chaptersEn`, `transcript`, `transcriptEn`, `voice: 'Gemini (Alnilam)'` e `credits` reais do campo).

5. **`tools/video_serie/sync_site.py`**
   - Atualiza automaticamente `src/lib/fieldVideos.ts` com todos os vídeos documentais v2 já renderizados (PT e EN), mantendo os v1 intactos nos campos ainda pendentes.

---

## 5. Estratégia de cota da API Gemini (64 vídeos)

- **Chave atual no Free Tier:** `gemini-3.8-flash-tts` permite **10 requisições/dia** e **3/min** (e `gemini-3.8-flash-lite-tts` / `gemini-2.5-flash-preview-tts` possuem cotas independentes).
- **Se continuar no Free Tier:** o script `gen_audio.mjs` gera tudo o que couber na janela diária e para limpo preservando os `.wav` e `timings.json` já prontos; na próxima janela basta rodar o mesmo comando para avançar o próximo lote.
- **Se ativar faturamento Pay-as-you-go no Google AI Studio:** 64 roteiros curtos (~115 palavras cada = ~7.400 palavras totais) custam menos de **US$ 1** no total e permitem gerar todas as 64 narrações em ~15 minutos sem esperar virada de cota.

---

## 6. Retomada rápida (se o limite do modelo ou da API pausar)

Qualquer sessão futura continua daqui executando, na ordem:

```bash
# 1. Conferir o estado atual dos 64 vídeos (acervo, áudio, projetos, renders)
python3 tools/video_serie/status.py

# 2. Completar download e recorte de clipes históricos pendentes
python3 tools/video_serie/fetch_footage.py

# 3. Gerar narrações Alnilam pendentes (PT e EN; pula tudo que já existe)
node tools/video_serie/gen_audio.mjs --lang both --voice Alnilam

# 4. Montar + aplicar media-treatment + checar projetos HyperFrames prontos de áudio
python3 tools/video_serie/build_projects.py

# 5. Renderizar MP4s pendentes e sincronizar static/videos/campos + src/lib/fieldVideos.ts
python3 tools/video_serie/render_batch.py && python3 tools/video_serie/sync_site.py
```

### Ordem de lotes recomendada
1. **Lote 1 — Parte 0 e Parte 1 (Campos 00–07, 16 vídeos PT+EN):** entrada do usuário no site (do zero à CPU).
2. **Lote 2 — Parte 2 (Campos 08–13, 12 vídeos PT+EN):** Assembly, C, Unix, Bancada, Git e Python.
3. **Lote 3 — Parte 3 e Parte 4 (Campos 14–20, 14 vídeos PT+EN):** Algoritmos, Teoria, Compiladores, SO, Redes, Bancos e Segurança.
4. **Lote 4 — Parte 5 (Campos 21–24, 8 vídeos PT+EN):** Engenharia, Web, Distribuídos e Cloud.
5. **Lote 5 — Parte 6 (Campos 25–31, 14 vídeos PT+EN):** Embarcados, IA, GPU, Gráficos, Mobile, Quântica e Fechamento.
