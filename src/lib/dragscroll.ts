/**
 * Arrasto com o mouse em fileiras horizontais (vitrine).
 * Só mouse: touch continua 100% nativo (sem pointercancel nem briga).
 * Mata o arrasto nativo do link (ghost drag) e a seleção de texto.
 * Sem pointer capture de propósito: captura retargetiza o clique real
 * para o trilho e o <a> nunca navega. A distinção é por distância:
 * arrastou > 8px = scroll (clique engolido); senão = clique normal.
 */
export function dragscroll(node: HTMLElement) {
  let dragging = false;
  let moved = 0;
  let startX = 0;
  let startScroll = 0;

  function down(e: PointerEvent) {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    dragging = true;
    moved = 0;
    startX = e.clientX;
    startScroll = node.scrollLeft;
  }

  function move(e: PointerEvent) {
    if (!dragging) return;
    moved = Math.max(moved, Math.abs(e.clientX - startX));
    node.scrollLeft = startScroll - (e.clientX - startX);
  }

  function up() {
    dragging = false;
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

  node.addEventListener('pointerdown', down);
  node.addEventListener('pointermove', move);
  node.addEventListener('pointerup', up);
  node.addEventListener('pointercancel', up);
  node.addEventListener('pointerleave', up);
  node.addEventListener('click', click, true);
  node.addEventListener('dragstart', noDrag);

  return {
    destroy() {
      node.removeEventListener('pointerdown', down);
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerup', up);
      node.removeEventListener('pointercancel', up);
      node.removeEventListener('pointerleave', up);
      node.removeEventListener('click', click, true);
      node.removeEventListener('dragstart', noDrag);
    }
  };
}
