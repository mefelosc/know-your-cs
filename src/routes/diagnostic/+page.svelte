<script lang="ts">
  import { locale } from '$lib/i18n';
  import { getAreas } from '$lib/curriculum';
  import { diagnosticItems } from '$lib/curriculum';
  import { recordDiagnostic, recordTopicScore } from '$lib/progress';
  import { getRank } from '$lib/ranks';
  import RankBadge from '$lib/components/RankBadge.svelte';
  import type { QuizQuestion } from '$lib/types';

  $: areas = getAreas($locale);
  $: items = diagnosticItems();

  // monta perguntas localizadas a partir dos ids estáveis
  $: questions = items
    .map((it) => {
      const area = areas.find((a) => a.id === it.areaId);
      const topic = area?.topics.find((t) => t.id === it.topicId);
      const q = topic?.quiz.find((x) => x.id === it.questionId);
      return q ? { ...q, _areaId: it.areaId, _topicId: it.topicId, _areaTitle: area?.title ?? it.areaId } : null;
    })
    .filter(Boolean) as (QuizQuestion & { _areaId: string; _topicId: string; _areaTitle: string })[];

  let idx = 0;
  let selected: number | null = null;
  let checked = false;
  let perAreaCorrect: Record<string, number> = {};
  let perAreaTotal: Record<string, number> = {};
  let finished = false;

  $: q = questions[idx];
  $: total = questions.length;

  // conta totais por área (para % mesmo sem acerto)
  $: {
    const t: Record<string, number> = {};
    for (const x of questions) t[x._areaId] = (t[x._areaId] ?? 0) + 1;
    perAreaTotal = t;
  }

  function choose(i: number) {
    if (checked) return;
    selected = i;
  }

  function check() {
    if (selected === null || !q) return;
    checked = true;
    if (selected === q.correctIndex) perAreaCorrect[q._areaId] = (perAreaCorrect[q._areaId] ?? 0) + 1;
  }

  function next() {
    if (idx + 1 >= total) {
      finished = true;
      const scores: Record<string, number> = {};
      for (const areaId of Object.keys(perAreaTotal)) {
        scores[areaId] = Math.round(((perAreaCorrect[areaId] ?? 0) / perAreaTotal[areaId]) * 100);
      }
      recordDiagnostic(scores);
    } else {
      idx += 1;
      selected = null;
      checked = false;
    }
  }

  function restart() {
    idx = 0;
    selected = null;
    checked = false;
    perAreaCorrect = {};
    finished = false;
  }

  $: areaResults = finished
    ? Object.keys(perAreaTotal).map((areaId) => {
        const pct = Math.round(((perAreaCorrect[areaId] ?? 0) / perAreaTotal[areaId]) * 100);
        const area = areas.find((a) => a.id === areaId);
        return { areaId, pct, title: area?.title ?? areaId, icon: area?.icon ?? '•', rank: getRank(pct) };
      }).sort((a, b) => a.pct - b.pct)
    : [];
  $: global = finished && areaResults.length ? Math.round(areaResults.reduce((s, r) => s + r.pct, 0) / areaResults.length) : 0;
</script>

<div class="max-w-3xl mx-auto px-4 pt-10 pb-8">
  <p class="text-[11px] font-bold uppercase tracking-widest text-cyan-300">{$locale === 'pt' ? 'Diagnóstico · ~10 min · 16 questões' : 'Diagnostic · ~10 min · 16 questions'}</p>
  <h1 class="text-3xl font-black tracking-tight mt-2">{$locale === 'pt' ? 'Descubra seu nível real' : 'Find your real level'}</h1>
  <p class="text-slate-400 text-sm mt-2">{$locale === 'pt' ? '2 perguntas por área, só múltipla escolha. Errou? Ótimo — é o mapa do que revisar.' : '2 questions per area, multiple choice only. Missed? Great — that is your review map.'}</p>

  {#if !finished && q}
    <div class="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
      <div class="flex items-center gap-3 mb-4">
        <div class="h-2 flex-1 rounded-full bg-white/10 overflow-hidden">
          <div class="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all" style="width: {Math.round((idx / total) * 100)}%"></div>
        </div>
        <span class="text-xs text-slate-400 tabular-nums">{idx + 1}/{total}</span>
      </div>
      <p class="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-1.5">{q._areaTitle}</p>
      <h3 class="text-lg font-semibold leading-snug mb-4">{q.question}</h3>
      <div class="grid gap-2.5">
        {#each q.options as opt, i}
          {@const isSel = selected === i}
          {@const ok = checked && i === q.correctIndex}
          {@const bad = checked && isSel && i !== q.correctIndex}
          <button
            on:click={() => choose(i)} disabled={checked}
            class="text-left rounded-xl border px-4 py-3 text-sm transition-all {ok ? 'border-emerald-400 bg-emerald-400/10 text-emerald-100' : ''} {bad ? 'border-rose-400 bg-rose-400/10 text-rose-100' : ''} {!checked && isSel ? 'border-cyan-300 bg-cyan-300/10 text-white' : ''} {!checked && !isSel ? 'border-white/10 bg-white/[0.03] text-slate-200 hover:border-white/25' : ''}"
          ><span class="inline-flex items-center gap-3"><span class="w-6 h-6 rounded-lg border border-white/15 flex items-center justify-center text-xs font-bold">{String.fromCharCode(65 + i)}</span>{opt}</span></button>
        {/each}
      </div>
      {#if checked}
        <div class="animate-pop-in mt-4 rounded-xl border px-4 py-3 text-sm {selected === q.correctIndex ? 'border-emerald-400/40 bg-emerald-400/10' : 'border-white/10 bg-white/[0.04]'}">
          <p class="text-slate-300 leading-relaxed">{q.explanation}</p>
        </div>
      {/if}
      <div class="mt-4">
        {#if !checked}
          <button on:click={check} disabled={selected === null} class="w-full rounded-xl bg-cyan-400 text-slate-950 font-bold text-sm py-3 disabled:opacity-30 hover:bg-cyan-300">{$locale === 'pt' ? 'Verificar' : 'Check'}</button>
        {:else}
          <button on:click={next} class="w-full rounded-xl bg-white text-slate-950 font-bold text-sm py-3 hover:bg-slate-200">{idx + 1 >= total ? ($locale === 'pt' ? 'Ver resultado' : 'See result') : ($locale === 'pt' ? 'Próxima' : 'Next')}</button>
        {/if}
      </div>
    </div>
  {:else if finished}
    <div class="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center">
      <p class="text-[11px] font-bold uppercase tracking-widest text-slate-500">{$locale === 'pt' ? 'Rank global sugerido' : 'Suggested global rank'}</p>
      <div class="mt-2 flex justify-center"><RankBadge score={global} size="lg" /></div>
      <p class="text-sm text-slate-400 mt-3">{$locale === 'pt' ? 'Comece pelas áreas mais baixas. Meta por tópico: ≥70%.' : 'Start with the lowest areas. Goal per topic: ≥70%.'}</p>
      <div class="mt-5 grid gap-2 text-left">
        {#each areaResults as r}
          <a href="/area/{r.areaId}" class="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 hover:border-cyan-300/40 transition-all">
            <span class="text-2xl">{r.icon}</span>
            <span class="flex-1 text-sm font-semibold">{r.title}</span>
            <RankBadge score={r.pct} size="sm" />
          </a>
        {/each}
      </div>
      <div class="mt-5 flex gap-2 justify-center">
        <button on:click={restart} class="rounded-xl border border-white/15 text-sm font-bold px-5 py-2.5 hover:bg-white/5">↺ {$locale === 'pt' ? 'Refazer' : 'Retry'}</button>
        <a href="/" class="rounded-xl bg-cyan-400 text-slate-950 text-sm font-bold px-5 py-2.5 hover:bg-cyan-300">{$locale === 'pt' ? 'Ver trilhas →' : 'See tracks →'}</a>
      </div>
    </div>
  {/if}
</div>
