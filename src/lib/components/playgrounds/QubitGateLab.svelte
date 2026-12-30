<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';
  $: pt = locale === 'pt';

  // Vetor de estado real de 2 qubits: [|00>, |01>, |10>, |11>]
  let amp: [number, number, number, number] = [1, 0, 0, 0];
  let history: string[] = ['|00⟩'];

  const INV_SQRT2 = Math.SQRT1_2;

  function applyH0() {
    const [a00, a01, a10, a11] = amp;
    amp = [
      (a00 + a10) * INV_SQRT2,
      (a01 + a11) * INV_SQRT2,
      (a00 - a10) * INV_SQRT2,
      (a01 - a11) * INV_SQRT2
    ];
    history = [...history.slice(-5), 'H(q0)'];
  }

  function applyX0() {
    const [a00, a01, a10, a11] = amp;
    amp = [a10, a11, a00, a01];
    history = [...history.slice(-5), 'X(q0)'];
  }

  function applyZ0() {
    const [a00, a01, a10, a11] = amp;
    amp = [a00, a01, -a10, -a11];
    history = [...history.slice(-5), 'Z(q0)'];
  }

  function applyCnot() {
    // q0 = controle (bit mais significativo), q1 = alvo (bit menos significativo)
    const [a00, a01, a10, a11] = amp;
    amp = [a00, a01, a11, a10];
    history = [...history.slice(-5), 'CNOT(q0→q1)'];
  }

  function resetState() {
    amp = [1, 0, 0, 0];
    history = ['|00⟩'];
  }

  function makeBell() {
    amp = [INV_SQRT2, 0, 0, INV_SQRT2];
    history = ['|00⟩', 'H(q0)', 'CNOT(q0→q1)'];
  }

  const LABELS = ['|00⟩', '|01⟩', '|10⟩', '|11⟩'];
  $: probs = amp.map((a) => Math.round(a * a * 1000) / 10);
  $: isEntangled = Math.abs(amp[0] * amp[3] - amp[1] * amp[2]) > 0.01;
</script>

<div class="space-y-4">
  <div class="flex flex-wrap gap-1.5">
    <button type="button" on:click={applyH0} class="mono rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-bold hover:border-stone-500 dark:border-stone-700">H(q0)</button>
    <button type="button" on:click={applyX0} class="mono rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-bold hover:border-stone-500 dark:border-stone-700">X(q0)</button>
    <button type="button" on:click={applyZ0} class="mono rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-bold hover:border-stone-500 dark:border-stone-700">Z(q0)</button>
    <button type="button" on:click={applyCnot} class="mono rounded-lg bg-stone-900 px-3 py-1.5 text-xs font-bold text-white hover:opacity-90 dark:bg-stone-100 dark:text-stone-900">CNOT(q0→q1)</button>
    <button type="button" on:click={makeBell} class="mono rounded-lg border border-amber-600/50 bg-amber-500/10 px-3 py-1.5 text-xs font-bold text-amber-900 dark:text-amber-200">{pt ? 'Estado de Bell' : 'Bell state'}</button>
    <button type="button" on:click={resetState} class="mono ml-auto rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs text-stone-500 dark:border-stone-700">↺ |00⟩</button>
  </div>

  <p class="mono text-[0.6875rem] text-stone-500 dark:text-stone-400">
    {pt ? 'Circuito:' : 'Circuit:'} {history.join(' → ')}
    {#if isEntangled}
      · <strong class="text-amber-800 dark:text-amber-200">{pt ? 'EMARANHADO (não separável!)' : 'ENTANGLED (non-separable!)'}</strong>
    {/if}
  </p>

  <div class="grid gap-2 sm:grid-cols-4">
    {#each LABELS as lbl, i}
      <div class="rounded-xl border border-stone-200 bg-white/80 p-3 dark:border-stone-800 dark:bg-stone-950/60">
        <div class="mono flex items-baseline justify-between text-xs font-bold">
          <span>{lbl}</span>
          <span class="tabular-nums text-amber-800 dark:text-amber-200">{probs[i]}%</span>
        </div>
        <div class="mt-2 h-2 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800" aria-hidden="true">
          <div class="h-full rounded-full bg-amber-600 dark:bg-amber-400 transition-all" style="width: {probs[i]}%"></div>
        </div>
        <p class="mono mt-1.5 text-[0.65625rem] tabular-nums text-stone-500">α = {amp[i].toFixed(3)}</p>
      </div>
    {/each}
  </div>
</div>
