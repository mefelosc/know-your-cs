<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'pipeline ci/cd · deploy canário',
          push: 'Push',
          pushSub: 'git · PR #42',
          pushSub2: 'CI dispara',
          build: 'Build + Testes',
          buildSub: 'unit · integração',
          buildSub2: 'lint · cobertura',
          image: 'Build Imagem',
          imageSub: 'Docker · tag sha',
          imageSub2: 'artefato imutável',
          canary: 'Canary 5%',
          canarySub: 'erro · p95 · logs',
          metric: '✓ 0,3% erro · 180 ms',
          rollout: 'Rollout 100%',
          rolloutSub: '100% do tráfego',
          rolloutSub2: 'tag promovida',
          gate: 'erro ≤ 1%?',
          gateSub: 'canário',
          yes: 'sim',
          no: 'não',
          rollback: 'Rollback',
          rollbackSub: 'tag N-1 · 30 s',
          rollbackSub2: 'tráfego volta',
          redeploy: 'redeploy N-1',
          traffic: 'TRÁFEGO DURANTE O CANÁRIO',
          stable: 'estável 95%',
          canaryShare: 'canário 5%',
          note1: 'canário recebe 5% do tráfego e compara erro/p95 com a versão estável.',
          note2: 'erro acima do limite → rollback; abaixo → promove 100%.',
          note3: 'imagem imutável: a mesma tag do canário chega a 100%.',
          note4: 'métricas decidem o deploy — não é deploy e rezar.'
        }
      : {
          title: 'ci/cd pipeline · canary deploy',
          push: 'Push',
          pushSub: 'git · PR #42',
          pushSub2: 'CI triggers',
          build: 'Build + Tests',
          buildSub: 'unit · integration',
          buildSub2: 'lint · coverage',
          image: 'Build Image',
          imageSub: 'Docker · sha tag',
          imageSub2: 'immutable artifact',
          canary: 'Canary 5%',
          canarySub: 'error · p95 · logs',
          metric: '✓ 0.3% error · 180 ms',
          rollout: 'Rollout 100%',
          rolloutSub: '100% of traffic',
          rolloutSub2: 'tag promoted',
          gate: 'error ≤ 1%?',
          gateSub: 'canary',
          yes: 'yes',
          no: 'no',
          rollback: 'Rollback',
          rollbackSub: 'tag N-1 · 30 s',
          rollbackSub2: 'traffic returns',
          redeploy: 'redeploy N-1',
          traffic: 'TRAFFIC DURING THE CANARY',
          stable: 'stable 95%',
          canaryShare: 'canary 5%',
          note1: 'the canary takes 5% of traffic and compares error/p95 against stable.',
          note2: 'error above the limit → rollback; below → promote to 100%.',
          note3: 'immutable image: the same tag that passed the canary reaches 100%.',
          note4: 'metrics decide the deploy — it is not deploy and pray.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  const STEPS = [
    { x: 40, w: 110, n: '1', title: T.push, sub: T.pushSub, sub2: T.pushSub2, hot: false },
    { x: 190, w: 140, n: '2', title: T.build, sub: T.buildSub, sub2: T.buildSub2, hot: false },
    { x: 370, w: 140, n: '3', title: T.image, sub: T.imageSub, sub2: T.imageSub2, hot: false },
    { x: 550, w: 140, n: '4', title: T.canary, sub: T.canarySub, sub2: T.metric, hot: true },
    { x: 730, w: 130, n: '5', title: T.rollout, sub: T.rolloutSub, sub2: T.rolloutSub2, hot: false }
  ];
</script>

<svg
  viewBox="0 0 900 520"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Pipeline de CI/CD: push, build com testes, build da imagem, canário com 5% do tráfego e métricas saudáveis em âmbar, depois promoção para 100%; um portão de erro menor ou igual a 1% desvia para rollback da tag anterior quando o canário falha'
    : 'CI/CD pipeline: push, build with tests, image build, canary with 5% of traffic and healthy metrics in amber, then promotion to 100%; an error gate below or equal to 1% diverts to rollback of the previous tag when the canary fails'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="cicd-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="cicd-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="876" y="28" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">5% → 100% · ROLLBACK</text>

  {#each STEPS as step}
    <circle cx={step.x + step.w / 2} cy="100" r="8" fill="none" stroke="currentColor" stroke-width="1.2" class={AMBER} />
    <text x={step.x + step.w / 2} y="104" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{step.n}</text>

    <rect
      x={step.x}
      y="120"
      width={step.w}
      height="90"
      rx="10"
      fill="currentColor"
      class={step.hot ? AMBER : undefined}
      opacity={step.hot ? 0.08 : 0.04}
    />
    <rect
      x={step.x}
      y="120"
      width={step.w}
      height="90"
      rx="10"
      fill="none"
      stroke="currentColor"
      stroke-width={step.hot ? 1.8 : 1.2}
      class={step.hot ? AMBER : undefined}
      opacity={step.hot ? 1 : 0.65}
    />
    <text x={step.x + step.w / 2} y="150" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{step.title}</text>
    <text x={step.x + step.w / 2} y="168" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{step.sub}</text>
    <text
      x={step.x + step.w / 2}
      y="184"
      text-anchor="middle"
      font-size="7.5"
      font-weight={step.hot ? '700' : '400'}
      fill="currentColor"
      class={step.hot ? AMBER : MUTED}
      font-family="monospace"
    >{step.sub2}</text>
  {/each}

  <!-- fluxo principal -->
  <line x1="154" y1="165" x2="186" y2="165" stroke="currentColor" stroke-width="1.4" opacity="0.7" marker-end="url(#cicd-arrow)" />
  <line x1="334" y1="165" x2="366" y2="165" stroke="currentColor" stroke-width="1.4" opacity="0.7" marker-end="url(#cicd-arrow)" />
  <line x1="514" y1="165" x2="546" y2="165" stroke="currentColor" stroke-width="1.4" opacity="0.7" marker-end="url(#cicd-arrow)" />

  <!-- canário → portão -->
  <line x1="620" y1="210" x2="620" y2="262" stroke="currentColor" stroke-width="1.3" opacity="0.6" marker-end="url(#cicd-arrow)" />
  <text x="632" y="238" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.metric}</text>

  <polygon points="620,266 705,300 620,334 535,300" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.2" />
  <text x="620" y="297" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">{T.gate}</text>
  <text x="620" y="311" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.gateSub}</text>

  <!-- portão = sim: promove -->
  <polyline points="705,300 795,300 795,214" fill="none" stroke="currentColor" stroke-width="1.5" class={AMBER} marker-end="url(#cicd-amber)" />
  <text x="716" y="292" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.yes}</text>

  <!-- portão = não: rollback -->
  <line x1="531" y1="300" x2="504" y2="300" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 3" opacity="0.6" marker-end="url(#cicd-arrow)" />
  <text x="518" y="292" text-anchor="end" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.no}</text>

  <rect x="330" y="270" width="170" height="60" rx="9" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.1" />
  <text x="415" y="291" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor" font-family="monospace">{T.rollback}</text>
  <text x="415" y="307" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.6" font-family="monospace">{T.rollbackSub}</text>
  <text x="415" y="321" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.rollbackSub2}</text>

  <line x1="415" y1="270" x2="415" y2="214" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4 3" opacity="0.5" marker-end="url(#cicd-arrow)" />
  <text x="423" y="250" font-size="7" fill="currentColor" opacity="0.45" font-family="monospace">{T.redeploy}</text>

  <!-- notas -->
  <text x="36" y="368" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.note1}</text>
  <text x="36" y="384" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.note2}</text>
  <text x="36" y="410" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.note3}</text>
  <text x="36" y="426" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.note4}</text>

  <!-- divisão de tráfego -->
  <text x="560" y="368" font-size="7.5" letter-spacing="1" fill="currentColor" opacity="0.55" font-family="monospace">{T.traffic}</text>
  <rect x="560" y="378" width="304" height="16" rx="4" fill="currentColor" opacity="0.12" />
  <rect x="848.8" y="378" width="15.2" height="16" rx="4" fill="currentColor" class={AMBER} opacity="0.35" />
  <rect x="848.8" y="378" width="15.2" height="16" rx="4" fill="none" stroke="currentColor" stroke-width="1.1" class={AMBER} />
  <text x="560" y="408" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.stable}</text>
  <text x="864" y="408" text-anchor="end" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.canaryShare}</text>
</svg>
