<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  type Algo = 'fifo' | 'sjf' | 'rr';
  type Proc = { id: string; arrival: number; burst: number };
  type Seg = { pid: string; idx: number; start: number; end: number; kind: 'run' | 'idle' };
  type Metric = Proc & { completion: number; waiting: number; turnaround: number };

  $: T =
    locale === 'pt'
      ? {
          title: 'Escalonamento de CPU',
          algo: 'algoritmo',
          fifo: 'FIFO',
          sjf: 'SJF',
          rr: 'Round-Robin',
          quantum: 'quantum',
          presets: 'presets',
          convoy: 'comboio',
          simult: 'simultâneo',
          stair: 'escada',
          config: 'processos',
          pid: 'PID',
          arrival: 'chegada',
          burst: 'burst',
          completion: 'fim',
          waiting: 'espera',
          turnaround: 'turnaround',
          avg: 'média',
          step: 'Passo',
          run: 'Rodar tudo',
          reset: 'Reset',
          progress: 'fatias',
          gantt: 'Diagrama de Gantt do escalonamento',
          idle: 'idle',
          empty: 'pressione Passo para desenhar a linha do tempo.',
          fifoNote: 'o primeiro que chega roda até terminar: um burst longo segura a fila (efeito comboio).',
          sjfNote: 'o menor burst entre os prontos roda primeiro: espera média mínima, mas pode haver starvation.',
          rrNote: 'cada processo roda no máximo q unidades: bom tempo de resposta, mais trocas de contexto.',
          hint: 'edite chegada e burst para ver as médias mudarem; o Gantt avança por fatias.'
        }
      : {
          title: 'CPU scheduling',
          algo: 'algorithm',
          fifo: 'FIFO',
          sjf: 'SJF',
          rr: 'Round-Robin',
          quantum: 'quantum',
          presets: 'presets',
          convoy: 'convoy',
          simult: 'simultaneous',
          stair: 'staircase',
          config: 'processes',
          pid: 'PID',
          arrival: 'arrival',
          burst: 'burst',
          completion: 'finish',
          waiting: 'wait',
          turnaround: 'turnaround',
          avg: 'average',
          step: 'Step',
          run: 'Run all',
          reset: 'Reset',
          progress: 'slices',
          gantt: 'Gantt chart of the schedule',
          idle: 'idle',
          empty: 'press Step to draw the timeline.',
          fifoNote: 'first come, first served until completion: one long burst holds the queue (convoy effect).',
          sjfNote: 'shortest burst among ready processes runs first: minimum average wait, but starvation is possible.',
          rrNote: 'each process runs at most q units: good response time, more context switches.',
          hint: 'edit arrival and burst to watch the averages change; the Gantt advances slice by slice.'
        };

  const PRESETS: Proc[][] = [
    [
      { id: 'P1', arrival: 0, burst: 8 },
      { id: 'P2', arrival: 1, burst: 2 },
      { id: 'P3', arrival: 2, burst: 2 },
      { id: 'P4', arrival: 3, burst: 2 }
    ],
    [
      { id: 'P1', arrival: 0, burst: 6 },
      { id: 'P2', arrival: 0, burst: 3 },
      { id: 'P3', arrival: 0, burst: 8 },
      { id: 'P4', arrival: 0, burst: 1 }
    ],
    [
      { id: 'P1', arrival: 0, burst: 3 },
      { id: 'P2', arrival: 1, burst: 4 },
      { id: 'P3', arrival: 2, burst: 2 },
      { id: 'P4', arrival: 3, burst: 1 }
    ]
  ];

  let algo: Algo = 'fifo';
  let quantum = 2;
  let procs: Proc[] = PRESETS[0].map((p) => ({ ...p }));
  let cursor = 0;

  function schedule(input: Proc[], policy: Algo, q: number): { segs: Seg[]; metrics: Metric[] } {
    const clean: Proc[] = input.map((p) => ({
      id: p.id,
      arrival: Math.max(0, Math.floor(Number.isFinite(p.arrival) ? p.arrival : 0)),
      burst: Math.max(1, Math.floor(Number.isFinite(p.burst) ? p.burst : 1))
    }));
    const segs: Seg[] = [];
    const completion = new Map<string, number>();

    if (policy === 'fifo' || policy === 'sjf') {
      const pending = [...clean];
      let time = 0;
      while (pending.length > 0) {
        const ready = pending.filter((p) => p.arrival <= time);
        if (ready.length === 0) {
          const next = pending.reduce((a, b) => (a.arrival <= b.arrival ? a : b));
          segs.push({ pid: 'idle', idx: -1, start: time, end: next.arrival, kind: 'idle' });
          time = next.arrival;
          continue;
        }
        let pick = ready[0];
        for (const p of ready) {
          if (policy === 'sjf') {
            if (p.burst < pick.burst || (p.burst === pick.burst && p.arrival < pick.arrival)) pick = p;
          } else if (p.arrival < pick.arrival) {
            pick = p;
          }
        }
        segs.push({ pid: pick.id, idx: clean.indexOf(pick), start: time, end: time + pick.burst, kind: 'run' });
        time += pick.burst;
        completion.set(pick.id, time);
        pending.splice(pending.indexOf(pick), 1);
      }
    } else {
      const remaining = new Map(clean.map((p) => [p.id, p.burst]));
      const sorted = [...clean].sort((a, b) => a.arrival - b.arrival);
      const queue: Proc[] = [];
      let time = 0;
      let i = 0;
      let done = 0;
      while (done < clean.length) {
        while (i < sorted.length && sorted[i].arrival <= time) queue.push(sorted[i++]);
        if (queue.length === 0) {
          const next = sorted[i];
          segs.push({ pid: 'idle', idx: -1, start: time, end: Math.max(time, next.arrival), kind: 'idle' });
          time = Math.max(time, next.arrival);
          continue;
        }
        const p = queue.shift() as Proc;
        const left = remaining.get(p.id) ?? 0;
        const slice = Math.min(Math.max(1, q), left);
        segs.push({ pid: p.id, idx: clean.indexOf(p), start: time, end: time + slice, kind: 'run' });
        time += slice;
        remaining.set(p.id, left - slice);
        while (i < sorted.length && sorted[i].arrival <= time) queue.push(sorted[i++]);
        if ((remaining.get(p.id) ?? 0) > 0) {
          queue.push(p);
        } else {
          completion.set(p.id, time);
          done += 1;
        }
      }
    }

    const metrics: Metric[] = clean.map((p) => {
      const end = completion.get(p.id) ?? 0;
      const turnaround = end - p.arrival;
      return { ...p, completion: end, turnaround, waiting: turnaround - p.burst };
    });

    return { segs: segs.filter((s) => s.end > s.start), metrics };
  }

  function usePreset(index: number) {
    procs = PRESETS[index].map((p) => ({ ...p }));
    cursor = 0;
  }

  function choose(next: Algo) {
    algo = next;
    cursor = 0;
  }

  $: result = schedule(procs, algo, quantum);
  $: segs = result.segs;
  $: metrics = result.metrics;
  $: metricOf = new Map(metrics.map((m) => [m.id, m]));
  $: total = segs.length > 0 ? segs[segs.length - 1].end : 0;
  $: shown = Math.min(cursor, segs.length);
  $: visible = segs.slice(0, shown);
  $: scale = total > 0 ? 620 / total : 0;
  $: avgWait = metrics.length > 0 ? metrics.reduce((acc, m) => acc + m.waiting, 0) / metrics.length : 0;
  $: avgTurn = metrics.length > 0 ? metrics.reduce((acc, m) => acc + m.turnaround, 0) / metrics.length : 0;

  const OPS = [0.16, 0.11, 0.07, 0.04];
  const AMBER = 'text-amber-600 dark:text-amber-400';
  let ALGO_LABEL: Record<Algo, string>;
  $: ALGO_LABEL = { fifo: T.fifo, sjf: T.sjf, rr: T.rr };
  let ALGO_NOTE: Record<Algo, string>;
  $: ALGO_NOTE = { fifo: T.fifoNote, sjf: T.sjfNote, rr: T.rrNote };
</script>

<div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4">
  <div class="flex flex-wrap items-baseline justify-between gap-2 mb-3">
    <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">{T.title}</p>
    <p class="mono text-xs tabular-nums text-stone-500 dark:text-stone-400">
      {T.avg} · {T.waiting} <strong class={AMBER}>{avgWait.toFixed(1)}</strong> · {T.turnaround} <strong class={AMBER}>{avgTurn.toFixed(1)}</strong>
    </p>
  </div>

  <div class="flex flex-wrap items-end justify-between gap-3">
    <div>
      <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400 mb-1">{T.algo}</p>
      <div class="flex flex-wrap gap-1.5" role="group" aria-label={T.algo}>
        {#each ['fifo', 'sjf', 'rr'] as a}
          <button type="button" aria-pressed={algo === a} on:click={() => choose(a as Algo)}
            class="mono rounded-lg border px-2.5 py-1.5 text-[0.6875rem] font-bold motion-safe:transition-colors {algo === a ? 'border-stone-500 bg-stone-100 dark:bg-white/10 text-stone-900 dark:text-stone-100' : 'border-stone-300 dark:border-stone-700 text-stone-400 dark:text-stone-500 hover:border-stone-500'}"
          >{a === 'fifo' ? T.fifo : a === 'sjf' ? T.sjf : T.rr}</button>
        {/each}
      </div>
    </div>

    <label class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400">
      <span class="block mb-1">{T.quantum} = <strong class={algo === 'rr' ? AMBER : ''}>{quantum}</strong></span>
      <input type="range" min="1" max="4" step="1" bind:value={quantum} disabled={algo !== 'rr'}
        class="w-36 accent-amber-600 disabled:opacity-30" aria-label={T.quantum} />
    </label>

    <div>
      <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400 mb-1">{T.presets}</p>
      <div class="flex flex-wrap gap-1.5">
        {#each [T.convoy, T.simult, T.stair] as label, i}
          <button type="button" on:click={() => usePreset(i)}
            class="mono rounded-lg border border-stone-300 dark:border-stone-700 px-2 py-1 text-[0.625rem] text-stone-600 dark:text-stone-300 hover:border-stone-500 motion-safe:transition-colors"
          >{label}</button>
        {/each}
      </div>
    </div>
  </div>

  <p class="mt-2 text-[0.75rem] leading-relaxed text-stone-500 dark:text-stone-400">{ALGO_NOTE[algo]}</p>

  <div class="mt-3 flex flex-wrap items-center gap-2">
    <button type="button" on:click={() => (cursor = Math.min(cursor + 1, segs.length))} disabled={shown >= segs.length}
      class="mono rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-1.5 text-xs font-bold hover:border-stone-500 disabled:opacity-30 motion-safe:transition-colors"
    >{T.step}</button>
    <button type="button" on:click={() => (cursor = segs.length)} disabled={shown >= segs.length}
      class="mono rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-1.5 text-xs font-bold hover:border-stone-500 disabled:opacity-30 motion-safe:transition-colors"
    >{T.run}</button>
    <button type="button" on:click={() => (cursor = 0)} disabled={cursor === 0}
      class="mono rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-1.5 text-xs font-bold hover:border-stone-500 disabled:opacity-30 motion-safe:transition-colors"
    >{T.reset}</button>
    <span class="mono text-[0.625rem] tabular-nums text-stone-400 dark:text-stone-500">{shown}/{segs.length} {T.progress}</span>
  </div>

  <svg
    viewBox="0 0 700 118"
    class="w-full h-auto mt-3"
    role="img"
    aria-label="{T.gantt}: {ALGO_LABEL[algo]}"
  >
    <title>{T.gantt} · {ALGO_LABEL[algo]}</title>
    <line x1="40" y1="70" x2="660" y2="70" stroke="currentColor" stroke-width="1" opacity="0.2" />
    <line x1="40" y1="70" x2="40" y2="76" stroke="currentColor" stroke-width="1" opacity="0.3" />
    <line x1="660" y1="70" x2="660" y2="76" stroke="currentColor" stroke-width="1" opacity="0.3" />

    {#if shown === 0}
      <text x="350" y="58" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">{T.empty}</text>
    {:else}
      {#each visible as seg, i}
        {@const x1 = 40 + seg.start * scale}
        {@const w = Math.max(2, (seg.end - seg.start) * scale - 2)}
        {@const active = i === visible.length - 1}
        <rect x={x1 + 1} y="32" width={w} height="38" rx="4"
          fill={seg.kind === 'idle' ? 'none' : 'currentColor'}
          fill-opacity={seg.kind === 'idle' ? 0 : active ? 0.14 : OPS[seg.idx] ?? 0.06}
          stroke="currentColor" stroke-width={active ? 1.8 : 1}
          stroke-dasharray={seg.kind === 'idle' ? '3 3' : 'none'}
          class={active ? AMBER : ''} opacity={active ? 1 : 0.55} />
        {#if seg.kind === 'run' && w > 16}
          <text
            x={x1 + 1 + w / 2}
            y="56"
            text-anchor="middle"
            font-size="9"
            font-weight="700"
            fill="currentColor"
            class={active ? AMBER : ''}
            opacity={active ? 1 : 0.7}
            font-family="monospace"
          >{seg.pid}</text>
        {/if}
        {#if seg.kind === 'idle' && w > 24}
          <text x={x1 + 1 + w / 2} y="56" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.35" font-family="monospace">{T.idle}</text>
        {/if}
        <text x={x1 + 1} y="86" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.45" font-family="monospace">{seg.start}</text>
        {#if active}
          <text x={x1 + 1 + w} y="86" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.6" font-family="monospace">{seg.end}</text>
          <line x1={x1 + 1 + w} y1="24" x2={x1 + 1 + w} y2="70" stroke="currentColor" stroke-width="1" class={AMBER} opacity="0.5" stroke-dasharray="2 3" />
        {/if}
      {/each}
    {/if}
  </svg>

  <div class="overflow-x-auto mt-3">
    <table class="w-full mono text-[0.6875rem] tabular-nums">
      <thead>
        <tr class="text-[0.5625rem] uppercase tracking-widest text-stone-400 dark:text-stone-500 text-left">
          <th class="py-1 pr-2 font-medium">{T.pid}</th>
          <th class="py-1 pr-2 font-medium">{T.arrival}</th>
          <th class="py-1 pr-2 font-medium">{T.burst}</th>
          <th class="py-1 pr-2 font-medium">{T.completion}</th>
          <th class="py-1 pr-2 font-medium">{T.waiting}</th>
          <th class="py-1 font-medium">{T.turnaround}</th>
        </tr>
      </thead>
      <tbody>
        {#each procs as p, i}
          {@const m = metricOf.get(p.id)}
          <tr class="text-stone-600 dark:text-stone-300">
            <td class="py-1 pr-2 font-bold">{p.id}</td>
            <td class="py-1 pr-2">
              <input type="number" min="0" max="12" bind:value={procs[i].arrival}
                class="w-14 rounded-md border border-stone-300 dark:border-stone-700 bg-transparent px-1.5 py-0.5 text-[0.6875rem] tabular-nums" aria-label="{p.id} {T.arrival}" />
            </td>
            <td class="py-1 pr-2">
              <input type="number" min="1" max="12" bind:value={procs[i].burst}
                class="w-14 rounded-md border border-stone-300 dark:border-stone-700 bg-transparent px-1.5 py-0.5 text-[0.6875rem] tabular-nums" aria-label="{p.id} {T.burst}" />
            </td>
            <td class="py-1 pr-2">{m ? m.completion : '—'}</td>
            <td class="py-1 pr-2 {m && m.waiting > 0 ? 'text-amber-700 dark:text-amber-300' : ''}">{m ? m.waiting : '—'}</td>
            <td class="py-1">{m ? m.turnaround : '—'}</td>
          </tr>
        {/each}
      </tbody>
      <tfoot>
        <tr class="text-[0.5625rem] uppercase tracking-widest text-stone-400 dark:text-stone-500">
          <td class="py-1 pr-2" colspan="4">{T.avg}</td>
          <td class="py-1 pr-2 font-bold">{avgWait.toFixed(1)}</td>
          <td class="py-1 font-bold">{avgTurn.toFixed(1)}</td>
        </tr>
      </tfoot>
    </table>
  </div>

  <p class="mono mt-2 text-[0.625rem] text-stone-400 dark:text-stone-500">{T.hint}</p>
</div>
