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

## 2. Teste de vozes (para o dono ouvir)

Página: **http://127.0.0.1:8098/vozes/**
Arquivos: `~/Videos/kyc-aula/vozes/` e `/tmp/opencode/hf-lesson/voices/`.

| Voz | Motor | Onde roda | Custo | Observação |
| --- | --- | --- | --- | --- |
| Antonio | Edge TTS | online | grátis | usada na demo; ritmo calmo |
| Francisca | Edge TTS | online | grátis | feminina, articulada |
| Thalita | Edge TTS | online | grátis | multilíngue, prosódia mais nova |
| Faber | Piper | local | grátis | offline, mais sintética |
| Cadu | Piper | local | grátis | offline, timbre mais grave |

Todas leram o mesmo trecho do censo, normalizado em −16 LUFS, Edge a `-4%` de
ritmo e Piper com `--length-scale 1.15`.

**Recomendação preliminar (a confirmar):** Thalita ou Francisca para a série
(naturalidade); Piper Faber/Cadu para rascunho e para produção sem internet.
Edge TTS é um serviço não oficial da Microsoft: revisar termos antes de uso
comercial. Piper é MIT/local e não depende de rede.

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

## 5. “Agent reach” / pesquisa de conteúdo

O verbete é a fonte de verdade. O agente pode **enriquecer** com fatos e footage
verificáveis, mas nunca inventar URL, data, número, citação ou clipe.

- Fontes de footage: Wikimedia Commons, Internet Archive/Prelinger, Library of
  Congress, NASA, Computer History Museum, Bell Labs, museus de computação.
- Licença por clipe: priorizar **PD/CC0**; CC BY exige crédito; evitar fair use
  em produto público. Registrar em `data/footage.json`:
  `{ id, src, license, credit, creditUrl, start, end, aspect, note }`.
- Fatos: conferir com fonte primária/enciclopédia; manter o mesmo rigor da
  auditoria de mídia do `AGENTS.md`.
- Momentos emblemáticos para a série (pesquisar licença antes): ENIAC, Apollo
  Guidance Computer, transistor/Bell Labs, Xerox PARC, ARPANET, Turing, Hopper,
  Deep Blue, AlphaGo, ChatGPT. Cada um precisa de footage real ou diagrama
  próprio — não de imagem genérica de “código na tela”.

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

1. Ouvir as 5 vozes e escolher (ou pedir mais amostras).
2. Validar a granularidade: **1 por campo** (recomendado) vs. 1 por Parte.
3. Escolher o piloto: Campo 1 “Contar e calcular” (forte em arquivo/ábaco/censo)
   ou Campo 5 “Da eletricidade ao chip” (transistor/Bell Labs).
4. Montar `data/footage.json` com 8–12 clipes PD/CC do piloto.
5. Produzir o trailer do campo (60–90s) no formato documental; comparar com a
   demo de bloco.
6. Implementar o player e o link no primeiro bloco; medir.

## 9. Prompt para a próxima conversa

> Leia `docs/video-aulas.md` e o `AGENTS.md`. A voz escolhida é **[voz]**.
> Quero o piloto do **Campo [N]**: trailer de 60–90s, formato documental, com
> footage PD/CC verificado e transcrição. Mostre o roteiro antes de renderizar.

## 10. Referências no repo

- Pipeline resumido: `AGENTS.md` § “Vídeos de aula”.
- Demo: `~/Videos/kyc-aula/` (MP4, SRT, transcript, source, vozes).
- Site: `npm run dev` em `http://127.0.0.1:5173`; vídeos servidos em
  `http://127.0.0.1:8098`.
