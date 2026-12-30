<script lang="ts">
  import { onMount } from 'svelte';

  export let locale: 'pt' | 'en' = 'pt';

  type Algo = 'fast' | 'slow';

  $: T =
    locale === 'pt'
      ? {
          title: 'Laboratório de hash + salt',
          password: 'Senha de teste',
          passwordAria: 'senha usada para gerar os hashes ilustrativos',
          length: 'comprimento',
          lengthAria: 'comprimento da senha, de 6 a 12 caracteres',
          algorithm: 'Algoritmo',
          fastAlgo: 'MD5 / SHA-256',
          slowAlgo: 'Argon2 / PBKDF2',
          salt: 'Salt',
          saltOff: 'Sem salt',
          saltOn: 'Com salt aleatório',
          newSalt: 'Novo salt',
          userA: 'Usuária A',
          userB: 'Usuário B',
          hash: 'Hash',
          saltLabel: 'salt',
          sameAlert: 'Hashes idênticos: rainbow table quebra os dois de uma vez.',
          sameSub: 'A mesma senha produz o mesmo hash. O atacante só precisa de uma tabela pré-computada.',
          diffAlert: 'Hashes distintos: a mesma senha não revela o mesmo hash.',
          diffSub: 'Cada salt muda o resultado. Uma tabela pronta não serve para os dois usuários.',
          bruteTitle: 'TEMPO DE FORÇA BRUTA',
          bruteSub: 'senha de {length} caracteres · alfabeto de 36 (a-z, 0-9)',
          keyspace: 'espaço de chaves',
          fast: 'Hash rápido',
          fastSub: 'GPU · 10¹⁰ hashes/s',
          slow: 'KDF lento',
          slowSub: 'GPU · 10³ hashes/s',
          estimate: 'estimativa até achar',
          note1: 'salt não desacelera um alvo específico; ele impede tabelas prontas e hashes iguais.',
          note2: 'KDF lento encarece cada tentativa; Argon2 também exige memória.',
          note3: 'hashes ilustrativos: o foco é o comportamento de salt e custo, não o vetor real.'
        }
      : {
          title: 'Hash + salt lab',
          password: 'Test password',
          passwordAria: 'password used to generate the illustrative hashes',
          length: 'length',
          lengthAria: 'password length, from 6 to 12 characters',
          algorithm: 'Algorithm',
          fastAlgo: 'MD5 / SHA-256',
          slowAlgo: 'Argon2 / PBKDF2',
          salt: 'Salt',
          saltOff: 'No salt',
          saltOn: 'Random salt',
          newSalt: 'New salt',
          userA: 'User A',
          userB: 'User B',
          hash: 'Hash',
          saltLabel: 'salt',
          sameAlert: 'Identical hashes: a rainbow table breaks both at once.',
          sameSub: 'The same password produces the same hash. The attacker only needs a precomputed table.',
          diffAlert: 'Distinct hashes: the same password does not reveal the same hash.',
          diffSub: 'Each salt changes the result. A ready-made table does not work for both users.',
          bruteTitle: 'BRUTE-FORCE TIME',
          bruteSub: '{length}-character password · 36-symbol alphabet (a-z, 0-9)',
          keyspace: 'keyspace',
          fast: 'Fast hash',
          fastSub: 'GPU · 10¹⁰ hashes/s',
          slow: 'Slow KDF',
          slowSub: 'GPU · 10³ hashes/s',
          estimate: 'estimate to find it',
          note1: 'salt does not slow down a specific target; it blocks ready-made tables and identical hashes.',
          note2: 'a slow KDF makes every guess expensive; Argon2 also demands memory.',
          note3: 'illustrative hashes: the focus is salt and cost behavior, not the real digest.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  let password = 'senha123';
  let saltOn = false;
  let algo: Algo = 'fast';
  let length = 8;
  let salts = ['9f2c41a7d3b8e650', '3a7d90c1f4e2b865'];

  onMount(() => {
    salts = [randomSalt(), randomSalt()];
  });

  function randomSalt(): string {
    try {
      const bytes = new Uint8Array(8);
      crypto.getRandomValues(bytes);
      return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
    } catch {
      return 'a1b2c3d4e5f60718';
    }
  }

  function digest(input: string, hexLength: number): string {
    let out = '';
    for (let block = 0; block < hexLength / 8; block++) {
      let h = (0x811c9dc5 ^ Math.imul(block + 1, 0x9e3779b9)) >>> 0;
      const data = `${block}:${input}`;
      for (let i = 0; i < data.length; i++) {
        h ^= data.charCodeAt(i);
        h = Math.imul(h, 0x01000193) >>> 0;
      }
      h ^= h >>> 13;
      h = Math.imul(h, 0x5bd1e995) >>> 0;
      h ^= h >>> 15;
      out += (h >>> 0).toString(16).padStart(8, '0');
    }
    return out;
  }

  function duration(seconds: number, loc: 'pt' | 'en'): string {
    if (seconds < 1) return '< 1 s';
    const units = [
      { size: 31557600, pt: 'ano', ptPlural: 'anos', en: 'year', enPlural: 'years' },
      { size: 86400, pt: 'dia', ptPlural: 'dias', en: 'day', enPlural: 'days' },
      { size: 3600, pt: 'hora', ptPlural: 'horas', en: 'hour', enPlural: 'hours' },
      { size: 60, pt: 'min', ptPlural: 'min', en: 'min', enPlural: 'min' },
      { size: 1, pt: 's', ptPlural: 's', en: 's', enPlural: 's' }
    ];
    for (const unit of units) {
      if (seconds >= unit.size) {
        const value = seconds / unit.size;
        const formatted =
          value >= 100
            ? Math.round(value).toLocaleString(loc === 'pt' ? 'pt-BR' : 'en-US')
            : value.toLocaleString(loc === 'pt' ? 'pt-BR' : 'en-US', {
                maximumFractionDigits: 1
              });
        const label =
          value < 1.5
            ? loc === 'pt'
              ? unit.pt
              : unit.en
            : loc === 'pt'
              ? unit.ptPlural
              : unit.enPlural;
        return `${formatted} ${label}`;
      }
    }
    return `${Math.round(seconds)} s`;
  }

  function barWidth(seconds: number, max: number): number {
    const top = Math.log10(Math.max(max, 10));
    return Math.max(4, Math.min(100, (Math.log10(seconds + 1) / top) * 100));
  }

  $: slow = algo === 'slow';
  $: hashLen = slow ? 64 : 32;
  $: hashA = saltOn
    ? digest(`${salts[0]}:${password}`, hashLen)
    : digest(password, hashLen);
  $: hashB = saltOn
    ? digest(`${salts[1]}:${password}`, hashLen)
    : digest(password, hashLen);
  $: same = hashA === hashB;
  $: combos = 36 ** length;
  $: fastSeconds = combos / 1e10;
  $: slowSeconds = combos / 1e3;
  $: fastText = duration(fastSeconds, locale);
  $: slowText = duration(slowSeconds, locale);
  $: fastPct = barWidth(fastSeconds, slowSeconds);
  $: keyspaceText = new Intl.NumberFormat(locale === 'pt' ? 'pt-BR' : 'en-US', {
    notation: 'scientific',
    maximumFractionDigits: 2
  }).format(combos);
  $: users = [
    { name: T.userA, email: 'ana@example.com', hash: hashA, salt: salts[0] },
    { name: T.userB, email: 'bruno@example.com', hash: hashB, salt: salts[1] }
  ];
  $: bars = [
    {
      label: T.fast,
      sub: T.fastSub,
      time: fastText,
      pct: fastPct,
      hot: false
    },
    {
      label: T.slow,
      sub: T.slowSub,
      time: slowText,
      pct: 100,
      hot: true
    }
  ];
  $: bruteSub = T.bruteSub.replace('{length}', String(length));
</script>

<div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4">
  <div class="flex flex-wrap items-baseline justify-between gap-2 mb-3">
    <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">{T.title}</p>
    <p class="mono text-[0.5625rem] uppercase tracking-[0.15em] text-stone-400 dark:text-stone-500">hash · salt · kdf</p>
  </div>

  <div class="grid gap-3 sm:grid-cols-[minmax(0,1fr)_210px] sm:items-end">
    <div>
      <label for="hash-password" class="mono block text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400 mb-1">{T.password}</label>
      <input
        id="hash-password"
        type="text"
        bind:value={password}
        spellcheck="false"
        autocomplete="off"
        aria-label={T.passwordAria}
        class="mono w-full rounded-lg border border-stone-300 dark:border-stone-700 bg-transparent px-3 py-2 text-[0.8125rem] text-stone-800 dark:text-stone-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
      />
    </div>

    <div>
      <label for="hash-length" class="mono flex items-baseline justify-between gap-2 text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400 mb-1">
        <span>{T.length}</span>
        <strong class="text-xs tabular-nums {AMBER}">{length}</strong>
      </label>
      <input
        id="hash-length"
        type="range"
        min="6"
        max="12"
        step="1"
        bind:value={length}
        aria-label={T.lengthAria}
        aria-valuetext={String(length)}
        class="w-full accent-amber-600 cursor-pointer"
      />
    </div>
  </div>

  <div class="mt-3 grid gap-3 sm:grid-cols-2">
    <div>
      <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400 mb-1">{T.algorithm}</p>
      <div class="flex flex-wrap gap-1.5" role="group" aria-label={T.algorithm}>
        <button
          type="button"
          aria-pressed={!slow}
          on:click={() => (algo = 'fast')}
          class="mono rounded-lg border px-2.5 py-1.5 text-[0.6875rem] font-bold motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600 {!slow ? 'border-stone-500 bg-stone-100 text-stone-900 dark:bg-stone-100/10 dark:text-stone-100' : 'border-stone-300 dark:border-stone-700 text-stone-500 dark:text-stone-400 hover:border-stone-500'}"
        >{T.fastAlgo}</button>
        <button
          type="button"
          aria-pressed={slow}
          on:click={() => (algo = 'slow')}
          class="mono rounded-lg border px-2.5 py-1.5 text-[0.6875rem] font-bold motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600 {slow ? 'border-amber-600 bg-amber-500/10 text-amber-700 dark:text-amber-300' : 'border-stone-300 dark:border-stone-700 text-stone-500 dark:text-stone-400 hover:border-stone-500'}"
        >{T.slowAlgo}</button>
      </div>
    </div>

    <div>
      <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400 mb-1">{T.salt}</p>
      <div class="flex flex-wrap gap-1.5" role="group" aria-label={T.salt}>
        <button
          type="button"
          aria-pressed={!saltOn}
          on:click={() => (saltOn = false)}
          class="mono rounded-lg border px-2.5 py-1.5 text-[0.6875rem] font-bold motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600 {!saltOn ? 'border-amber-600 bg-amber-500/10 text-amber-700 dark:text-amber-300' : 'border-stone-300 dark:border-stone-700 text-stone-500 dark:text-stone-400 hover:border-stone-500'}"
        >{T.saltOff}</button>
        <button
          type="button"
          aria-pressed={saltOn}
          on:click={() => (saltOn = true)}
          class="mono rounded-lg border px-2.5 py-1.5 text-[0.6875rem] font-bold motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600 {saltOn ? 'border-stone-500 bg-stone-100 text-stone-900 dark:bg-stone-100/10 dark:text-stone-100' : 'border-stone-300 dark:border-stone-700 text-stone-500 dark:text-stone-400 hover:border-stone-500'}"
        >{T.saltOn}</button>
        {#if saltOn}
          <button
            type="button"
            on:click={() => (salts = [randomSalt(), randomSalt()])}
            class="mono rounded-lg border border-stone-300 dark:border-stone-700 px-2.5 py-1.5 text-[0.6875rem] hover:border-stone-500 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
          >{T.newSalt}</button>
        {/if}
      </div>
    </div>
  </div>

  <div class="mt-4 grid gap-3 sm:grid-cols-2">
    {#each users as user}
      <div class="rounded-lg border border-stone-200 dark:border-stone-800 p-3">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <span class="mono text-[0.625rem] uppercase tracking-[0.15em] font-bold text-stone-700 dark:text-stone-300">{user.name}</span>
          <span class="mono text-[0.5625rem] text-stone-400 dark:text-stone-500">{user.email}</span>
        </div>
        {#if saltOn}
          <p class="mono mt-2 break-all text-[0.5625rem] text-stone-500 dark:text-stone-400">{T.saltLabel}: {user.salt}</p>
        {/if}
        <p class="mono mt-2 break-all rounded-md bg-stone-100 dark:bg-stone-900/60 px-2 py-1.5 text-[0.625rem] leading-relaxed {same ? 'text-amber-700 dark:text-amber-300' : 'text-stone-700 dark:text-stone-300'}">{user.hash}</p>
      </div>
    {/each}
  </div>

  <div
    class="mt-3 rounded-lg border px-3 py-2 {same ? 'border-amber-600/60 bg-amber-500/10' : 'border-stone-200 dark:border-stone-800'}"
    aria-live="polite"
  >
    <p class="mono text-[0.6875rem] font-bold {same ? AMBER : ''}">{same ? T.sameAlert : T.diffAlert}</p>
    <p class="mt-1 text-[0.6875rem] leading-relaxed text-stone-500 dark:text-stone-400">{same ? T.sameSub : T.diffSub}</p>
  </div>

  <div class="mt-4 rounded-lg border border-stone-200 dark:border-stone-800 p-3">
    <div class="flex flex-wrap items-baseline justify-between gap-2">
      <p class="mono text-[0.625rem] uppercase tracking-[0.15em] font-bold {AMBER}">{T.bruteTitle}</p>
      <p class="mono text-[0.5625rem] text-stone-500 dark:text-stone-400">{T.keyspace}: 36^{length} ≈ {keyspaceText}</p>
    </div>
    <p class="mono mt-1 text-[0.5625rem] text-stone-400 dark:text-stone-500">{bruteSub}</p>

    {#each bars as bar}
      <div class="mt-3">
        <div class="mono flex flex-wrap items-baseline justify-between gap-2 text-[0.625rem]">
          <span class="font-bold text-stone-700 dark:text-stone-300">{bar.label} · <span class="font-normal {MUTED}">{bar.sub}</span></span>
          <span class="tabular-nums font-bold {bar.hot ? AMBER : 'text-stone-600 dark:text-stone-300'}">{bar.time}</span>
        </div>
        <div
          class="mt-1 h-3 overflow-hidden rounded-full border border-stone-200 dark:border-stone-800 bg-stone-100/60 dark:bg-stone-900/40"
          role="img"
          aria-label="{bar.label}: {bar.time}"
        >
          <div
            class="h-full rounded-full motion-safe:transition-[width] {bar.hot ? 'bg-amber-500/60' : 'bg-stone-500/60 dark:bg-stone-400/50'}"
            style="width: {bar.pct}%"
          ></div>
        </div>
      </div>
    {/each}
    <p class="mono mt-2 text-[0.5625rem] text-stone-400 dark:text-stone-500">{T.estimate}</p>
  </div>

  <p class="mt-3 text-[0.6875rem] leading-relaxed text-stone-500 dark:text-stone-400">{T.note1}</p>
  <p class="mt-1 text-[0.6875rem] leading-relaxed text-stone-500 dark:text-stone-400">{T.note2}</p>
  <p class="mono mt-2 text-[0.5625rem] text-stone-400 dark:text-stone-500">{T.note3}</p>
</div>
