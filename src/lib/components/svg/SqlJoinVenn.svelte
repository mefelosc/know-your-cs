<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';
</script>

<svg viewBox="0 0 600 260" class="w-full h-auto" role="presentation" data-locale={locale}>
  <title>{locale === 'pt' ? 'Diagrama de Venn de INNER JOIN' : 'INNER JOIN Venn diagram'}</title>
  <circle cx="220" cy="130" r="95" fill="currentColor" opacity="0.12" stroke="currentColor" stroke-width="2" />
  <circle cx="380" cy="130" r="95" fill="currentColor" opacity="0.12" stroke="currentColor" stroke-width="2" />
  <path d="M 300 62 A 95 95 0 0 1 300 198 A 95 95 0 0 1 300 62 Z" fill="currentColor" opacity="0.35" />
  <text x="150" y="135" text-anchor="middle" font-size="26" fill="currentColor" font-family="monospace">A</text>
  <text x="450" y="135" text-anchor="middle" font-size="26" fill="currentColor" font-family="monospace">B</text>
  <text x="300" y="135" text-anchor="middle" font-size="18" fill="currentColor" font-family="monospace">∩</text>
  <text x="150" y="235" text-anchor="middle" font-size="15" fill="currentColor" opacity="0.7">LEFT = A + ∩</text>
  <text x="300" y="235" text-anchor="middle" font-size="15" fill="currentColor" opacity="0.7">INNER = ∩</text>
  <text x="450" y="235" text-anchor="middle" font-size="15" fill="currentColor" opacity="0.7">RIGHT = ∩ + B</text>
</svg>
