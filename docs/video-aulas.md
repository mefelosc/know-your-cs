# Vídeos de aula — contexto, decisões e plano (2026-12-13)

> Documento de retomada. Se você abriu uma conversa nova: leia isto e o
> `AGENTS.md` antes de produzir. O objetivo é uma **série documental sobre
> ciência da computação**, com episódios curtos que dão overview e desejo antes
> da leitura — não screencasts do site.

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

## 2. Teste de vozes — rodada 2 (2026-12-13)

Página: **http://127.0.0.1:8098/vozes-2/**
Arquivos: `~/Videos/kyc-aula/vozes-2/` e `/tmp/opencode/hf-lesson/voices2/`.

Kokoro, Edge e Piper foram **descartados pelo dono** (timbre sintético). A rodada
nova testa as duas famílias mais fortes para pt-BR:

| Voz | Modelo | Licença | Status |
| --- | --- | --- | --- |
| Qwen3 VoiceDesign · feminina BR | Qwen3-TTS 1.7B | Apache 2.0 | **testada** (demo oficial, 15,1s) |
| Chatterbox pt-BR · ref. Dora | Chatterbox Multilingual pt-BR 0.5B | MIT | **testada** (10,8s) |
| Chatterbox pt-BR · ref. Alex | Chatterbox Multilingual pt-BR 0.5B | MIT | **testada** (13,0s) |
| Qwen3 CustomVoice (Ryan/Serena etc.) | Qwen3-TTS 0.6B/1.7B | Apache 2.0 | pendente (cota do demo) |
| Chatterbox pt-BR · ref. Qwen | Chatterbox pt-BR 0.5B | MIT | pendente (cota do demo) |

Leituras:

- **Qwen3-TTS** é a aposta mais limpa: Apache 2.0, mantido, 10 idiomas (pt incluso),
  0.6B e 1.7B, VoiceDesign por descrição (“narradora brasileira, documentário”) e
  CustomVoice com 9 timbres. O demo oficial gerou uma voz feminina brasileira;
  a variante masculina ficou para a próxima (ZeroGPU esgotou).
- **Chatterbox** tem finetune dedicado **pt-BR**, MIT, 0.5B e clonagem expressiva;
  foi descontinuado em 2026, mas o código/pesos seguem MIT. O timbre vem da
  referência — as duas amostras usam referências sintéticas só para julgar a
  prosódia. Saída leva marca-d’água PerTh.
- **Sem GPU** nesta máquina: Qwen 0.6B e Chatterbox rodam em CPU, mas devagar;
  1.7B/VoiceDesign em CPU é lento para produção em lote. Testar localmente o
  0.6B primeiro.
- **Descartados por licença**: XTTS-v2 (pesos não comerciais), OpenAudio S1-mini
  (CC BY-NC-SA), F5-TTS (pesos não comerciais).

**Recomendação preliminar:** ouvir `/vozes-2/` e julgar o **Qwen3 VoiceDesign**
primeiro (timbre novo, licença permissiva, mantido). Se a prosódia do Chatterbox
convencer mais, testar referências brasileiras novas. Se nenhum dos dois servir,
o próximo teste é Qwen3 CustomVoice local + uma referência de voz humana licenciada
(com consentimento) — não clonar voz de terceiro sem autorização.

## 3. Onde os vídeos entram (proposta a discutir)

A unidade natural é o **campo**, não o bloco:

- **1 trailer por campo (32 vídeos, 60–90s)** no topo da página do campo
  (`/campo/[id]`), com poster + play (nunca autoplay): “o que este campo é, por
  que importa, o que você vai saber e 3–4 blocos que ele conecta”.
- **No primeiro bloco do campo**, um link curto “Ver o trailer do campo” — não
  duplicar o player.
- **7 intros de Parte** só como abertura de “temporada”/playlist (landing), não
  como 7 vídeos adicionais redundantes; o trailer de campo já cobre o assunto.
- **Bloco:** não fazer 388 vídeos. Só **20–30 explicadores de 30–60s** para
  conceitos difíceis/emblemáticos (ex.: pipeline, cache, consenso, transformer),
  embutidos no bloco como “Assista antes de ler”.
- O vídeo **não conta como recurso visto** e **não trava o quiz**; é orientação,
  com transcrição e créditos. O texto continua canônico.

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

## 7. Dados/UI (quando aprovar)

- `data/video-series.json` (ou similar) com `fieldId`, `title`, `src`, `poster`,
  `duration`, `transcript`, `credits`, `locale`.
- Componente `FieldTrailer` na página do campo (poster + play + transcrição).
- Link discreto no primeiro bloco; card “Assista” nos blocos flagship.
- i18n: pt/en; decidir se a série terá duas narrações ou uma + legendas.

## 8. Próximos passos (ordem)

1. Ouvir `/vozes-2/` (Qwen3 VoiceDesign + Chatterbox) e escolher; se nenhum
   servir, testar Qwen3 CustomVoice local e novas referências de Chatterbox.
2. Validar a granularidade: **1 por campo** (recomendado) vs. 1 por Parte.
3. Escolher o piloto: Campo 1 “Contar e calcular” (ábaco/censo/Babbage) ou
   Campo 5 “Da eletricidade ao chip” (transistor/Bell Labs).
4. Montar `data/footage.json` com 8–12 clipes verificados do piloto.
5. Produzir o trailer do campo (60–90s) no formato documental; comparar com a
   demo de bloco.
6. Implementar o player e o link no primeiro bloco; medir.

## 9. Prompt para a próxima conversa

> Leia `docs/video-aulas.md` e o `AGENTS.md`. Ouvi `/vozes-2/` e escolhi
> **[Qwen3 VoiceDesign fem/masc — ou Chatterbox com referência X]**. Quero o
> piloto do **Campo [N]**: trailer de 60–90s, formato documental, com footage
> PD/CC verificado, `data/footage.json` e transcrição. Mostre o roteiro antes de
> renderizar.

## 10. Referências no repo

- Pipeline resumido: `AGENTS.md` § “Vídeos de aula”.
- Demo: `~/Videos/kyc-aula/` (MP4, SRT, transcript, source, vozes).
- Site: `npm run dev` em `http://127.0.0.1:5173`; vídeos servidos em
  `http://127.0.0.1:8098`.
