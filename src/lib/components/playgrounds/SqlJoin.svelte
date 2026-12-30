<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  type Mode = 'INNER' | 'LEFT' | 'RIGHT';

  const ALUNOS = [
    { id: 1, nome: 'Ana' },
    { id: 2, nome: 'Bia' },
    { id: 3, nome: 'Cid' }
  ];
  const CURSOS = [
    { aluno_id: 1, curso: 'SQL' },
    { aluno_id: 1, curso: 'Git' },
    { aluno_id: 3, curso: 'SQL' },
    { aluno_id: 9, curso: 'Rust' }
  ];

  let mode: Mode = 'INNER';

  interface Row {
    nome: string;
    curso: string;
    from: 'both' | 'left' | 'right';
  }

  $: rows = ((): Row[] => {
    const out: Row[] = [];
    const matchedRight = new Set<number>();
    for (const a of ALUNOS) {
      const hits = CURSOS.map((c, i) => ({ c, i })).filter(({ c }) => c.aluno_id === a.id);
      if (!hits.length) {
        if (mode !== 'INNER') out.push({ nome: a.nome, curso: 'NULL', from: 'left' });
      } else {
        for (const { c, i } of hits) {
          matchedRight.add(i);
          out.push({ nome: a.nome, curso: c.curso, from: 'both' });
        }
      }
    }
    if (mode === 'RIGHT') {
      CURSOS.forEach((c, i) => {
        if (!matchedRight.has(i)) out.push({ nome: 'NULL', curso: c.curso, from: 'right' });
      });
    }
    return out;
  })();

  $: sql =
    mode === 'INNER'
      ? 'SELECT * FROM alunos INNER JOIN cursos ON cursos.aluno_id = alunos.id;'
      : mode === 'LEFT'
        ? 'SELECT * FROM alunos LEFT JOIN cursos ON cursos.aluno_id = alunos.id;'
        : 'SELECT * FROM alunos RIGHT JOIN cursos ON cursos.aluno_id = alunos.id;';

  $: T =
    locale === 'pt'
      ? { null: 'sem par: NULL aparece', rows: 'linhas' }
      : { null: 'no match: NULL shows up', rows: 'rows' };
</script>

<div class="mono flex gap-1.5 mb-3" role="group">
  {#each ['INNER', 'LEFT', 'RIGHT'] as m}
    <button
      on:click={() => (mode = m as Mode)}
      aria-pressed={mode === m}
      class="rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors {mode === m ? 'bg-stone-900 text-white border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100' : 'border-stone-300 dark:border-stone-700 hover:border-stone-500'}"
    >{m}</button>
  {/each}
</div>
<pre class="mono rounded-xl bg-stone-900 text-stone-100 dark:bg-black dark:border dark:border-stone-800 px-4 py-3 text-xs leading-relaxed overflow-x-auto mb-3">{sql}</pre>
<div class="rounded-xl border border-stone-200 dark:border-stone-800 overflow-hidden">
  <table class="w-full text-sm">
    <thead>
      <tr class="mono text-[0.6875rem] uppercase tracking-widest text-stone-500 dark:text-stone-400 border-b border-stone-200 dark:border-stone-800">
        <th class="text-left font-medium px-4 py-2">nome</th>
        <th class="text-left font-medium px-4 py-2">curso</th>
      </tr>
    </thead>
    <tbody>
      {#each rows as r}
        <tr class="border-b border-stone-100 dark:border-stone-800/60 last:border-0 {r.from !== 'both' ? 'bg-stone-100/70 dark:bg-white/[0.04]' : ''}">
          <td class="px-4 py-2 {r.nome === 'NULL' ? 'mono text-stone-400' : ''}">{r.nome}</td>
          <td class="px-4 py-2 {r.curso === 'NULL' ? 'mono text-stone-400' : ''}">{r.curso}</td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>
<p class="mono text-[0.6875rem] text-stone-500 dark:text-stone-400 tabular-nums mt-2">{rows.length} {T.rows} · {T.null}</p>
