/**
 * Ação Svelte para montar overlays/modais diretamente em `document.body`,
 * evitando que ancestrais com `backdrop-filter` ou `transform` (como o header)
 * criem um containing block que prenda `position: fixed`.
 */
export function portal(node: HTMLElement) {
  if (typeof document !== 'undefined') {
    document.body.appendChild(node);
  }
  return {
    destroy() {
      node.remove();
    }
  };
}
