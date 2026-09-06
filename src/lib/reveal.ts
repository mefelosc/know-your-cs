/** Reveal on scroll: adiciona `is-visible` uma vez (single observer por elemento).
 * Uso: `<div use:reveal>` ou `<div use:reveal={{ delay: 120 }}>`.
 * Animação 100% CSS (ver `.reveal` em app.css); sem JS por frame.
 */
export interface RevealOptions {
  delay?: number;
  rootMargin?: string;
}

const seen = new WeakSet<Element>();

export function reveal(node: HTMLElement, options: RevealOptions = {}) {
  if (seen.has(node)) {
    node.classList.add('is-visible');
    return {};
  }
  seen.add(node);
  if (typeof options.delay === 'number' && options.delay > 0) {
    node.style.transitionDelay = `${options.delay}ms`;
  }
  if (typeof IntersectionObserver === 'undefined') {
    node.classList.add('is-visible');
    return {};
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.disconnect();
        }
      }
    },
    { rootMargin: options.rootMargin ?? '0px 0px -8% 0px', threshold: 0.08 }
  );
  io.observe(node);
  return {
    destroy() {
      io.disconnect();
    }
  };
}
