<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          work: 'Árvore de trabalho',
          workSub: 'arquivos modificados',
          stage: 'Staging / Index',
          stageSub: 'o que entra na próxima foto',
          repo: 'Repositório (.git)',
          repoSub: 'commits gravados',
          add: 'git add',
          commit: 'git commit',
          restore: 'git restore',
          switch: 'git switch',
          note: 'add escolhe, commit grava, restore e switch desfazem sem apagar o histórico'
        }
      : {
          work: 'Working tree',
          workSub: 'modified files',
          stage: 'Staging / Index',
          stageSub: 'what enters the next snapshot',
          repo: 'Repository (.git)',
          repoSub: 'committed snapshots',
          add: 'git add',
          commit: 'git commit',
          restore: 'git restore',
          switch: 'git switch',
          note: 'add chooses, commit records, restore and switch undo without erasing history'
        };
</script>

<svg
  viewBox="0 0 640 320"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Fluxo do Git: árvore de trabalho para staging com git add, staging para repositório com git commit, e os retornos com git restore e git switch'
    : 'Git flow: working tree to staging with git add, staging to repository with git commit, and the return paths with git restore and git switch'}
>
  <title>{locale === 'pt' ? 'As três áreas do Git e os comandos que ligam cada uma' : 'The three Git areas and the commands that link them'}</title>
  <defs>
    <marker id="git-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
  </defs>

  <!-- árvore de trabalho -->
  <rect x="16" y="62" width="150" height="138" rx="14" fill="none" stroke="currentColor" stroke-width="2" />
  <text x="91" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">{T.work}</text>
  <text x="91" y="106" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.6" font-family="monospace">{T.workSub}</text>
  <rect x="30" y="120" width="122" height="22" rx="5" fill="none" stroke="currentColor" stroke-width="1" opacity="0.45" />
  <rect x="30" y="148" width="90" height="22" rx="5" fill="none" stroke="currentColor" stroke-width="1" opacity="0.45" />
  <text x="91" y="186" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.6" font-family="monospace">● ● ●</text>

  <!-- staging -->
  <rect x="245" y="62" width="150" height="138" rx="14" fill="none" stroke="currentColor" stroke-width="2" class="text-amber-600 dark:text-amber-400" />
  <text x="320" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">{T.stage}</text>
  <text x="320" y="106" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.6" font-family="monospace">{T.stageSub}</text>
  <rect x="259" y="120" width="122" height="22" rx="5" fill="none" stroke="currentColor" stroke-width="1" opacity="0.55" />
  <text x="320" y="136" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.75" font-family="monospace">+ linha nova</text>

  <!-- repositório -->
  <rect x="474" y="62" width="150" height="138" rx="14" fill="none" stroke="currentColor" stroke-width="2" />
  <text x="549" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">{T.repo}</text>
  <text x="549" y="106" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.6" font-family="monospace">{T.repoSub}</text>
  <!-- histórico de commits -->
  <circle cx="500" cy="146" r="7" fill="currentColor" opacity="0.8" />
  <line x1="507" y1="146" x2="542" y2="146" stroke="currentColor" stroke-width="2" opacity="0.6" />
  <circle cx="549" cy="146" r="7" fill="currentColor" opacity="0.8" />
  <line x1="556" y1="146" x2="591" y2="146" stroke="currentColor" stroke-width="2" opacity="0.6" />
  <circle cx="598" cy="146" r="7" fill="currentColor" class="text-amber-600 dark:text-amber-400" />

  <!-- git add -->
  <line x1="166" y1="118" x2="237" y2="118" stroke="currentColor" stroke-width="2.5" class="text-amber-600 dark:text-amber-400" marker-end="url(#git-arrow)" />
  <text x="202" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{T.add}</text>

  <!-- git commit -->
  <line x1="395" y1="118" x2="466" y2="118" stroke="currentColor" stroke-width="2.5" class="text-amber-600 dark:text-amber-400" marker-end="url(#git-arrow)" />
  <text x="430" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{T.commit}</text>

  <!-- git restore: staging -> working tree -->
  <path d="M 245 220 L 174 220" fill="none" stroke="currentColor" stroke-width="1.8" marker-end="url(#git-arrow)" opacity="0.7" />
  <text x="209" y="238" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.75" font-family="monospace">{T.restore}</text>

  <!-- git switch: repo -> working tree -->
  <path d="M 474 260 L 91 260 L 91 206" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="6 5" marker-end="url(#git-arrow)" opacity="0.7" />
  <text x="280" y="252" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.75" font-family="monospace">{T.switch}</text>

  <text x="320" y="306" text-anchor="middle" font-size="11" fill="currentColor" opacity="0.65" font-family="monospace">{T.note}</text>
</svg>
