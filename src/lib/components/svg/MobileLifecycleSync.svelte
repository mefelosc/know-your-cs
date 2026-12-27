<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';
  $: pt = locale === 'pt';
</script>

<svg viewBox="0 0 640 190" class="w-full h-auto" role="img" aria-label={pt ? 'Ciclo de vida de um aplicativo mobile' : 'Mobile app lifecycle states'}>
  {#each [
    { x: 20, w: 130, title: pt ? 'Ativo' : 'Foreground', sub: pt ? 'tela visível · 60 fps' : 'on screen · 60 fps', accent: true },
    { x: 180, w: 130, title: pt ? 'Segundo plano' : 'Background', sub: pt ? 'salva estado rápido' : 'save state fast', accent: false },
    { x: 340, w: 130, title: pt ? 'Suspenso' : 'Suspended', sub: pt ? 'RAM congelada · 0 CPU' : 'frozen RAM · 0 CPU', accent: false },
    { x: 500, w: 120, title: pt ? 'Encerrado' : 'Killed by OS', sub: pt ? 'SO recupera RAM' : 'OS reclaims RAM', accent: true }
  ] as st, i}
    <rect
      x={st.x}
      y="44"
      width={st.w}
      height="74"
      rx="10"
      fill={st.accent ? '#d97706' : 'currentColor'}
      fill-opacity={st.accent ? '0.12' : '0.04'}
      stroke={st.accent ? '#d97706' : 'currentColor'}
      stroke-opacity={st.accent ? '0.85' : '0.45'}
    />
    <text x={st.x + st.w / 2} y="76" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">{st.title}</text>
    <text x={st.x + st.w / 2} y="96" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.72">{st.sub}</text>
    {#if i < 3}
      <line x1={st.x + st.w + 4} y1="81" x2={st.x + st.w + 26} y2="81" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.6" />
      <polygon points={`${st.x + st.w + 24},77 ${st.x + st.w + 30},81 ${st.x + st.w + 24},85`} fill="currentColor" fill-opacity="0.55" />
    {/if}
  {/each}

  <!-- Return arrow -->
  <path d="M 560 120 L 560 156 L 85 156 L 85 124" fill="none" stroke="#d97706" stroke-width="1.6" stroke-dasharray="5 4" />
  <polygon points="81,126 85,118 89,126" fill="#d97706" />
  <text x="322" y="174" text-anchor="middle" font-size="10.5" font-family="ui-monospace, monospace" fill="currentColor" opacity="0.75">
    {pt ? 'Ao reabrir após morte em segundo plano: restaurar estado persistido em disco (não na RAM)' : 'Reopening after OS kill: restore state persisted on disk (not RAM)'}
  </text>
</svg>
