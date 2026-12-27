<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';
</script>

<svg viewBox="0 0 600 240" class="w-full h-auto" role="presentation" data-locale={locale}>
  <title>{locale === 'pt' ? 'Máquina de estados finitos com 3 estados' : 'Finite state machine with 3 states'}</title>
  <defs>
    <marker id="fsm-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
  </defs>
  <!-- seta inicial -->
  <line x1="20" y1="120" x2="80" y2="120" stroke="currentColor" stroke-width="2" marker-end="url(#fsm-arrow)" />
  <!-- q0 -->
  <circle cx="130" cy="120" r="48" fill="none" stroke="currentColor" stroke-width="2" />
  <text x="130" y="128" text-anchor="middle" font-size="22" fill="currentColor" font-family="monospace">q0</text>
  <!-- q0 -> q1 (a) -->
  <line x1="180" y1="100" x2="268" y2="100" stroke="currentColor" stroke-width="2" marker-end="url(#fsm-arrow)" />
  <text x="224" y="88" text-anchor="middle" font-size="18" fill="currentColor" font-family="monospace">a</text>
  <!-- q1 -->
  <circle cx="320" cy="120" r="48" fill="none" stroke="currentColor" stroke-width="2" />
  <text x="320" y="128" text-anchor="middle" font-size="22" fill="currentColor" font-family="monospace">q1</text>
  <!-- q1 -> q2 (b) -->
  <line x1="370" y1="100" x2="458" y2="100" stroke="currentColor" stroke-width="2" marker-end="url(#fsm-arrow)" />
  <text x="414" y="88" text-anchor="middle" font-size="18" fill="currentColor" font-family="monospace">b</text>
  <!-- q2 (aceitação: círculo duplo) -->
  <circle cx="510" cy="120" r="48" fill="none" stroke="currentColor" stroke-width="2" />
  <circle cx="510" cy="120" r="39" fill="none" stroke="currentColor" stroke-width="1.5" />
  <text x="510" y="128" text-anchor="middle" font-size="22" fill="currentColor" font-family="monospace">q2</text>
  <!-- loop q1 (a) -->
  <path d="M 300 76 C 300 40, 340 40, 340 76" fill="none" stroke="currentColor" stroke-width="2" marker-end="url(#fsm-arrow)" />
  <text x="320" y="52" text-anchor="middle" font-size="18" fill="currentColor" font-family="monospace">a</text>
  <text x="300" y="215" text-anchor="middle" font-size="15" fill="currentColor" opacity="0.7">{locale === 'pt' ? 'círculo duplo = aceita · lê “a” depois “b”' : 'double circle = accept · reads "a" then "b"'}</text>
</svg>
