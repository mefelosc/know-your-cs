<script lang="ts">
  import { FIELD_VIDEOS } from '$lib/fieldVideos';
  import type { FieldMeta } from '$lib/fields';
  import { resolveMediaUrl, resolveVideoConfig } from '$lib/videoBase';

  export let field: FieldMeta;
  export let locale: 'pt' | 'en' = 'pt';

  const SPEEDS = [1, 1.25, 1.5] as const;

  // Em produção estática (ex.: Cloudflare Workers Static Assets) sem
  // VITE_KYC_VIDEO_BASE, os MP4 locais não são enviados ao git/deploy: exibimos
  // direto o briefing editorial com transcrição bilíngue, sem disparar 404.
  const {
    canStream: CAN_STREAM_MP4,
    base: VIDEO_BASE,
    crossOrigin: VIDEO_CROSS_ORIGIN
  } = resolveVideoConfig(
    import.meta.env.VITE_KYC_VIDEO_BASE as string | undefined,
    import.meta.env.DEV
  );

  let videoEl: HTMLVideoElement | null = null;
  let failed = !CAN_STREAM_MP4;
  let speed: (typeof SPEEDS)[number] = 1;
  let currentTime = 0;
  let lastSrcKey = '';

  $: video = FIELD_VIDEOS[field.id];
  $: useNativeEn = Boolean(locale === 'en' && video?.srcEn);
  $: activeSrcPath = video ? (useNativeEn && video.srcEn ? video.srcEn : video.src) : '';
  $: srcKey = `${field.id}:${activeSrcPath}`;
  $: videoSrc = resolveMediaUrl(VIDEO_BASE, activeSrcPath);
  $: captionsSrc = video ? resolveMediaUrl(VIDEO_BASE, video.captions) : '';
  $: captionsEnSrc = video ? resolveMediaUrl(VIDEO_BASE, video.captionsEn) : '';
  $: activeDuration = video ? (useNativeEn && video.durationEn ? video.durationEn : video.duration) : 0;
  $: activeChapters = video ? (useNativeEn && video.chaptersEn ? video.chaptersEn : video.chapters) : [];
  $: if (srcKey !== lastSrcKey) {
    lastSrcKey = srcKey;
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
      <p id="field-trailer-title" class="mono text-[0.65625rem] uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200">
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
          <p class="mono text-[0.65625rem] uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400 tabular-nums">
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
                class="mono rounded px-1.5 py-0.5 text-[0.625rem] font-semibold tabular-nums transition-colors {speed === s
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
              <p class="mono text-[0.625rem] uppercase tracking-[0.18em] text-amber-700 dark:text-amber-200">
                {locale === 'pt' ? 'Visão geral editorial' : 'Editorial field overview'}
              </p>
              <p class="serif mt-1 text-xl font-bold leading-snug">{field[locale].name}</p>
              {#each briefingParagraphs.slice(0, 2) as para, pi (pi)}
                <p class="mt-2 {pi === 0 ? 'text-[0.84375rem] text-stone-700 dark:text-stone-300' : 'text-[0.78125rem] text-stone-600 dark:text-stone-400'} leading-relaxed">{para}</p>
              {/each}
              {#if briefingParagraphs.length <= 2}
                <p class="mt-3 text-[0.6875rem] text-stone-500 dark:text-stone-500">
                  {locale === 'pt' ? 'Acervo' : 'Archive'}: {video.archiveCredit ?? field.cover.credit} · {locale === 'pt' ? 'Narração' : 'Narration'}: {video.voiceCredit ?? 'Zonos3-Mini (Thiago)'}
                </p>
              {/if}
            </div>
          </div>
        </div>
      {:else}
        {#key srcKey}
          <video
            bind:this={videoEl}
            class="block w-full aspect-video"
            src={videoSrc}
            crossorigin={VIDEO_CROSS_ORIGIN}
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
            <track kind="captions" src={captionsSrc} srclang="pt" label="Português" default={locale === 'pt'} />
            <track kind="captions" src={captionsEnSrc} srclang="en" label="English" default={locale === 'en'} />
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
            class="mono inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.65625rem] transition-colors {i === activeChapterIdx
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
      <p class="mt-2 text-[0.71875rem] leading-snug text-stone-500 dark:text-stone-400">
        ⓘ {video.audioSyncNote[locale]}
      </p>
    {/if}

    {#if !failed || briefingParagraphs.length > 2}
      <details class="mt-2 rounded-xl border border-stone-200 dark:border-stone-800">
        <summary class="cursor-pointer list-none px-3 py-2 text-[0.78125rem] font-semibold text-stone-600 hover:bg-stone-100/60 dark:text-stone-400 dark:hover:bg-white/5">
          {failed
            ? locale === 'pt'
              ? 'Ler restante da transcrição'
              : 'Read rest of transcript'
            : locale === 'pt'
              ? 'Transcrição do trailer'
              : 'Trailer transcript (English)'} <span class="mono ml-1 text-[0.625rem] text-stone-400">▸</span>
        </summary>
        <div class="px-3 pb-3 text-[0.8125rem] leading-relaxed text-stone-600 dark:text-stone-400">
          {#if locale === 'en' && !useNativeEn}
            <p class="mb-2 text-[0.71875rem] italic text-stone-500 dark:text-stone-400">
              Audio track is narrated in Portuguese; English captions and transcript below match every chapter.
            </p>
          {/if}
          <p class="whitespace-pre-line">{failed ? briefingParagraphs.slice(2).join('\n\n') : transcriptText}</p>
          <p class="mt-2 text-[0.6875rem] text-stone-500 dark:text-stone-500">
            {locale === 'pt' ? 'Acervo' : 'Archive'}: {video.archiveCredit ?? field.cover.credit} · {locale === 'pt' ? 'Narração' : 'Narration'}: {video.voiceCredit ?? 'Zonos3-Mini (Thiago)'}
          </p>
        </div>
      </details>
    {/if}
  </section>
{/if}
