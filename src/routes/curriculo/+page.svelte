<script lang="ts">
  import { locale } from '$lib/i18n';
  import { progress, isTopicDone } from '$lib/progress';
  import { getOrderedTopics, resourceCounts, LEVELS, areasByLevel } from '$lib/curriculum';
  import { reveal } from '$lib/reveal';
  import ProgressBar from '$lib/components/ProgressBar.svelte';

  $: ordered = getOrderedTopics($locale);
  $: counts = resourceCounts($locale);
  $: ids = ordered.map((o) => o.topic.id);
  $: totalQuiz = ordered.reduce((n, o) => n + o.topic.quiz.length, 0);

  let q = '';
  let f: 'all' | 'todo' | 'done' = 'all';
  let sort: 'ordem' | 'progresso' | 'az' | 'aulas' = 'ordem';
  let openArea: string | null = null;
  let lucky: string | null = null;

  $: areas = LEVELS.flatMap((l) => areasByLevel($locale, l.id).map((a) => ({ level: l, area: a })));

  function areaDone(area: (typeof areas)[number]['area']): number {
    return area.topics.filter((t) => isTopicDone($progress, t.id, counts[t.id] ?? 0)).length;
  }

  // Seções por nível com áreas filtradas + ordenadas (tudo derivado aqui;
  // o template só lê — sem função no markup).
  $: sections = LEVELS.map((l) => {
    const needle = q.trim().toLowerCase();
    const list = areasByLevel($locale, l.id)
      .filter((a) => {
        if (
          needle &&
          !(
            a.title.toLowerCase().includes(needle) ||
            (a.tagline ?? '').toLowerCase().includes(needle) ||
            a.topics.some(
              (t) =>
                t.title.toLowerCase().includes(needle) ||
                (t.why ?? '').toLowerCase().includes(needle)
            )
          )
        )
          return false;
        const d = areaDone(a);
        if (f === 'done' && d !== a.topics.length) return false;
        if (f === 'todo' && d === a.topics.length) return false;
        return true;
      })
      .map((a) => {
        const done = areaDone(a);
        return {
          area: a,
          done,
          pct: a.topics.length ? Math.round((done / a.topics.length) * 100) : 0,
          complete: done === a.topics.length && a.topics.length > 0
        };
      });
    const sorted = [...list];
    if (sort === 'progresso') sorted.sort((x, y) => y.pct - x.pct);
    else if (sort === 'az') sorted.sort((x, y) => x.area.title.localeCompare(y.area.title));
    else if (sort === 'aulas') sorted.sort((x, y) => y.area.topics.length - x.area.topics.length);
    const tids = list.flatMap((x) => x.area.topics.map((t) => t.id));
    const levelDone = tids.filter((id) => isTopicDone($progress, id, counts[id] ?? 0)).length;
    return { level: l, meta: l[$locale], shown: sorted, tids, levelDone };
  });

  $: visibleCount = sections.reduce((n, s) => n + s.shown.length, 0);
  $: allVisibleIds = sections.flatMap((s) => s.shown.flatMap((x) => x.area.topics.map((t) => t.id)));

  function roll() {
    if (!allVisibleIds.length) {
      lucky = null;
      return;
    }
    lucky = allVisibleIds[Math.floor(Math.random() * allVisibleIds.length)];
  }

  function findTitle(id: string): string {
    for (const s of sections)
      for (const x of s.shown) {
        const t = x.area.topics.find((t) => t.id === id);
        if (t) return t.title;
      }
    return id;
  }

  $: luckyText = lucky ? findTitle(lucky) : '';
</script>

<!-- HERO -->
<section class="hero-bleed text-stone-50">
  <div class="max-w-5xl mx-auto px-4 pt-14 pb-10 sm:pt-16 sm:pb-12">
    <p class="mono text-[11px] uppercase tracking-[0.25em] text-stone-300 mb-4">{$locale === 'pt' ? 'O mapa' : 'The map'}</p>
    <h1 class="serif text-5xl sm:text-6xl font-bold leading-[1.02]">{$locale === 'pt' ? 'Currículo' : 'Curriculum'}</h1>
    <p class="mt-4 text-stone-300 text-base sm:text-lg max-w-2xl leading-relaxed">
      {$locale === 'pt'
        ? 'Escolha uma área e abra as aulas. Aberto, sem cadeado: a ordem é sugestão, cada tópico termina num quiz de 100%.'
        : 'Pick an area and open its lessons. Open, no locks: order is a suggestion, each topic ends in a 100% quiz.'}
    </p>
    <div class="mono mt-6 flex flex-wrap gap-x-8 gap-y-2 text-xs text-stone-300 tabular-nums">
      <span><strong class="text-stone-50 text-base">{ids.length}</strong> {$locale === 'pt' ? 'tópicos' : 'topics'}</span>
      <span><strong class="text-stone-50 text-base">{totalQuiz}</strong> {$locale === 'pt' ? 'questões' : 'questions'}</span>
      <span><strong class="text-stone-50 text-base">100%</strong> {$locale === 'pt' ? 'para passar' : 'to pass'}</span>
    </div>
    <div class="mt-8 grid gap-3 sm:grid-cols-[1fr_auto_auto] sm:items-center max-w-3xl">
      <label class="block">
        <span class="sr-only">{$locale === 'pt' ? 'Buscar área ou aula' : 'Search areas or lessons'}</span>
        <input
          bind:value={q}
          type="search"
          placeholder={$locale === 'pt' ? 'Buscar área ou aula…' : 'Search areas or lessons…'}
          class="w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-[15px] placeholder:text-stone-500 outline-none focus:border-white/60 transition-colors"
        />
      </label>
      <div class="flex gap-2" role="group" aria-label={$locale === 'pt' ? 'Filtro' : 'Filter'}>
        {#each [{ id: 'all', label: $locale === 'pt' ? 'Todos' : 'All' }, { id: 'todo', label: $locale === 'pt' ? 'Pendentes' : 'To do' }, { id: 'done', label: $locale === 'pt' ? 'Concluídos' : 'Done' }] as opt}
          <button
            on:click={() => (f = opt.id as typeof f)}
            aria-pressed={f === opt.id}
            class="mono rounded-lg border px-4 py-2.5 text-xs font-bold transition-colors {f === opt.id ? 'bg-stone-50 text-stone-950 border-stone-50' : 'border-white/25 text-stone-300 hover:border-white/60'}"
          >{opt.label}</button>
        {/each}
      </div>
      <div class="flex gap-2 items-center">
        <label class="mono text-[11px] uppercase tracking-[0.2em] text-stone-400" for="sort">{$locale === 'pt' ? 'Ordem' : 'Sort'}</label>
        <select
          id="sort"
          bind:value={sort}
          class="mono rounded-lg border border-white/25 bg-transparent px-3 py-2.5 text-xs font-bold text-stone-200 outline-none focus:border-white/60 transition-colors [&>option]:text-stone-900"
        >
          <option value="ordem">{$locale === 'pt' ? 'Sugerida' : 'Suggested'}</option>
          <option value="progresso">{$locale === 'pt' ? 'Progresso' : 'Progress'}</option>
          <option value="az">A–Z</option>
          <option value="aulas">{$locale === 'pt' ? 'Aulas' : 'Lessons'}</option>
        </select>
        <button
          on:click={roll}
          title={$locale === 'pt' ? 'Aula aleatória' : 'Random lesson'}
          aria-label={$locale === 'pt' ? 'Me surpreenda' : 'Surprise me'}
          class="mono rounded-lg border border-white/25 px-3 py-2.5 text-xs font-bold text-stone-200 hover:border-white/60 hover:rotate-12 transition-all"
        >🎲</button>
      </div>
    </div>
    {#if luckyText}
      <a href="/topic/{lucky}" class="inline-block mt-4 rounded-xl bg-stone-50 text-stone-950 font-bold text-sm px-5 py-3 hover:opacity-90 transition-opacity">
        🎲 {luckyText} →
      </a>
    {:else if q.trim() || f !== 'all'}
      <p class="mono mt-4 text-xs text-stone-400 tabular-nums">{visibleCount} {$locale === 'pt' ? 'áreas' : 'areas'}</p>
    {/if}
  </div>
</section>

<!-- GALERIA DE ÁREAS -->
<div class="max-w-5xl mx-auto px-4 py-10">
  {#each sections as s, li}
    {#if s.shown.length > 0}
      <section class="mb-12" aria-label={s.meta.name}>
        <div use:reveal class="reveal flex items-baseline gap-3 flex-wrap">
          <span class="mono text-xs text-stone-500 dark:text-stone-400 tabular-nums">{String(li + 1).padStart(2, '0')}</span>
          <h2 class="serif text-2xl sm:text-3xl font-bold">{s.meta.name}</h2>
          <span class="mono ml-auto text-xs text-stone-500 tabular-nums">{s.levelDone}/{s.tids.length}</span>
        </div>
        <div class="mt-2 max-w-xs"><ProgressBar value={s.tids.length ? Math.round((s.levelDone / s.tids.length) * 100) : 0} /></div>
        {#if s.levelDone === s.tids.length && s.tids.length > 0}
          <a href="/quiz/{s.level.id}" class="inline-block mt-3 rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm px-5 py-2.5 hover:opacity-90 transition-opacity">
            {$locale === 'pt' ? 'Quiz final do nível' : 'Level final quiz'} →
          </a>
        {/if}
        <div class="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {#each s.shown as x, ai}
            {@const open = openArea === x.area.id}
            <div
              use:reveal={{ delay: (ai % 6) * 50 }}
              class="reveal rounded-2xl border-2 transition-all bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass {open ? 'border-stone-900 dark:border-stone-100 sm:col-span-2 lg:col-span-3' : x.complete ? 'border-stone-900 dark:border-stone-100' : 'border-transparent'}"
            >
              <button
                on:click={() => (openArea = open ? null : x.area.id)}
                aria-expanded={open}
                class="w-full text-left p-5 cursor-pointer"
              >
                <div class="flex items-center gap-2.5">
                  <span class="mono text-sm" aria-hidden="true">{x.area.icon}</span>
                  <span class="mono ml-auto text-[11px] text-stone-500 tabular-nums">{x.done}/{x.area.topics.length} · {x.pct}%</span>
                  <span class="mono text-xs text-stone-400 transition-transform {open ? 'rotate-180' : ''}" aria-hidden="true">▾</span>
                </div>
                <p class="font-bold text-[17px] leading-snug mt-2">
                  {#if x.complete}<span aria-hidden="true">✓ </span>{/if}{x.area.title}
                </p>
                <p class="text-[13px] text-stone-600 dark:text-stone-400 mt-1 leading-relaxed line-clamp-2">{x.area.tagline}</p>
                <div class="mt-3"><ProgressBar value={x.pct} /></div>
              </button>
              {#if open}
                <div class="px-5 pb-5">
                  <ol class="grid gap-1 border-t border-stone-200 dark:border-stone-800 pt-3 sm:grid-cols-2">
                    {#each x.area.topics as t, ti}
                      {@const tDone = isTopicDone($progress, t.id, counts[t.id] ?? 0)}
                      <li>
                        <a
                          href="/topic/{t.id}"
                          class="group/lesson flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[13px] transition-colors hover:bg-stone-200/60 dark:hover:bg-white/5"
                        >
                          <span class="mono text-[10px] tabular-nums w-6 shrink-0 {tDone ? 'text-stone-900 dark:text-stone-100 font-bold' : 'text-stone-400'}">
                            {tDone ? '✓' : String(ti + 1).padStart(2, '0')}
                          </span>
                          <span class="{tDone ? 'text-stone-500 dark:text-stone-400' : 'font-medium'} group-hover/lesson:underline underline-offset-4 line-clamp-1">{t.title}</span>
                        </a>
                      </li>
                    {/each}
                  </ol>
                  <a href="/area/{x.area.id}" class="inline-block mt-3 text-[13px] font-semibold underline underline-offset-4 hover:opacity-80">
                    {$locale === 'pt' ? 'Abrir página da área →' : 'Open area page →'}
                  </a>
                </div>
              {/if}
            </div>
          {/each}
        </div>
      </section>
    {/if}
  {/each}

  {#if visibleCount === 0}
    <p class="rounded-xl border border-stone-200 dark:border-stone-800 p-6 text-sm text-stone-600 dark:text-stone-400">
      {$locale === 'pt' ? 'Nada por aqui — ajuste a busca ou o filtro.' : 'Nothing here — adjust the search or filter.'}
    </p>
  {/if}
</div>
