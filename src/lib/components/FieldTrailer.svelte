<script lang="ts">
  import { FIELD_VIDEOS } from '$lib/fieldVideos';
  import type { FieldMeta } from '$lib/fields';

  export let field: FieldMeta;
  export let locale: 'pt' | 'en' = 'pt';

  const SPEEDS = [1, 1.25, 1.5] as const;

  // Em produção estática (ex.: Cloudflare Pages) sem VITE_KYC_VIDEO_BASE, os
  // MP4 locais não são enviados ao git/deploy: exibimos direto o briefing
  // editorial com transcrição bilíngue, sem disparar 404 no console.
  const VIDEO_BASE = (import.meta.env.VITE_KYC_VIDEO_BASE as string | undefined)?.replace(/\/+$/, '') ?? '';
  const CAN_STREAM_MP4 = import.meta.env.DEV || VIDEO_BASE.length > 0;

  let videoEl: HTMLVideoElement | null = null;
  let failed = !CAN_STREAM_MP4;
  let speed: (typeof SPEEDS)[number] = 1;
  let currentTime = 0;
  let lastFieldId = '';

  $: video = FIELD_VIDEOS[field.id];
  $: useNativeEn = Boolean(locale === 'en' && video?.srcEn);
  $: activeSrcPath = video ? (useNativeEn && video.srcEn ? video.srcEn : video.src) : '';
  $: videoSrc = activeSrcPath ? (VIDEO_BASE ? `${VIDEO_BASE}${activeSrcPath}` : activeSrcPath) : '';
  $: activeDuration = video ? (useNativeEn && video.durationEn ? video.durationEn : video.duration) : 0;
  $: activeChapters = video ? (useNativeEn && video.chaptersEn ? video.chaptersEn : video.chapters) : [];
  $: if (field.id !== lastFieldId) {
    lastFieldId = field.id;
    failed = !CAN_STREAM_MP4;
    currentTime = 0;
  }
  $: minutes = video
    ? `${Math.floor(activeDuration / 60)}:${String(Math.round(activeDuration % 60)).padStart(2, '0')}`
    : '';
  $: activeChapterIdx = activeChapters.length
    ? activeChapters.reduce((acc, ch, i) => (currentTime + 0.15 >= ch.start ? i : acc), 0)
    : 0;
  $: transcriptText = video ? (locale === 'pt' ? video.transcript : video.transcriptEn) : '';
  $: briefingParagraphs = transcriptText.split('\n\n').filter(Boolean);

  function setSpeed(s: (typeof SPEEDS)[number]) {
    speed = s;
    if (videoEl) videoEl.playbackRate = s;
  }

  function seekTo(sec: number) {
    if (!videoEl || failed) return;
    videoEl.currentTime = sec;
    currentTime = sec;
    videoEl.playbackRate = speed;
    void videoEl.play().catch(() => {});
  }

  function onTimeUpdate() {
    if (videoEl) currentTime = videoEl.currentTime;
  }

  function formatSec(sec: number): string {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }
</script>

{#if video}
  <section class="mt-6" aria-labelledby="field-trailer-title">
    <div class="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
      <p id="field-trailer-title" class="mono text-[10.5px] uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200">
        {failed
          ? locale === 'pt'
            ? 'Briefing do campo'
            : 'Field briefing'
          : locale === 'pt'
            ? 'Visão geral em vídeo'
            : 'Video overview'}
      </p>
      <div class="flex flex-wrap items-center gap-2">
        {#if !failed}
          <p class="mono text-[10.5px] uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400 tabular-nums">
            {minutes} · {locale === 'pt'
              ? 'narrado em PT'
              : useNativeEn
                ? 'narrated in EN'
                : 'Portuguese audio · EN captions'}
          </p>
          <div class="inline-flex rounded-lg border border-stone-300 p-0.5 dark:border-stone-700" role="group" aria-label={locale === 'pt' ? 'Velocidade de reprodução' : 'Playback speed'}>
            {#each SPEEDS as s}
              <button
                type="button"
                on:click={() => setSpeed(s)}
                aria-pressed={speed === s}
                class="mono rounded px-1.5 py-0.5 text-[10px] font-semibold tabular-nums transition-colors {speed === s
                  ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                  : 'text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white'}"
              >
                {s}×
              </button>
            {/each}
          </div>
        {/if}
      </div>
    </div>

    <div class="mt-2 overflow-hidden rounded-2xl border border-stone-200 bg-stone-950 dark:border-stone-800">
      {#if failed}
        <!-- Fallback editorial limpo quando o MP4 local não está hospedado no ambiente -->
        <div class="bg-[#faf6ee] p-5 text-stone-800 dark:bg-stone-900/80 dark:text-stone-200 sm:p-6">
          <div class="flex flex-col gap-4 sm:flex-row sm:items-start">
            <img
              src={field.cover.src}
              alt={field.cover.alt[locale]}
              class="h-28 w-full rounded-xl object-cover sm:w-44 shrink-0"
            />
            <div class="min-w-0 flex-1">
              <p class="mono text-[10px] uppercase tracking-[0.18em] text-amber-700 dark:text-amber-200">
                {locale === 'pt' ? 'Visão geral editorial' : 'Editorial field overview'}
              </p>
              <p class="serif mt-1 text-xl font-bold leading-snug">{field[locale].name}</p>
              {#if briefingParagraphs[0]}
                <p class="mt-2 text-[13.5px] leading-relaxed text-stone-700 dark:text-stone-300">{briefingParagraphs[0]}</p>
              {/if}
              {#if briefingParagraphs[3]}
                <p class="mt-2 text-[12.5px] leading-relaxed text-stone-600 dark:text-stone-400">{briefingParagraphs[3]}</p>
              {/if}
            </div>
          </div>
        </div>
      {:else}
        {#key `${field.id}:${activeSrcPath}`}
          <video
            bind:this={videoEl}
            class="block w-full aspect-video"
            controls
            preload="metadata"
            poster={field.cover.src}
            playsinline
            on:timeupdate={onTimeUpdate}
            on:loadedmetadata={() => {
              if (videoEl) videoEl.playbackRate = speed;
            }}
            on:error={() => (failed = true)}
            aria-label={locale === 'pt' ? `Trailer do ${field.pt.name}` : `Trailer for ${field.en.name}`}
          >
            <source src={videoSrc} type="video/mp4" />
            {#if video.captions}
              <track kind="captions" src={video.captions} srclang="pt" label="Português" default={locale === 'pt'} />
            {/if}
            {#if video.captionsEn}
              <track kind="captions" src={video.captionsEn} srclang="en" label="English" default={locale === 'en'} />
            {/if}
            {locale === 'pt' ? 'Seu navegador não suporta vídeo HTML5.' : 'Your browser does not support HTML5 video.'}
          </video>
        {/key}
      {/if}
    </div>

    {#if !failed && activeChapters.length}
      <!-- Segmentação (Mayer): pílulas clicáveis de capítulo para navegar direto à cena desejada -->
      <div class="mt-2 flex flex-wrap gap-1.5" role="navigation" aria-label={locale === 'pt' ? 'Capítulos do trailer' : 'Trailer chapters'}>
        {#each activeChapters as ch, i (ch.key)}
          <button
            type="button"
            on:click={() => seekTo(ch.start)}
            class="mono inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px] transition-colors {i === activeChapterIdx
              ? 'border-amber-500/70 bg-amber-500/12 text-amber-800 font-semibold dark:text-amber-200'
              : 'border-stone-200 text-stone-600 hover:border-stone-400 hover:text-stone-900 dark:border-stone-800 dark:text-stone-400 dark:hover:border-stone-600 dark:hover:text-stone-100'}"
          >
            <span class="tabular-nums opacity-70">{formatSec(ch.start)}</span>
            <span>{locale === 'pt' ? ch.pt : ch.en}</span>
          </button>
        {/each}
      </div>
    {/if}

    {#if video.needsAudioSync && video.audioSyncNote}
      <p class="mt-2 text-[11.5px] leading-snug text-stone-500 dark:text-stone-400">
        ⓘ {video.audioSyncNote[locale]}
      </p>
    {/if}

    <details class="mt-2 rounded-xl border border-stone-200 dark:border-stone-800">
      <summary class="cursor-pointer list-none px-3 py-2 text-[12.5px] font-semibold text-stone-600 hover:bg-stone-100/60 dark:text-stone-400 dark:hover:bg-white/5">
        {locale === 'pt' ? 'Transcrição do trailer' : 'Trailer transcript (English)'} <span class="mono ml-1 text-[10px] text-stone-400">▸</span>
      </summary>
      <div class="px-3 pb-3 text-[13px] leading-relaxed text-stone-600 dark:text-stone-400">
        {#if locale === 'en' && !useNativeEn}
          <p class="mb-2 text-[11.5px] italic text-stone-500 dark:text-stone-400">
            Audio track is narrated in Portuguese; English captions and transcript below match every chapter.
          </p>
        {/if}
        <p class="whitespace-pre-line">{transcriptText}</p>
        <p class="mt-2 text-[11px] text-stone-500 dark:text-stone-500">
          {locale === 'pt' ? 'Acervo' : 'Archive'}: {video.archiveCredit ?? field.cover.credit} · {locale === 'pt' ? 'Narração' : 'Narration'}: {video.voiceCredit ?? 'Zonos3-Mini (Thiago)'}
        </p>
      </div>
    </details>
  </section>
{/if}
