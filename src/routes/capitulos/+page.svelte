<script lang="ts">
  import { locale, t } from '$lib/i18n';
  import { progress, isTopicDone } from '$lib/progress';
  import { resourceCounts } from '$lib/curriculum';
  import { SEMESTERS, semesterScore, isSemesterOpen, isSemesterDone, isTopicOpen, phaseOrder } from '$lib/semesters';
  import { getTopic } from '$lib/curriculum';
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
</script>

<svelte:head>
  <title>Circuito · know-your-cs</title>
</svelte:head>

<div class="max-w-4xl mx-auto px-4">
  <!-- CIRCUITO: hero próprio, nada a ver com a home -->
  <header class="pt-10 pb-2">
    <div class="rounded-3xl bg-stone-950 text-stone-50 dark:bg-white dark:text-stone-950 p-6 sm:p-8 relative overflow-hidden">
      <p class="mono text-[11px] uppercase tracking-[0.25em] opacity-70">{$t('exp_kicker')}</p>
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

  <section class="mt-6 rounded-2xl border border-stone-200 dark:border-stone-800 p-4 sm:p-5">
    <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500">{$t('exp_how_t')}</p>
    <div class="mt-2 grid gap-2 sm:grid-cols-3 text-[13px] leading-relaxed text-stone-600 dark:text-stone-400">
      <p><strong class="text-stone-900 dark:text-stone-100">01 · {$t('ritual_line')}</strong><br />{$t('exp_ritual')}</p>
      <p><strong class="text-stone-900 dark:text-stone-100">02 · 100%</strong><br />{$t('chapters_sub')}</p>
      <p><strong class="text-stone-900 dark:text-stone-100">03 · ∑</strong><br />{$t('exp_parallel')}</p>
    </div>
  </section>

  <div class="mt-5 mb-5"><ReviewUnlock /></div>

  <!-- BARRAMENTO DO CIRCUITO: trilho vertical com um nó por fase + aulas derivadas -->
  <ol use:reveal class="reveal relative ml-2 pl-10 grid">
    {#each SEMESTERS as sem, i}
      {@const sc = semesterScore($progress, counts, sem.id)}
      {@const open = $reviewUnlock || isSemesterOpen($progress, counts, sem.id)}
      {@const full = sc.done === sc.total && sc.total > 0}
      {@const isNext = nextSem?.id === sem.id}
      {@const meta = sem[$locale]}
      {@const pct = sc.total ? Math.round((sc.done / sc.total) * 100) : 0}
      {@const firstTodo = sem.topicIds.find((id) => !isTopicDone($progress, id, counts[id] ?? 0))}
      {@const nodeTitle = full
        ? ($locale === 'pt' ? 'Contato fechado · fase 100%' : 'Closed contact · phase 100%')
        : isNext
          ? ($locale === 'pt' ? 'Estágio energizado · em andamento' : 'Live stage · in progress')
          : ($locale === 'pt' ? 'Circuito aberto · feche a fase anterior' : 'Open circuit · finish the previous phase')}
      <li class="relative pb-8 last:pb-0">
        <!-- segmento do trilho até o próximo estágio -->
        {#if i < SEMESTERS.length - 1}
          <span
            aria-hidden="true"
            class="absolute top-6 bottom-0 w-0.5 {full
              ? 'left-[7px] bg-stone-900 dark:bg-stone-100'
              : 'left-[6px] border-l-2 border-dashed border-stone-300 dark:border-stone-700'}"
          ></span>
        {/if}
        <!-- nó do estágio -->
        <span
          aria-hidden="true"
          title={nodeTitle}
          class="absolute top-1 left-0 w-4 h-4 rounded-full {full
            ? 'bg-stone-900 dark:bg-stone-100'
            : isNext
              ? 'bg-stone-100 dark:bg-stone-950 border-[3px] border-stone-900 dark:border-stone-100 animate-soft-pulse'
              : 'bg-stone-100 dark:bg-stone-950 border-2 border-dashed border-stone-400 dark:border-stone-600'}"
        ></span>
        {#if open}
          <div>
            <a
              href="/semestre/{sem.id}"
              class="group grid grid-cols-[52px_1fr_auto] gap-4 items-center rounded-2xl border-2 p-4 sm:p-5 transition-colors {full || isNext ? 'border-stone-900 dark:border-stone-100 bg-white dark:bg-stone-900/40' : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/40 hover:border-stone-400 dark:hover:border-stone-600'}"
            >
              <span class="flex flex-col items-center gap-1">
                <span class="w-12 h-12 rounded-2xl grid place-items-center font-bold tabular-nums text-lg {full || isNext ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900' : 'border-2 border-stone-300 dark:border-stone-700 text-stone-500'} {isNext && !full ? 'animate-soft-pulse' : ''}">
                  {full ? '✓' : isNext ? '▶' : String(i).padStart(2, '0')}
                </span>
                <span class="mono text-[10px] text-stone-500 tabular-nums">F{i}</span>
              </span>
              <span class="min-w-0">
                <span class="mono text-[10px] uppercase tracking-[0.2em] text-stone-500 tabular-nums">
                  {full ? ($locale === 'pt' ? 'Contato fechado' : 'Closed contact') : isNext ? ($locale === 'pt' ? 'Estágio energizado' : 'Live stage') : ($locale === 'pt' ? 'Fase' : 'Phase')} · {pct}%
                </span>
                <span class="block font-bold text-base sm:text-lg leading-snug mt-0.5 group-hover:underline underline-offset-4">{meta.name}</span>
                <span class="block text-[13px] text-stone-600 dark:text-stone-400 mt-0.5 leading-relaxed">{meta.tagline}</span>
                <span class="mono block text-[11px] text-stone-500 mt-1.5 italic">⌖ {meta.milestone}</span>
                <span class="block mt-2 max-w-sm"><ProgressBar value={pct} /></span>
              </span>
              <span class="text-right shrink-0">
                <span class="mono block font-bold text-sm tabular-nums">{sc.done}/{sc.total}</span>
                <span class="mono block text-[11px] text-stone-500 mt-1 group-hover:translate-x-0.5 transition-transform">{$t('exp_enter')}</span>
              </span>
            </a>
            <!-- aulas derivadas do estágio, de aula em aula -->
            <ol class="mt-2 ml-6 grid gap-0.5 border-l-2 border-stone-200 dark:border-stone-800 pl-2">
              {#each sem.topicIds as tid, j}
                {@const tDone = isTopicDone($progress, tid, counts[tid] ?? 0)}
                {@const tOpen = isTopicOpen($progress, counts, tid)}
                {@const tTitle = getTopic($locale, tid)?.topic.title ?? tid}
                <li>
                  {#if tOpen}
                    <a
                      href="/topic/{tid}"
                      class="group/lesson flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[13px] transition-colors hover:bg-stone-200/60 dark:hover:bg-white/5"
                    >
                      <span class="mono text-[10px] tabular-nums w-6 shrink-0 {tDone ? 'text-stone-900 dark:text-stone-100 font-bold' : tid === firstTodo ? 'text-stone-900 dark:text-stone-100' : 'text-stone-400'}">
                        {tDone ? '✓' : tid === firstTodo ? '▶' : String(j + 1).padStart(2, '0')}
                      </span>
                      <span class="{tDone ? 'text-stone-500 dark:text-stone-400' : 'font-medium'} group-hover/lesson:underline underline-offset-4">{tTitle}</span>
                    </a>
                  {:else}
                    <span
                      class="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[13px] text-stone-400 dark:text-stone-600"
                      title={$t('unlock_hint')}
                    >
                      <span class="mono text-[10px] tabular-nums w-6 shrink-0">🔒</span>
                      <span>{tTitle}</span>
                    </span>
                  {/if}
                </li>
              {/each}
            </ol>
          </div>
        {:else}
          <div
            class="grid grid-cols-[52px_1fr_auto] gap-4 items-center rounded-2xl border border-dashed border-stone-300 dark:border-stone-700 p-4 sm:p-5 opacity-60"
            title={$t('unlock_hint')}
          >
            <span class="flex flex-col items-center gap-1">
              <span class="w-12 h-12 rounded-2xl border-2 border-stone-300 dark:border-stone-700 grid place-items-center text-stone-400">🔒</span>
              <span class="mono text-[10px] text-stone-400 tabular-nums">F{i}</span>
            </span>
            <span class="min-w-0">
              <span class="mono text-[10px] uppercase tracking-[0.2em] text-stone-500">{$t('locked')} · {$locale === 'pt' ? 'circuito aberto' : 'open circuit'}</span>
              <span class="block font-bold text-base">{meta.name}</span>
              <span class="block text-[13px] text-stone-600 dark:text-stone-400 mt-0.5">{meta.tagline}</span>
            </span>
            <span class="mono font-bold text-sm">🔒</span>
          </div>
        {/if}
      </li>
    {/each}
  </ol>

  <a href="/curriculo" class="inline-block mt-6 mb-2 text-sm font-semibold underline underline-offset-4 hover:opacity-80">
    {$t('full_map')}
  </a>
</div>
