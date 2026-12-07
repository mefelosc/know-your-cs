<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'p vs np · onde a redução encaixa as classes',
          classes: 'CLASSES DE COMPLEXIDADE',
          reduction: 'REDUÇÃO POLINOMIAL',
          np: 'NP',
          npSub: 'verificação polinomial',
          p: 'P',
          pSub: '2-SAT · Dijkstra',
          pInNp: 'P ⊆ NP',
          complete: 'NP-Completo',
          completeExamples: 'SAT · 3-SAT · Clique',
          completeCaption: 'NP ∩ NP-difícil',
          hard: 'NP-Difícil',
          hardSub: 'tão difícil quanto todo NP',
          hypothesis: 'hipótese P ≠ NP',
          hypothesisSub: 'senão as três classes colapsam',
          instanceA: 'INSTÂNCIA A',
          instanceASub: 'x ∈ A',
          instanceB: 'INSTÂNCIA B',
          instanceBSub: 'f(x) ∈ B',
          poly: 'f(x)',
          polySub: 'tempo polinomial',
          decider: 'DECISOR PARA B',
          deciderSub: 'SIM / NÃO',
          answer: 'RESPOSTA',
          answerSub: 'x ∈ A ?',
          equivalence: 'x ∈ A ⇔ f(x) ∈ B',
          note: 'f preserva a resposta e roda em tempo polinomial',
          completeNote: 'para A ser NP-completo: A ∈ NP + redução de um NP-completo B'
        }
      : {
          title: 'p vs np · where reduction fits the classes',
          classes: 'COMPLEXITY CLASSES',
          reduction: 'POLYNOMIAL REDUCTION',
          np: 'NP',
          npSub: 'polynomial verification',
          p: 'P',
          pSub: '2-SAT · Dijkstra',
          pInNp: 'P ⊆ NP',
          complete: 'NP-Complete',
          completeExamples: 'SAT · 3-SAT · Clique',
          completeCaption: 'NP ∩ NP-hard',
          hard: 'NP-Hard',
          hardSub: 'as hard as every NP problem',
          hypothesis: 'assume P ≠ NP',
          hypothesisSub: 'otherwise all three classes collapse',
          instanceA: 'INSTANCE A',
          instanceASub: 'x ∈ A',
          instanceB: 'INSTANCE B',
          instanceBSub: 'f(x) ∈ B',
          poly: 'f(x)',
          polySub: 'polynomial time',
          decider: 'DECIDER FOR B',
          deciderSub: 'YES / NO',
          answer: 'ANSWER',
          answerSub: 'x ∈ A ?',
          equivalence: 'x ∈ A ⇔ f(x) ∈ B',
          note: 'f preserves the answer and runs in polynomial time',
          completeNote: 'A is NP-complete if A ∈ NP plus a reduction from an NP-complete B'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';
</script>

<svg
  viewBox="0 0 900 520"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'À esquerda, diagrama de classes sob a hipótese P diferente de NP: P dentro de NP, a interseção NP-Completo em âmbar e NP-Difícil se estendendo para fora; à direita, a redução polinomial leva a instância A por f(x) em tempo polinomial à instância B, cujo decisor responde sim ou não para A'
    : 'On the left, a class diagram under the P not equal NP hypothesis: P inside NP, the NP-Complete intersection in amber, and NP-Hard extending outside; on the right, a polynomial reduction takes instance A through f(x) in polynomial time to instance B, whose decider answers yes or no for A'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="pnp-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="pnp-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>

  <text x="40" y="62" font-size="8.5" letter-spacing="1.2" fill="currentColor" opacity="0.5" font-family="monospace">{T.classes}</text>
  <text x="520" y="62" font-size="8.5" letter-spacing="1.2" fill="currentColor" opacity="0.5" font-family="monospace">{T.reduction}</text>

  <!-- NP -->
  <ellipse cx="235" cy="288" rx="180" ry="165" fill="currentColor" opacity="0.025" />
  <ellipse cx="235" cy="288" rx="180" ry="165" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.5" />
  <text x="235" y="410" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor" font-family="monospace">{T.np}</text>
  <text x="235" y="430" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.5" font-family="monospace">{T.npSub}</text>

  <!-- P -->
  <ellipse cx="170" cy="355" rx="75" ry="55" fill="currentColor" opacity="0.05" />
  <ellipse cx="170" cy="355" rx="75" ry="55" fill="none" stroke="currentColor" stroke-width="1.3" opacity="0.55" />
  <text x="170" y="350" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor" font-family="monospace">{T.p}</text>
  <text x="170" y="368" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.55" font-family="monospace">{T.pSub}</text>
  <text x="100" y="285" font-size="7.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.pInNp}</text>

  <!-- NP-hard -->
  <ellipse cx="285" cy="150" rx="175" ry="105" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="5 4" opacity="0.5" />
  <text x="285" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">{T.hard}</text>
  <text x="285" y="108" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.5" font-family="monospace">{T.hardSub}</text>

  <!-- NP-completo = interseção -->
  <rect x="190" y="165" width="162" height="45" rx="9" fill="currentColor" class={AMBER} opacity="0.14" />
  <rect x="190" y="165" width="162" height="45" rx="9" fill="none" stroke="currentColor" stroke-width="1.8" class={AMBER} />
  <text x="271" y="185" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.complete}</text>
  <text x="271" y="201" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.7" font-family="monospace">{T.completeExamples}</text>
  <text x="271" y="228" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.5" font-family="monospace">{T.completeCaption}</text>

  <text x="40" y="474" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.hypothesis}</text>
  <text x="40" y="490" font-size="7.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.hypothesisSub}</text>

  <!-- redução -->
  <rect x="520" y="86" width="180" height="56" rx="8" fill="none" stroke="currentColor" stroke-width="1.4" opacity="0.6" />
  <text x="534" y="104" font-size="7.5" letter-spacing="1" fill="currentColor" opacity="0.45" font-family="monospace">{T.instanceA}</text>
  <text x="534" y="126" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{T.instanceASub}</text>

  <line x1="610" y1="142" x2="610" y2="170" stroke="currentColor" stroke-width="1.5" opacity="0.55" marker-end="url(#pnp-arrow)" />

  <rect x="520" y="174" width="180" height="54" rx="8" fill="currentColor" class={AMBER} opacity="0.1" />
  <rect x="520" y="174" width="180" height="54" rx="8" fill="none" stroke="currentColor" stroke-width="1.6" class={AMBER} />
  <text x="534" y="196" font-size="12" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.poly}</text>
  <text x="534" y="214" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.polySub}</text>

  <line x1="610" y1="228" x2="610" y2="254" stroke="currentColor" stroke-width="1.5" opacity="0.55" marker-end="url(#pnp-arrow)" />

  <rect x="520" y="258" width="180" height="56" rx="8" fill="none" stroke="currentColor" stroke-width="1.4" opacity="0.6" />
  <text x="534" y="276" font-size="7.5" letter-spacing="1" fill="currentColor" opacity="0.45" font-family="monospace">{T.instanceB}</text>
  <text x="534" y="298" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{T.instanceBSub}</text>

  <line x1="610" y1="314" x2="610" y2="340" stroke="currentColor" stroke-width="1.5" opacity="0.55" marker-end="url(#pnp-arrow)" />

  <rect x="520" y="344" width="180" height="54" rx="8" fill="none" stroke="currentColor" stroke-width="1.4" opacity="0.6" />
  <text x="534" y="364" font-size="7.5" letter-spacing="1" fill="currentColor" opacity="0.45" font-family="monospace">{T.decider}</text>
  <text x="534" y="382" font-size="10.5" font-weight="700" fill="currentColor" font-family="monospace">{T.deciderSub}</text>

  <line x1="700" y1="371" x2="736" y2="371" stroke="currentColor" stroke-width="1.5" class={AMBER} marker-end="url(#pnp-amber)" />

  <rect x="740" y="344" width="140" height="54" rx="8" fill="currentColor" class={AMBER} opacity="0.1" />
  <rect x="740" y="344" width="140" height="54" rx="8" fill="none" stroke="currentColor" stroke-width="1.5" class={AMBER} />
  <text x="810" y="364" text-anchor="middle" font-size="7.5" letter-spacing="1" fill="currentColor" opacity="0.5" font-family="monospace">{T.answer}</text>
  <text x="810" y="384" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.answerSub}</text>

  <text x="520" y="444" font-size="11" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.equivalence}</text>
  <text x="520" y="462" font-size="8" fill="currentColor" opacity="0.5" font-family="monospace">{T.note}</text>
  <text x="520" y="484" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.completeNote}</text>
</svg>
