<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'pipeline gráfico 3d · do vértice ao pixel',
          meta: 'MODEL → WORLD → VIEW → CLIP → NDC → PIXEL',
          model: 'MODEL SPACE',
          modelDesc: 'vértice no espaço local do objeto: origem no próprio modelo',
          modelChip: 'v = (x, y, z, 1)',
          world: 'WORLD SPACE',
          worldDesc: 'posição na cena: translate × rotate × scale (matriz M)',
          worldChip: 'v_world = M · v_model',
          view: 'VIEW / CAMERA',
          viewDesc: 'lookAt: a câmera olha para −Z; tudo é trazido para ela',
          viewChip: 'v_view = V · v_world',
          proj: 'PROJECTION / CLIP',
          projDesc: 'perspectiva: projeta no volume de clip; w guarda a profundidade',
          projChip: 'clip = (x, y, z, w) → NDC = (x/w, y/w, z/w)',
          raster: 'RASTERIZATION',
          rasterDesc: 'triângulo → fragmentos: edge functions e coordenadas baricêntricas',
          rasterChip: 'cobertura por pixel + interpolação',
          frag: 'FRAGMENT SHADER',
          fragDesc: 'cor de cada fragmento: textura, normal, luz, sombra',
          fragChip: 'cor = f(uv, normal, luz)',
          zbuf: 'Z-BUFFER + FRAMEBUFFER',
          zbufDesc: 'teste de profundidade: o fragmento mais perto vence e vai ao frame',
          zbufChip: 'if (z < depth[x][y]) write',
          foot: 'a GPU executa isso por vértice e por fragmento em paralelo; o z-buffer evita desenhar o que está atrás.',
          aria: 'Pipeline gráfico 3D em sete estágios verticais. O vértice sai do model space, é transformado para world space, depois para view space, projetado em clip space com coordenadas homogêneas destacadas em âmbar, onde a divisão por w produz o NDC. Em seguida vem a rasterização, que gera fragmentos, o fragment shader, que calcula a cor, e por fim o teste de profundidade do z-buffer, destacado em âmbar, que decide qual fragmento escreve no framebuffer'
        }
      : {
          title: '3d graphics pipeline · vertex to pixel',
          meta: 'MODEL → WORLD → VIEW → CLIP → NDC → PIXEL',
          model: 'MODEL SPACE',
          modelDesc: 'vertex in the object local space: origin at the model itself',
          modelChip: 'v = (x, y, z, 1)',
          world: 'WORLD SPACE',
          worldDesc: 'position in the scene: translate × rotate × scale (matrix M)',
          worldChip: 'v_world = M · v_model',
          view: 'VIEW / CAMERA',
          viewDesc: 'lookAt: the camera looks down −Z; everything is brought to it',
          viewChip: 'v_view = V · v_world',
          proj: 'PROJECTION / CLIP',
          projDesc: 'perspective: projects into the clip volume; w stores depth',
          projChip: 'clip = (x, y, z, w) → NDC = (x/w, y/w, z/w)',
          raster: 'RASTERIZATION',
          rasterDesc: 'triangle → fragments: edge functions and barycentric coordinates',
          rasterChip: 'per-pixel coverage + interpolation',
          frag: 'FRAGMENT SHADER',
          fragDesc: 'color per fragment: texture, normal, light, shadow',
          fragChip: 'color = f(uv, normal, light)',
          zbuf: 'Z-BUFFER + FRAMEBUFFER',
          zbufDesc: 'depth test: the closest fragment wins and goes to the frame',
          zbufChip: 'if (z < depth[x][y]) write',
          foot: 'the GPU runs all of this per vertex and per fragment in parallel; the z-buffer avoids drawing what is behind.',
          aria: '3D graphics pipeline in seven vertical stages. The vertex leaves model space, is transformed to world space, then to view space, and is projected into clip space with homogeneous coordinates highlighted in amber, where dividing by w produces NDC. Next comes rasterization, which generates fragments, the fragment shader, which computes color, and finally the z-buffer depth test, highlighted in amber, which decides which fragment writes to the framebuffer'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  const ROWS = [
    { title: T.model, desc: T.modelDesc, chip: T.modelChip, hot: false },
    { title: T.world, desc: T.worldDesc, chip: T.worldChip, hot: false },
    { title: T.view, desc: T.viewDesc, chip: T.viewChip, hot: false },
    { title: T.proj, desc: T.projDesc, chip: T.projChip, hot: true },
    { title: T.raster, desc: T.rasterDesc, chip: T.rasterChip, hot: false },
    { title: T.frag, desc: T.fragDesc, chip: T.fragChip, hot: false },
    { title: T.zbuf, desc: T.zbufDesc, chip: T.zbufChip, hot: true }
  ];
</script>

<svg
  viewBox="0 0 900 620"
  class="w-full h-auto"
  role="img"
  aria-label={T.aria}
>
  <title>{T.title}</title>
  <defs>
    <marker id="pipe-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="876" y="28" text-anchor="end" font-size="8.5" fill="currentColor" opacity="0.4" font-family="monospace">{T.meta}</text>

  {#each ROWS as row, i}
    {@const y = 56 + i * 74}
    {#if i > 0}
      <line x1="52" y1={y - 10} x2="52" y2={y - 2} stroke="currentColor" stroke-width="1.1" opacity="0.35" marker-end="url(#pipe-arrow)" />
    {/if}
    <rect x="24" y={y} width="852" height="64" rx="10" fill="currentColor" fill-opacity={row.hot ? 0.035 : 0.015} stroke="currentColor" stroke-width={row.hot ? 1.3 : 1} stroke-opacity={row.hot ? 0.55 : 0.25} />
    {#if row.hot}
      <rect x="24" y={y} width="3" height="64" rx="1.5" fill="currentColor" class={AMBER} />
    {/if}
    <circle cx="52" cy={y + 32} r="13" fill="currentColor" fill-opacity={row.hot ? 0.06 : 0.03} stroke="currentColor" stroke-width={row.hot ? 1.2 : 0.8} stroke-opacity={row.hot ? 0.9 : 0.35} class={row.hot ? AMBER : undefined} />
    <text x="52" y={y + 36} text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" class={row.hot ? AMBER : MUTED} font-family="monospace">{i + 1}</text>

    <text x="78" y={y + 24} font-size="10" font-weight="700" letter-spacing="0.5" fill="currentColor" class={row.hot ? AMBER : undefined} font-family="monospace">{row.title}</text>
    <text x="78" y={y + 44} font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{row.desc}</text>

    <rect x="560" y={y + 16} width="300" height="32" rx="6" fill="currentColor" class={row.hot ? AMBER : undefined} fill-opacity={row.hot ? 0.08 : 0.03} stroke="currentColor" stroke-width={row.hot ? 1.2 : 0.8} stroke-opacity={row.hot ? 1 : 0.3} />
    <text x="710" y={y + 36} text-anchor="middle" font-size="8" font-weight={row.hot ? '700' : '400'} fill="currentColor" class={row.hot ? AMBER : MUTED} font-family="monospace">{row.chip}</text>
  {/each}

  <text x="32" y="594" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.foot}</text>
</svg>
