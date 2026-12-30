<script lang="ts">
  import type { Locale } from '$lib/i18n';
  import type { FieldProject, GuidedFieldProject } from '$lib/projetos';
  import {
    projectChecks,
    toggleProjectCheck,
    isProjectCheckDone,
    projectChecksProgress
  } from '$lib/projectChecks';
  import {
    projectProgress,
    toggleProject,
    isProjectDone,
    fieldProjectsProgress
  } from '$lib/projectProgress';

  export let fieldId: string;
  export let guided: GuidedFieldProject;
  export let quickIdeas: FieldProject[] = [];
  export let locale: Locale = 'pt';
  /** Em /campo/[id], entra compacto sem repetir cabeçalho gigante de fim de bloco. */
  export let compact = false;

  $: checkStats = projectChecksProgress($projectChecks, fieldId, guided.tests.length);
  $: checkPct = checkStats.total > 0 ? Math.round((checkStats.done / checkStats.total) * 100) : 0;
  $: quickStats = fieldProjectsProgress($projectProgress, fieldId, quickIdeas.length);
</script>

<div class="rounded-2xl border border-stone-200 bg-[#faf6ee]/80 p-5 sm:p-6 dark:border-stone-800 dark:bg-stone-900/45">
  <div class="flex flex-wrap items-start justify-between gap-3">
    <div class="min-w-0 flex-1">
      <p class="mono text-[0.65625rem] font-bold uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200">
        {locale === 'pt' ? 'Projeto principal do campo' : 'Field capstone project'}
      </p>
      <h3 class="serif mt-1 {compact ? 'text-[1.4rem]' : 'text-[1.65rem]'} font-bold leading-tight text-stone-900 dark:text-stone-100">
        {guided.title}
      </h3>
    </div>
    <div class="flex flex-wrap items-center gap-1.5">
      <span class="mono rounded-full border border-stone-300 px-2.5 py-1 text-[0.65625rem] text-stone-600 dark:border-stone-700 dark:text-stone-300">
        ⏱ {guided.timeEstimate}
      </span>
      {#if checkStats.complete}
        <span class="mono rounded-full bg-emerald-600/15 px-2.5 py-1 text-[0.65625rem] font-bold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200">
          ✓ {locale === 'pt' ? 'Validado' : 'Verified'}
        </span>
      {/if}
    </div>
  </div>

  <p class="mt-2 text-[0.875rem] leading-relaxed text-stone-700 dark:text-stone-300">{guided.summary}</p>
  <p class="mono mt-2 text-[0.71875rem] text-stone-500 dark:text-stone-400">
    {locale === 'pt' ? 'Ferramentas:' : 'Tools:'} {guided.tools}
  </p>

  <!-- Passos em ordem sem spoiler -->
  <div class="mt-5">
    <p class="mono text-[0.65625rem] font-bold uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
      {locale === 'pt' ? 'Passos em ordem (sem entregar código pronto)' : 'Ordered milestones (no spoon-fed code)'}
    </p>
    <ol class="mt-2.5 grid gap-2">
      {#each guided.milestones as step, mi}
        <li class="flex items-baseline gap-2.5 rounded-xl border border-stone-200/80 bg-white/70 px-3.5 py-2.5 text-[0.84375rem] leading-snug text-stone-700 dark:border-stone-800 dark:bg-stone-950/50 dark:text-stone-300">
          <span class="mono shrink-0 text-[0.6875rem] font-bold tabular-nums text-amber-700 dark:text-amber-200">
            {String(mi + 1).padStart(2, '0')}
          </span>
          <span>{step}</span>
        </li>
      {/each}
    </ol>
  </div>

  <!-- Casos de teste / critérios de pronto marcáveis -->
  <div class="mt-5">
    <div class="flex flex-wrap items-baseline justify-between gap-2">
      <p class="mono text-[0.65625rem] font-bold uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
        {locale === 'pt' ? 'Casos de teste para conferir na sua máquina' : 'Test cases to verify on your machine'}
      </p>
      <span class="mono text-[0.6875rem] tabular-nums text-stone-600 dark:text-stone-400">
        {checkStats.done}/{checkStats.total} ({checkPct}%)
      </span>
    </div>
    <div class="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800" aria-hidden="true">
      <div
        class="h-full rounded-full transition-all duration-200 {checkStats.complete ? 'bg-emerald-600 dark:bg-emerald-400' : 'bg-amber-600 dark:bg-amber-400'}"
        style="width: {checkPct}%"
      ></div>
    </div>
    <ul class="mt-3 grid gap-2">
      {#each guided.tests as testCase, ti}
        {@const checked = isProjectCheckDone($projectChecks, fieldId, ti)}
        <li>
          <label
            class="flex cursor-pointer items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-[0.84375rem] leading-snug transition-colors {checked
              ? 'border-emerald-600/35 bg-emerald-50/60 text-stone-600 dark:border-emerald-500/30 dark:bg-emerald-950/20 dark:text-stone-400'
              : 'border-stone-200 bg-white/80 text-stone-800 hover:bg-stone-100/70 dark:border-stone-800 dark:bg-stone-950/60 dark:text-stone-200 dark:hover:bg-white/[0.04]'}"
          >
            <input
              type="checkbox"
              {checked}
              on:change={() => projectChecks.update((s) => toggleProjectCheck(s, fieldId, ti))}
              class="mt-0.5 h-[17px] w-[17px] shrink-0 accent-stone-900 dark:accent-stone-100"
            />
            <span class={checked ? 'line-through decoration-stone-400' : ''}>{testCase}</span>
          </label>
        </li>
      {/each}
    </ul>
  </div>

  <!-- Armadilhas e extensões recolhidas para manter leitura limpa -->
  <div class="mt-5 grid gap-2.5 sm:grid-cols-2">
    <details class="rounded-xl border border-stone-200 bg-white/60 dark:border-stone-800 dark:bg-stone-950/40">
      <summary class="flex cursor-pointer list-none items-center justify-between gap-2 px-3.5 py-2.5 text-[0.78125rem] font-semibold text-stone-700 dark:text-stone-300">
        <span>{locale === 'pt' ? 'Armadilhas ao construir' : 'Pitfalls while building'} ({guided.pitfalls.length})</span>
        <span class="mono text-[0.625rem] opacity-60">▸</span>
      </summary>
      <ul class="list-disc space-y-1.5 border-t border-stone-200/80 px-7 py-3 text-[0.8125rem] leading-relaxed text-stone-600 dark:border-stone-800 dark:text-stone-400">
        {#each guided.pitfalls as pit}
          <li>{pit}</li>
        {/each}
      </ul>
    </details>

    <details class="rounded-xl border border-stone-200 bg-white/60 dark:border-stone-800 dark:bg-stone-950/40">
      <summary class="flex cursor-pointer list-none items-center justify-between gap-2 px-3.5 py-2.5 text-[0.78125rem] font-semibold text-stone-700 dark:text-stone-300">
        <span>{locale === 'pt' ? 'Para ir além' : 'Stretch goals'} ({guided.stretch.length})</span>
        <span class="mono text-[0.625rem] opacity-60">▸</span>
      </summary>
      <ul class="list-disc space-y-1.5 border-t border-stone-200/80 px-7 py-3 text-[0.8125rem] leading-relaxed text-stone-600 dark:border-stone-800 dark:text-stone-400">
        {#each guided.stretch as ext}
          <li>{ext}</li>
        {/each}
      </ul>
    </details>
  </div>

  {#if quickIdeas.length}
    <details class="mt-4 rounded-xl border border-stone-200/90 bg-white/40 dark:border-stone-800 dark:bg-white/[0.02]">
      <summary class="flex cursor-pointer list-none items-center justify-between gap-2 px-3.5 py-2.5 text-[0.78125rem] font-semibold text-stone-600 dark:text-stone-400">
        <span>
          {locale === 'pt' ? 'Outras ideias rápidas de prática' : 'More quick practice ideas'} ({quickStats.done}/{quickStats.total})
        </span>
        <span class="mono text-[0.625rem] opacity-60">▸</span>
      </summary>
      <ol class="grid gap-2.5 border-t border-stone-200/80 p-3.5 sm:grid-cols-3 dark:border-stone-800">
        {#each quickIdeas as project, i (project.title)}
          {@const projDone = isProjectDone($projectProgress, fieldId, i)}
          <li>
            <label
              class="flex h-full cursor-pointer flex-col rounded-xl border p-3.5 transition-colors {projDone
                ? 'border-stone-300 bg-stone-100/60 dark:border-stone-700 dark:bg-stone-900/60'
                : 'border-stone-200 bg-white/80 hover:bg-stone-100/70 dark:border-stone-800 dark:bg-stone-950/50 dark:hover:bg-white/5'}"
            >
              <span class="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={projDone}
                  on:change={() => projectProgress.update((s) => toggleProject(s, fieldId, i))}
                  class="h-4 w-4 shrink-0 accent-stone-900 dark:accent-stone-100"
                />
                <span class="text-[0.8125rem] font-bold leading-snug {projDone ? 'text-stone-500 line-through dark:text-stone-400' : ''}">{project.title}</span>
              </span>
              <span class="mt-1.5 text-[0.75rem] leading-relaxed text-stone-600 dark:text-stone-400">{project.desc}</span>
            </label>
          </li>
        {/each}
      </ol>
    </details>
  {/if}
</div>
