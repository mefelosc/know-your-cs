<script lang="ts">
  import { FIELD_VIDEOS } from '$lib/fieldVideos';
  import type { FieldMeta } from '$lib/fields';

  export let field: FieldMeta;
  export let locale: 'pt' | 'en' = 'pt';

  $: video = FIELD_VIDEOS[field.id];
  $: minutes = video
    ? `${Math.floor(video.duration / 60)}:${String(Math.round(video.duration % 60)).padStart(2, '0')}`
    : '';
  let failed = false;
</script>

{#if video}
  <section class="mt-6" aria-labelledby="field-trailer-title">
    <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
      <p id="field-trailer-title" class="mono text-[10.5px] uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200">
        {locale === 'pt' ? 'Assista antes de começar' : 'Watch before you start'}
      </p>
      <p class="mono text-[10.5px] uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400 tabular-nums">
        {locale === 'pt' ? 'Trailer do campo' : 'Field trailer'} · {minutes} · {locale === 'pt' ? 'narrado em português' : 'narrated in Portuguese'}
      </p>
    </div>
    <div class="mt-2 overflow-hidden rounded-2xl border border-stone-200 bg-stone-900 dark:border-stone-800">
      {#if failed}
        <div class="flex aspect-video items-center justify-center p-6 text-center text-sm text-stone-300">
          {locale === 'pt' ? 'Vídeo indisponível neste ambiente.' : 'Video unavailable in this environment.'}
        </div>
      {:else}
        <video
          class="block w-full aspect-video"
          controls
          preload="metadata"
          poster={field.cover.src}
          playsinline
          on:error={() => (failed = true)}
          aria-label={locale === 'pt' ? `Trailer do ${field.pt.name}` : `Trailer for ${field.en.name}`}
        >
          <source src={video.src} type="video/mp4" />
          {#if video.captions}
            <track kind="captions" src={video.captions} srclang="pt" label="Português" />
          {/if}
          {locale === 'pt' ? 'Seu navegador não suporta vídeo HTML5.' : 'Your browser does not support HTML5 video.'}
        </video>
      {/if}
    </div>
    <details class="mt-2 rounded-xl border border-stone-200 dark:border-stone-800">
      <summary class="cursor-pointer list-none px-3 py-2 text-[12.5px] font-semibold text-stone-600 hover:bg-stone-100/60 dark:text-stone-400 dark:hover:bg-white/5">
        {locale === 'pt' ? 'Transcrição do trailer' : 'Trailer transcript (Portuguese)'} <span class="mono ml-1 text-[10px] text-stone-400">▸</span>
      </summary>
      <div class="px-3 pb-3 text-[13px] leading-relaxed text-stone-600 dark:text-stone-400">
        {#if locale === 'en'}<p class="mb-2 text-[11.5px] italic">This trailer is narrated in Portuguese.</p>{/if}
        <p class="whitespace-pre-line">{video.transcript}</p>
        <p class="mt-2 text-[11px] text-stone-500 dark:text-stone-500">
          {locale === 'pt' ? 'Imagem' : 'Image'}: {field.cover.credit} · {locale === 'pt' ? 'Narração' : 'Narration'}: Zonos3-Mini (Thiago)
        </p>
      </div>
    </details>
  </section>
{/if}
