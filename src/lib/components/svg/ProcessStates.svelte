<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'estados de um processo',
          new: 'New',
          newSub: 'criado',
          ready: 'Ready',
          readySub: 'fila de prontos',
          running: 'Running',
          runningSub: '1 por núcleo',
          blocked: 'Blocked',
          blockedSub: 'espera I/O',
          terminated: 'Terminated',
          terminatedSub: 'recursos liberados',
          admitted: 'admitido',
          dispatch: 'dispatch',
          preempt: 'preempt',
          ioWait: 'I/O wait',
          ioDone: 'I/O done',
          exit: 'exit',
          note: 'o SO mantém uma fila de prontos e uma fila de espera por dispositivo.',
          note2: 'preempt = o quantum acabou ou outro processo tem prioridade maior.'
        }
      : {
          title: 'process states',
          new: 'New',
          newSub: 'created',
          ready: 'Ready',
          readySub: 'ready queue',
          running: 'Running',
          runningSub: '1 per core',
          blocked: 'Blocked',
          blockedSub: 'waiting on I/O',
          terminated: 'Terminated',
          terminatedSub: 'resources released',
          admitted: 'admitted',
          dispatch: 'dispatch',
          preempt: 'preempt',
          ioWait: 'I/O wait',
          ioDone: 'I/O done',
          exit: 'exit',
          note: 'the OS keeps a ready queue and one wait queue per device.',
          note2: 'preempt = the quantum ran out or another process has higher priority.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
</script>

<svg
  viewBox="0 0 760 460"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Autômato dos estados de processo: New vai para Ready por admissão, Ready e Running alternam por dispatch e preempção, Running vai para Blocked esperando I/O e volta para Ready quando o I/O termina, e Running termina em Terminated'
    : 'Process state automaton: New goes to Ready on admission, Ready and Running alternate through dispatch and preemption, Running goes to Blocked waiting for I/O and back to Ready when I/O finishes, and Running ends in Terminated'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="pst-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="pst-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="736" y="28" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">SO · scheduler</text>

  <!-- estado inicial -->
  <circle cx="26" cy="138" r="4" fill="currentColor" opacity="0.7" />
  <line x1="30" y1="138" x2="36" y2="138" stroke="currentColor" stroke-width="1.5" marker-end="url(#pst-arrow)" />

  <!-- New -->
  <rect x="40" y="110" width="110" height="56" rx="9" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.6" />
  <text x="95" y="133" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" opacity="0.8" font-family="monospace">{T.new}</text>
  <text x="95" y="151" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.45" font-family="monospace">{T.newSub}</text>

  <!-- Ready -->
  <rect x="216" y="110" width="124" height="56" rx="9" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="278" y="133" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">{T.ready}</text>
  <text x="278" y="151" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.45" font-family="monospace">{T.readySub}</text>

  <!-- Running -->
  <rect x="424" y="110" width="136" height="56" rx="9" fill="currentColor" class={AMBER} opacity="0.1" />
  <rect x="424" y="110" width="136" height="56" rx="9" fill="none" stroke="currentColor" stroke-width="1.8" class={AMBER} />
  <text x="492" y="133" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.running}</text>
  <text x="492" y="151" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.5" font-family="monospace">{T.runningSub}</text>

  <!-- Terminated -->
  <rect x="646" y="110" width="104" height="56" rx="9" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="698" y="133" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{T.terminated}</text>
  <text x="698" y="151" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.45" font-family="monospace">{T.terminatedSub}</text>

  <!-- Blocked -->
  <rect x="424" y="250" width="136" height="56" rx="9" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="492" y="273" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">{T.blocked}</text>
  <text x="492" y="291" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.45" font-family="monospace">{T.blockedSub}</text>

  <!-- transições -->
  <line x1="150" y1="138" x2="212" y2="138" stroke="currentColor" stroke-width="1.6" marker-end="url(#pst-arrow)" />
  <text x="181" y="130" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.admitted}</text>

  <line x1="340" y1="126" x2="420" y2="126" stroke="currentColor" stroke-width="1.8" class={AMBER} marker-end="url(#pst-amber)" />
  <text x="380" y="118" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.dispatch}</text>

  <line x1="420" y1="150" x2="344" y2="150" stroke="currentColor" stroke-width="1.5" marker-end="url(#pst-arrow)" />
  <text x="382" y="168" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.6" font-family="monospace">{T.preempt}</text>

  <line x1="560" y1="138" x2="642" y2="138" stroke="currentColor" stroke-width="1.6" marker-end="url(#pst-arrow)" />
  <text x="601" y="130" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.55" font-family="monospace">{T.exit}</text>

  <line x1="492" y1="166" x2="492" y2="246" stroke="currentColor" stroke-width="1.6" marker-end="url(#pst-arrow)" />
  <text x="502" y="212" font-size="8" fill="currentColor" opacity="0.6" font-family="monospace">{T.ioWait}</text>

  <path d="M 424 278 L 278 278 L 278 170" fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#pst-arrow)" />
  <text x="332" y="270" font-size="8" fill="currentColor" opacity="0.6" font-family="monospace">{T.ioDone}</text>

  <text x="380" y="380" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.55" font-family="monospace">{T.note}</text>
  <text x="380" y="398" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.55" font-family="monospace">{T.note2}</text>
</svg>
