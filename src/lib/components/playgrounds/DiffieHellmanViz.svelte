<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  type Params = { p: number; g: number };

  const PRESETS: Params[] = [
    { p: 23, g: 5 },
    { p: 47, g: 5 },
    { p: 97, g: 5 }
  ];
  const LAST = 5;

  $: T =
    locale === 'pt'
      ? {
          title: 'Diffie-Hellman sobre Zp',
          subtitle: 'canal público · Eva observa',
          params: 'parâmetros públicos',
          alice: 'Alice',
          bob: 'Bob',
          eve: 'EVA · atacante',
          eveSub: 'lê o canal público',
          waiting: 'aguardando…',
          privateA: 'segredo de Alice',
          privateB: 'segredo de Bob',
          secret: 'secreto',
          public: 'público',
          channel: 'canal público',
          step: 'Passo',
          of: 'de',
          prev: 'Anterior',
          next: 'Próximo',
          reset: 'Reiniciar',
          steps: 'etapas',
          match: 's = {s} dos dois lados ✓',
          matchSub: 'o mesmo segredo, calculado localmente; ele nunca atravessou o canal.',
          mathPending: 'o segredo compartilhado aparece quando Alice e Bob terminam as contas.',
          aliceProof: 'conta da Alice',
          bobProof: 'conta do Bob',
          legend: 'âmbar: valor no canal / segredo final',
          note1: 'Eva conhece p, g, A e B; achar a ou b é o problema do logaritmo discreto.',
          note2: 'com p pequeno dá para testar tudo; em TLS, p tem milhares de bits.',
          note3: 's = B^a = A^b porque (g^b)^a = g^(ab) = (g^a)^b.',
          privateNote: 'a e b nunca são enviados; só A e B viajam.',
          idle: 'Pressione Próximo: Alice escolhe o segredo a e calcula A.',
          notes: [
            'Alice escolhe a = {a} (secreto) e calcula A = {g}^{a} mod {p} = {A}.',
            'A = {A} atravessa o canal público. Eva vê A, p e g — mas não a.',
            'Bob escolhe b = {b}, calcula B = {g}^{b} mod {p} = {B} e envia; Eva também vê B.',
            'Alice recebe B = {B} e calcula s = {B}^{a} mod {p} = {s}, sem enviar nada.',
            'Bob calcula s = {A}^{b} mod {p} = {s}. Os dois chegam ao mesmo segredo; Eva só tem p, g, A e B.'
          ]
        }
      : {
          title: 'Diffie-Hellman over Zp',
          subtitle: 'public channel · Eve watches',
          params: 'public parameters',
          alice: 'Alice',
          bob: 'Bob',
          eve: 'EVE · attacker',
          eveSub: 'reads the public channel',
          waiting: 'waiting…',
          privateA: "Alice's secret",
          privateB: "Bob's secret",
          secret: 'secret',
          public: 'public',
          channel: 'public channel',
          step: 'Step',
          of: 'of',
          prev: 'Previous',
          next: 'Next',
          reset: 'Restart',
          steps: 'steps',
          match: 's = {s} on both sides ✓',
          matchSub: 'the same secret, computed locally; it never crossed the channel.',
          mathPending: 'the shared secret appears when Alice and Bob finish their math.',
          aliceProof: "Alice's math",
          bobProof: "Bob's math",
          legend: 'amber: value on the channel / final secret',
          note1: 'Eve knows p, g, A and B; finding a or b is the discrete logarithm problem.',
          note2: 'with a small p you can try everything; in TLS, p has thousands of bits.',
          note3: 's = B^a = A^b because (g^b)^a = g^(ab) = (g^a)^b.',
          privateNote: 'a and b are never sent; only A and B travel.',
          idle: 'Press Next: Alice picks secret a and computes A.',
          notes: [
            'Alice picks a = {a} (secret) and computes A = {g}^{a} mod {p} = {A}.',
            'A = {A} crosses the public channel. Eve sees A, p and g — but not a.',
            'Bob picks b = {b}, computes B = {g}^{b} mod {p} = {B} and sends it; Eve sees B too.',
            'Alice receives B = {B} and computes s = {B}^{a} mod {p} = {s}, sending nothing.',
            'Bob computes s = {A}^{b} mod {p} = {s}. Both reach the same secret; Eve only has p, g, A and B.'
          ]
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  let p = 23;
  let g = 5;
  let a = 6;
  let b = 15;
  let step = 0;

  function modPow(base: number, exponent: number, mod: number): number {
    let result = 1;
    let b2 = base % mod;
    let e = exponent;
    while (e > 0) {
      if (e & 1) result = (result * b2) % mod;
      b2 = (b2 * b2) % mod;
      e >>= 1;
    }
    return result;
  }

  function go(delta: number) {
    step = Math.min(LAST, Math.max(0, step + delta));
  }

  function usePreset(index: number) {
    p = PRESETS[index].p;
    g = PRESETS[index].g;
    if (a > p - 2) a = p - 2;
    if (b > p - 2) b = p - 2;
    step = 0;
  }

  function fill(text: string, A: number, B: number, s: number): string {
    return text
      .replaceAll('{a}', String(a))
      .replaceAll('{b}', String(b))
      .replaceAll('{g}', String(g))
      .replaceAll('{p}', String(p))
      .replaceAll('{A}', String(A))
      .replaceAll('{B}', String(B))
      .replaceAll('{s}', String(s));
  }

  $: A = modPow(g, a, p);
  $: B = modPow(g, b, p);
  $: sAlice = modPow(B, a, p);
  $: sBob = modPow(A, b, p);
  $: same = sAlice === sBob;
  $: note = step === 0 ? T.idle : fill(T.notes[step - 1], A, B, sAlice);
  $: eveLine = step >= 3 ? `A = ${A} · B = ${B}` : step >= 2 ? `A = ${A}` : T.waiting;
  $: svgAria =
    locale === 'pt'
      ? `Diagrama Diffie-Hellman: Alice guarda a = ${a}, Bob guarda b = ${b}; A e B viajam pelo canal público observado por Eva; no passo ${step} de 5, o segredo compartilhado é ${step >= 5 ? sAlice : 'ainda não calculado'}.`
      : `Diffie-Hellman diagram: Alice keeps a = ${a}, Bob keeps b = ${b}; A and B travel over the public channel watched by Eve; at step ${step} of 5, the shared secret is ${step >= 5 ? sAlice : 'not computed yet'}.`;
</script>

<div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4">
  <div class="flex flex-wrap items-baseline justify-between gap-2 mb-3">
    <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">{T.title}</p>
    <p class="mono text-xs tabular-nums text-stone-500 dark:text-stone-400">{T.step} {step} {T.of} {LAST}</p>
  </div>

  <div class="grid gap-3 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-start">
    <div>
      <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400 mb-1">{T.params}</p>
      <div class="flex flex-wrap gap-1.5" role="group" aria-label={T.params}>
        {#each PRESETS as preset, i}
          <button
            type="button"
            aria-pressed={p === preset.p && g === preset.g}
            on:click={() => usePreset(i)}
            class="mono rounded-lg border px-2.5 py-1.5 text-[0.6875rem] font-bold tabular-nums motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600 {p === preset.p && g === preset.g ? 'border-stone-500 bg-stone-100 text-stone-900 dark:bg-stone-100/10 dark:text-stone-100' : 'border-stone-300 dark:border-stone-700 text-stone-500 dark:text-stone-400 hover:border-stone-500'}"
          >p = {preset.p} · g = {preset.g}</button>
        {/each}
      </div>
      <p class="mono mt-1.5 text-[0.5625rem] text-stone-400 dark:text-stone-500">{T.privateNote}</p>
    </div>

    <div class="grid gap-3 sm:grid-cols-2">
      <div>
        <label for="dh-a" class="mono flex items-baseline justify-between gap-2 text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400 mb-1">
          <span>{T.privateA}</span>
          <strong class="text-xs normal-case tabular-nums text-stone-700 dark:text-stone-200">a = {a}</strong>
        </label>
        <input
          id="dh-a"
          type="range"
          min="2"
          max={p - 2}
          step="1"
          bind:value={a}
          on:input={() => (step = 0)}
          aria-label="{T.privateA}: {a}"
          aria-valuetext={String(a)}
          class="w-full accent-amber-600 cursor-pointer"
        />
      </div>

      <div>
        <label for="dh-b" class="mono flex items-baseline justify-between gap-2 text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400 mb-1">
          <span>{T.privateB}</span>
          <strong class="text-xs normal-case tabular-nums text-stone-700 dark:text-stone-200">b = {b}</strong>
        </label>
        <input
          id="dh-b"
          type="range"
          min="2"
          max={p - 2}
          step="1"
          bind:value={b}
          on:input={() => (step = 0)}
          aria-label="{T.privateB}: {b}"
          aria-valuetext={String(b)}
          class="w-full accent-amber-600 cursor-pointer"
        />
      </div>
    </div>
  </div>

  <svg viewBox="0 0 760 300" class="mt-3 w-full h-auto" role="img" aria-label={svgAria}>
    <title>{T.title}</title>
    <defs>
      <marker id="dh-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
      </marker>
      <marker id="dh-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class={AMBER} />
      </marker>
    </defs>

    <!-- Eva -->
    <rect x="290" y="10" width="180" height="64" rx="9" fill="currentColor" fill-opacity="0.02" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5 4" class={AMBER} />
    <text x="380" y="29" text-anchor="middle" font-size="9.5" font-weight="700" letter-spacing="0.8" fill="currentColor" class={AMBER} font-family="monospace">{T.eve}</text>
    <text x="380" y="43" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.eveSub}</text>
    <text x="380" y="60" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor" class={step >= 2 ? AMBER : MUTED} font-family="monospace">{eveLine}</text>
    <line x1="380" y1="74" x2="380" y2="124" stroke="currentColor" stroke-width="1" stroke-dasharray="3 4" class={AMBER} opacity="0.4" />

    <!-- canal público -->
    <line x1="252" y1="136" x2="508" y2="136" stroke="currentColor" stroke-width="1.4" opacity={step >= 2 ? 0.9 : 0.35} class={step >= 2 ? AMBER : ''} marker-start="url(#dh-arrow)" marker-end="url(#dh-arrow)" />

    <!-- pacote B: Bob -> Alice -->
    {#if step >= 3}
      <rect x="276" y="92" width="76" height="24" rx="6" fill="currentColor" class={AMBER} fill-opacity="0.08" stroke="currentColor" stroke-width="1.4" />
      <text x="314" y="108" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">B = {B}</text>
    {/if}

    <!-- pacote A: Alice -> Bob -->
    {#if step >= 2}
      <rect x="420" y="146" width="76" height="24" rx="6" fill="currentColor" class={AMBER} fill-opacity="0.08" stroke="currentColor" stroke-width="1.4" />
      <text x="458" y="162" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">A = {A}</text>
    {/if}

    <!-- Alice -->
    <rect x="20" y="176" width="220" height="110" rx="10" fill="none" stroke="currentColor" stroke-width="1.6" />
    <text x="36" y="198" font-size="11" font-weight="700" letter-spacing="1" fill="currentColor" font-family="monospace">{T.alice.toUpperCase()}</text>
    <text x="224" y="198" text-anchor="end" font-size="7.5" letter-spacing="0.5" fill="currentColor" class={MUTED} font-family="monospace">{T.secret}</text>
    <text x="36" y="218" font-size="9" fill="currentColor" opacity="0.65" font-family="monospace">a = {a}</text>
    <text x="36" y="240" font-size="9" font-weight="700" fill="currentColor" class={step >= 1 ? AMBER : MUTED} font-family="monospace">
      {step >= 1 ? `A = ${g}^${a} mod ${p} = ${A}` : 'A = —'}
    </text>
    <text x="36" y="264" font-size="9" font-weight="700" fill="currentColor" class={step >= 4 ? AMBER : MUTED} font-family="monospace">
      {step >= 4 ? `s = ${B}^${a} mod ${p} = ${sAlice}` : 's = —'}
    </text>

    <!-- Bob -->
    <rect x="520" y="176" width="220" height="110" rx="10" fill="none" stroke="currentColor" stroke-width="1.6" />
    <text x="536" y="198" font-size="11" font-weight="700" letter-spacing="1" fill="currentColor" font-family="monospace">{T.bob.toUpperCase()}</text>
    <text x="724" y="198" text-anchor="end" font-size="7.5" letter-spacing="0.5" fill="currentColor" class={MUTED} font-family="monospace">{T.secret}</text>
    <text x="536" y="218" font-size="9" fill="currentColor" opacity="0.65" font-family="monospace">b = {b}</text>
    <text x="536" y="240" font-size="9" font-weight="700" fill="currentColor" class={step >= 3 ? AMBER : MUTED} font-family="monospace">
      {step >= 3 ? `B = ${g}^${b} mod ${p} = ${B}` : 'B = —'}
    </text>
    <text x="536" y="264" font-size="9" font-weight="700" fill="currentColor" class={step >= 5 ? AMBER : MUTED} font-family="monospace">
      {step >= 5 ? `s = ${A}^${b} mod ${p} = ${sBob}` : 's = —'}
    </text>

    <!-- segredo compartilhado -->
    {#if step >= 5}
      <line x1="240" y1="240" x2="292" y2="240" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3" class={AMBER} marker-end="url(#dh-amber)" />
      <line x1="520" y1="240" x2="468" y2="240" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3" class={AMBER} marker-end="url(#dh-amber)" />
      <rect x="292" y="206" width="176" height="72" rx="10" fill="currentColor" class={AMBER} fill-opacity="0.09" stroke="currentColor" stroke-width="1.8" />
      <text x="380" y="234" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">s = {sAlice}</text>
      <text x="380" y="250" text-anchor="middle" font-size="8" fill="currentColor" class={AMBER} font-family="monospace">{same ? '✓' : '≠'} {T.secret}</text>
      <text x="380" y="266" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.6" font-family="monospace">{locale === 'pt' ? 'nunca foi enviado' : 'never sent'}</text>
    {:else}
      <text x="380" y="244" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor" opacity="0.3" font-family="monospace">s = ?</text>
    {/if}
  </svg>

  <p class="mt-2 min-h-[40px] text-[0.8125rem] leading-relaxed text-stone-600 dark:text-stone-300" aria-live="polite">{note}</p>

  <div class="mono flex flex-wrap items-center gap-2 text-xs">
    <button
      type="button"
      on:click={() => go(-1)}
      disabled={step <= 0}
      class="rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-1.5 font-bold hover:border-stone-500 disabled:opacity-30 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
    >{T.prev}</button>
    <button
      type="button"
      on:click={() => go(1)}
      disabled={step >= LAST}
      class="rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-1.5 font-bold hover:border-stone-500 disabled:opacity-30 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
    >{T.next}</button>
    <button
      type="button"
      on:click={() => (step = 0)}
      disabled={step === 0}
      class="rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-1.5 font-bold hover:border-stone-500 disabled:opacity-30 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
    >{T.reset}</button>
    <span class="ml-auto tabular-nums text-stone-400 dark:text-stone-500">{step}/{LAST} {T.steps}</span>
  </div>

  <div class="mt-3 grid gap-2 sm:grid-cols-2">
    <div class="rounded-lg border border-stone-200 dark:border-stone-800 px-3 py-2">
      <p class="mono text-[0.5625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400">{T.aliceProof}</p>
      <p class="mono mt-1 break-words text-[0.6875rem] {step >= 4 ? 'text-amber-700 dark:text-amber-300' : 'text-stone-400 dark:text-stone-500'}">
        {step >= 4 ? `s = ${B}^${a} mod ${p} = ${sAlice}` : 's = —'}
      </p>
    </div>
    <div class="rounded-lg border border-stone-200 dark:border-stone-800 px-3 py-2">
      <p class="mono text-[0.5625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400">{T.bobProof}</p>
      <p class="mono mt-1 break-words text-[0.6875rem] {step >= 5 ? 'text-amber-700 dark:text-amber-300' : 'text-stone-400 dark:text-stone-500'}">
        {step >= 5 ? `s = ${A}^${b} mod ${p} = ${sBob}` : 's = —'}
      </p>
    </div>
  </div>

  <div class="mt-2 rounded-lg border px-3 py-2 {step >= 5 ? 'border-amber-600/60 bg-amber-500/10' : 'border-stone-200 dark:border-stone-800'}" aria-live="polite">
    {#if step >= 5}
      <p class="mono text-[0.6875rem] font-bold {AMBER}">{T.match.replace('{s}', String(sAlice))}</p>
      <p class="mt-1 text-[0.6875rem] leading-relaxed text-stone-500 dark:text-stone-400">{T.matchSub}</p>
    {:else}
      <p class="text-[0.6875rem] leading-relaxed text-stone-500 dark:text-stone-400">{T.mathPending}</p>
    {/if}
  </div>

  <p class="mono mt-2 flex items-center gap-1.5 text-[0.625rem] text-stone-500 dark:text-stone-400">
    <span class="inline-block h-2 w-2 rounded-full bg-amber-600 dark:bg-amber-400"></span>
    {T.legend}
  </p>
  <p class="mt-2 text-[0.6875rem] leading-relaxed text-stone-500 dark:text-stone-400">{T.note1}</p>
  <p class="mt-1 text-[0.6875rem] leading-relaxed text-stone-500 dark:text-stone-400">{T.note2}</p>
  <p class="mono mt-1 text-[0.5625rem] text-stone-400 dark:text-stone-500">{T.note3}</p>
</div>
