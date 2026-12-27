<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';
  $: pt = locale === 'pt';
</script>

<svg viewBox="0 0 640 195" class="w-full h-auto" role="img" aria-label={pt ? 'Circuito quântico gerador do estado de Bell' : 'Quantum circuit generating a Bell state'}>
  <!-- Qubit wires -->
  <text x="26" y="64" font-size="13" font-family="ui-monospace, monospace" font-weight="700" fill="currentColor">q0: |0⟩</text>
  <line x1="92" y1="60" x2="430" y2="60" stroke="currentColor" stroke-width="1.8" stroke-opacity="0.7" />

  <text x="26" y="134" font-size="13" font-family="ui-monospace, monospace" font-weight="700" fill="currentColor">q1: |0⟩</text>
  <line x1="92" y1="130" x2="430" y2="130" stroke="currentColor" stroke-width="1.8" stroke-opacity="0.7" />

  <!-- H gate -->
  <rect x="150" y="38" width="44" height="44" rx="7" fill="#d97706" fill-opacity="0.16" stroke="#d97706" stroke-width="1.8" />
  <text x="172" y="65" text-anchor="middle" font-size="16" font-family="ui-monospace, monospace" font-weight="700" fill="currentColor">H</text>
  <text x="172" y="26" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.7">{pt ? 'superposição' : 'superposition'}</text>

  <!-- CNOT -->
  <circle cx="290" cy="60" r="6" fill="#d97706" />
  <line x1="290" y1="60" x2="290" y2="146" stroke="#d97706" stroke-width="2" />
  <circle cx="290" cy="130" r="16" fill="none" stroke="#d97706" stroke-width="2" />
  <line x1="274" y1="130" x2="306" y2="130" stroke="#d97706" stroke-width="2" />
  <text x="290" y="26" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.7">CNOT (q0→q1)</text>

  <!-- State result box -->
  <rect x="444" y="36" width="176" height="118" rx="10" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.45" />
  <text x="532" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">{pt ? 'Estado de Bell' : 'Bell State'}</text>
  <text x="532" y="92" text-anchor="middle" font-size="13" font-family="ui-monospace, monospace" font-weight="700" fill="#d97706">(|00⟩ + |11⟩) / √2</text>
  <text x="532" y="116" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.75">50% |00⟩ · 50% |11⟩</text>
  <text x="532" y="136" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.7">{pt ? '0% |01⟩ · 0% |10⟩' : '0% |01⟩ · 0% |10⟩'}</text>
</svg>
