<script lang="ts">
  import { onMount } from 'svelte';
  import { locale, t } from '$lib/i18n';
  import { progress, isTopicDone } from '$lib/progress';
  import { resourceCounts } from '$lib/curriculum';
  import { SEMESTERS, semesterScore, isSemesterOpen, isSemesterDone, phaseOrder } from '$lib/semesters';
  import { reviewUnlock } from '$lib/unlock';
  import { reveal } from '$lib/reveal';
  import ProgressBar from '$lib/components/ProgressBar.svelte';
  import ReviewUnlock from '$lib/components/ReviewUnlock.svelte';

  $: counts = resourceCounts($locale);
  $: allIds = phaseOrder();
  $: doneAll = allIds.filter((id) => isTopicDone($progress, id, counts[id] ?? 0)).length;
  $: pctAll = allIds.length ? Math.round((doneAll / allIds.length) * 100) : 0;
  $: nextId = allIds.find((id) => !isTopicDone($progress, id, counts[id] ?? 0));
  $: nextSem = SEMESTERS.find((s) => s.topicIds.includes(nextId ?? ''));
  $: donePhases = SEMESTERS.filter((s) => isSemesterDone($progress, counts, s.id)).length;

  // Leva o trilho até a fase atual ao abrir a página.
  onMount(() => {
    document.getElementById('fase-atual')?.scrollIntoView({ inline: 'center', block: 'nearest' });
  });

  // Arrastar com o mouse (desktop não tem gesto de scroll horizontal).
  let rail: HTMLElement | null = null;
  let dragging = false;
  let dragMoved = false;
  let startX = 0;
  let startLeft = 0;

  function onDown(e: PointerEvent) {
    if (e.pointerType !== 'mouse' || !rail) return;
    dragging = true;
    dragMoved = false;
    startX = e.clientX;
    startLeft = rail.scrollLeft;
  }
  function onMove(e: PointerEvent) {
    if (!dragging || !rail) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 6) {
      dragMoved = true;
      rail.classList.add('is-drag');
    }
    if (dragMoved) rail.scrollLeft = startLeft - dx;
  }
  function endDrag() {
    dragging = false;
    rail?.classList.remove('is-drag');
  }
  // Depois de arrastar, o click no card seria disparado — engole ele.
  function swallowIfDrag(e: MouseEvent) {
    if (dragMoved) {
      e.preventDefault();
      e.stopPropagation();
      dragMoved = false;
    }
  }
  function nudge(dir: 1 | -1) {
    rail?.scrollBy({ left: dir * 300, behavior: 'smooth' });
  }
  function onKeys(e: KeyboardEvent) {
    if (e.key === 'ArrowRight') nudge(1);
    else if (e.key === 'ArrowLeft') nudge(-1);
    else return;
    e.preventDefault();
  }
  $: railIndex = nextSem ? SEMESTERS.indexOf(nextSem) : 0;
</script>

<svelte:head>
  <title>Circuito · know-your-cs</title>
</svelte:head>

<div class="max-w-4xl mx-auto px-4">
  <!-- CIRCUITO: hero próprio, nada a ver com a home -->
  <header class="pt-10 pb-2">
    <div class="rounded-3xl hero-dark text-stone-50 dark:bg-[#eef3f6] dark:text-stone-950 p-6 sm:p-8 relative overflow-hidden">
      <p class="mono text-[11px] uppercase tracking-[0.25em] opacity-70">{$locale === 'pt' ? 'Circuito' : 'Circuit'} · {SEMESTERS.length} {$locale === 'pt' ? 'fases' : 'phases'} · {allIds.length} {$t('topics')}</p>
      <h1 class="serif text-3xl sm:text-5xl leading-[1.05] mt-2 font-bold">
        {$t('exp_title_a')}<br />{$t('exp_title_b')}
      </h1>
      <p class="mt-3 text-sm sm:text-base opacity-80 leading-relaxed max-w-2xl">{$t('exp_lede')}</p>
      <div class="mt-5 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <div class="flex items-center gap-2">
            {#each SEMESTERS as s, i}
              {@const done = isSemesterDone($progress, counts, s.id)}
              {@const isNext = nextSem?.id === s.id}
              <span
                title={s[$locale].name}
                class="h-2 flex-1 rounded-full {done ? 'bg-stone-50 dark:bg-stone-950' : isNext ? 'bg-stone-50/40 dark:bg-stone-950/40 animate-soft-pulse' : 'bg-stone-50/20 dark:bg-stone-950/20'}"
              ></span>
            {/each}
          </div>
          <p class="mono mt-2 text-[11px] uppercase tracking-[0.15em] opacity-70 tabular-nums">
            {donePhases}/{SEMESTERS.length} {$locale === 'pt' ? 'fases' : 'phases'} · {doneAll}/{allIds.length} · {pctAll}%
          </p>
        </div>
        {#if nextSem}
          <a
            href="/semestre/{nextSem.id}"
            class="rounded-xl bg-stone-50 text-stone-950 dark:bg-stone-950 dark:text-stone-50 font-bold text-sm px-5 py-3 text-center hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            {$t('exp_next')}: {nextSem[$locale].name} →
          </a>
        {/if}
      </div>
    </div>
  </header>

  <div class="mt-5 mb-5"><ReviewUnlock /></div>

  <!-- TRILHO HORIZONTAL: estações com corrente animada -->
  <div class="mt-2 flex items-center gap-2">
    <p class="mono text-[10px] uppercase tracking-[0.2em] text-stone-500 mr-auto">
      {$locale === 'pt' ? 'Arraste para explorar' : 'Drag to explore'}
    </p>
    <button
      type="button"
      on:click={() => nudge(-1)}
      aria-label={$locale === 'pt' ? 'Fases anteriores' : 'Previous phases'}
      class="w-9 h-9 rounded-full border-2 border-stone-300 dark:border-stone-700 grid place-items-center font-bold hover:border-stone-900 dark:hover:border-stone-100 transition-colors"
    >‹</button>
    <button
      type="button"
      on:click={() => nudge(1)}
      aria-label={$locale === 'pt' ? 'Próximas fases' : 'Next phases'}
      class="w-9 h-9 rounded-full border-2 border-stone-300 dark:border-stone-700 grid place-items-center font-bold hover:border-stone-900 dark:hover:border-stone-100 transition-colors"
    >›</button>
  </div>
  <div
    bind:this={rail}
    role="slider"
    tabindex="0"
    aria-label={$locale === 'pt' ? 'Fases do circuito' : 'Circuit phases'}
    aria-valuemin={0}
    aria-valuemax={SEMESTERS.length - 1}
    aria-valuenow={railIndex}
    aria-valuetext={nextSem ? nextSem[$locale].name : ''}
    on:pointerdown={onDown}
    on:pointermove={onMove}
    on:pointerup={endDrag}
    on:pointerleave={endDrag}
    on:keydown={onKeys}
    on:click|capture={swallowIfDrag}
    class="rail-drag overflow-x-auto -mx-4 px-4 pb-4"
  >
    <ol use:reveal class="reveal relative flex w-max gap-3">
      <span aria-hidden="true" class="flow-line absolute left-2 right-2 top-[7px] h-[3px]"></span>
      {#each SEMESTERS as sem, i}
        {@const sc = semesterScore($progress, counts, sem.id)}
        {@const open = $reviewUnlock || isSemesterOpen($progress, counts, sem.id)}
        {@const full = sc.done === sc.total && sc.total > 0}
        {@const isNext = nextSem?.id === sem.id}
        {@const meta = sem[$locale]}
        {@const pct = sc.total ? Math.round((sc.done / sc.total) * 100) : 0}
        <li id={isNext ? 'fase-atual' : undefined} class="w-60 shrink-0 flex flex-col items-center">
          <span
            aria-hidden="true"
            title={full
              ? ($locale === 'pt' ? 'Contato fechado · fase 100%' : 'Closed contact · phase 100%')
              : isNext
                ? ($locale === 'pt' ? 'Estágio energizado · em andamento' : 'Live stage · in progress')
                : ($locale === 'pt' ? 'Circuito aberto · feche a fase anterior' : 'Open circuit · finish the previous phase')}
            class="w-4 h-4 rounded-full shrink-0 {full
              ? 'bg-stone-900 dark:bg-stone-100'
              : isNext
                ? 'bg-stone-100 dark:bg-stone-950 border-[3px] border-stone-900 dark:border-stone-100 animate-soft-pulse'
                : 'bg-stone-100 dark:bg-stone-950 border-2 border-dashed border-stone-400 dark:border-stone-600'}"
          ></span>
          {#if open}
            <a
              href="/semestre/{sem.id}"
              class="group mt-3 w-full rounded-2xl border-2 p-4 transition-all hover:-translate-y-0.5 {full || isNext ? 'border-stone-900 dark:border-stone-100 bg-[#faf6ee] dark:bg-stone-900/40 glass' : 'border-stone-200 dark:border-stone-800 bg-[#faf6ee] dark:bg-stone-900/40 glass hover:border-stone-400 dark:hover:border-stone-600'}"
            >
              <span class="flex items-center gap-2">
                <span class="w-9 h-9 rounded-xl grid place-items-center font-bold tabular-nums text-xs shrink-0 {full || isNext ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900' : 'border-2 border-stone-300 dark:border-stone-700 text-stone-500'}">
                  {full ? '✓' : isNext ? '▶' : String(i).padStart(2, '0')}
                </span>
                <span class="mono text-[10px] text-stone-500 tabular-nums ml-auto">F{i} · {sc.done}/{sc.total}</span>
              </span>
              <span class="block font-bold text-[15px] leading-snug mt-2 min-h-[42px] group-hover:underline underline-offset-4">{meta.name}</span>
              <span class="block text-xs text-stone-600 dark:text-stone-400 leading-snug line-clamp-2 min-h-[32px]">{meta.tagline}</span>
              <span class="block mt-2"><ProgressBar value={pct} /></span>
              <span class="mono block mt-1.5 text-[10px] uppercase tracking-[0.15em] text-stone-500 tabular-nums">
                {full ? ($locale === 'pt' ? 'Contato fechado' : 'Closed contact') : isNext ? ($locale === 'pt' ? 'Energizada' : 'Live') : `${pct}%`}
              </span>
            </a>
          {:else}
            <div
              class="mt-3 w-full rounded-2xl border border-dashed border-stone-300 dark:border-stone-700 p-4 opacity-60"
              title={$t('unlock_hint')}
            >
              <span class="flex items-center gap-2">
                <span class="w-9 h-9 rounded-xl border-2 border-stone-300 dark:border-stone-700 grid place-items-center text-stone-400 text-xs shrink-0">🔒</span>
                <span class="mono text-[10px] text-stone-400 ml-auto">F{i}</span>
              </span>
              <span class="block font-bold text-[15px] leading-snug mt-2 min-h-[42px]">{meta.name}</span>
              <span class="block text-xs text-stone-600 dark:text-stone-400 leading-snug line-clamp-2 min-h-[32px]">{meta.tagline}</span>
            </div>
          {/if}
        </li>
      {/each}
    </ol>
  </div>

  <a href="/curriculo" class="inline-block mt-6 mb-2 text-sm font-semibold underline underline-offset-4 hover:opacity-80">
    {$t('full_map')}
  </a>
</div>
