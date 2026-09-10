/**
 * Arrasto com o mouse em fileiras horizontais (vitrine), estilo Netflix.
 * Só mouse: touch continua 100% nativo.
 * - Mata o ghost-drag nativo do <a> e a seleção de texto.
 * - Sem pointer capture (quebrava o clique real): ouvintes de move/up vão
 *   na window durante o gesto, então o mouse pode sair do trilho sem travar.
 * - Snap desligado DURANTE o gesto (brigava com o arrasto e dava tranco);
 *   religa ao soltar.
 * - Inércia (momentum) com rAF + fricção ao soltar; respeita
 *   prefers-reduced-motion.
 * - Distinção por distância: arrastou > 8px = scroll (clique engolido);
 *   senão = clique normal no card.
 */
export function dragscroll(node: HTMLElement) {
  let dragging = false;
  let moved = 0;
  let startX = 0;
  let startScroll = 0;
  let lastX = 0;
  let lastT = 0;
  let velocity = 0; // px por ms, do movimento recente
  let raf = 0;
  const reduceMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function stopMomentum() {
    if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }

  function momentum() {
    stopMomentum();
    // Sem inércia p/ quem desativa animação, ou gesto sem velocidade.
    if (reduceMotion || Math.abs(velocity) < 0.12) return;
    let prev = performance.now();
    const max = node.scrollWidth - node.clientWidth;
    function frame(now: number) {
      const dt = Math.min(64, now - prev);
      prev = now;
      node.scrollLeft += velocity * dt;
      // Fricção exponencial: ~0.95 por frame de 16.7ms.
      velocity *= Math.pow(0.95, dt / 16.7);
      const atEdge = node.scrollLeft <= 0 || node.scrollLeft >= max;
      if (Math.abs(velocity) < 0.05 || atEdge) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
  }

  function onMove(e: PointerEvent) {
    if (!dragging) return;
    const dx = e.clientX - startX;
    moved = Math.max(moved, Math.abs(dx));
    node.scrollLeft = startScroll - dx;
    // Velocidade do gesto: janela curta (últimos ~100ms).
    const now = performance.now();
    const dt = now - lastT;
    if (dt > 0) {
      const v = (e.clientX - lastX) / dt;
      velocity = velocity * 0.7 + v * 0.3;
      // Teto: jitter de eventos com dt sub-ms geraria fling absurdo.
      if (velocity > 4) velocity = 4;
      else if (velocity < -4) velocity = -4;
    }
    lastX = e.clientX;
    lastT = now;
  }

  function onUp() {
    if (!dragging) return;
    dragging = false;
    node.classList.remove('is-dragging');
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onUp);
    momentum();
  }

  function down(e: PointerEvent) {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    stopMomentum();
    dragging = true;
    moved = 0;
    velocity = 0;
    startX = e.clientX;
    lastX = e.clientX;
    lastT = performance.now();
    startScroll = node.scrollLeft;
    node.classList.add('is-dragging');
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  }

  // Clique pós-arrasto não navega (captura: roda antes do <a>).
  function click(e: MouseEvent) {
    if (moved > 8) {
      e.preventDefault();
      e.stopPropagation();
    }
    moved = 0;
  }

  function noDrag(e: DragEvent) {
    e.preventDefault();
  }

  // Roda do mouse por cima do trilho não deve brigar com a inércia.
  function wheel() {
    stopMomentum();
  }

  node.addEventListener('pointerdown', down);
  node.addEventListener('click', click, true);
  node.addEventListener('dragstart', noDrag);
  node.addEventListener('wheel', wheel, { passive: true });

  return {
    destroy() {
      stopMomentum();
      node.removeEventListener('pointerdown', down);
      node.removeEventListener('click', click, true);
      node.removeEventListener('dragstart', noDrag);
      node.removeEventListener('wheel', wheel);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    }
  };
}
