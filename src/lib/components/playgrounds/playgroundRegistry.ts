/**
 * Registro de playgrounds (simulações interativas dos verbetes).
 * 1 componente Svelte por simulação em `./playgrounds/`, registrado pelo id
 * usado no bloco `{ type: 'interactive', id }`.
 *
 * Regras de todos os playgrounds: stone monocromático, controles discretos,
 * sem som, teclado navegável, prefers-reduced-motion desliga animação,
 * ~200–400 linhas. Cada playground = 1 commit (registro + bloco + teste).
 */
import type { ComponentType } from 'svelte';

export const PLAYGROUND_REGISTRY: Record<string, ComponentType> = {
  // Fase B preenche (bits-flip, sorting-viz, binary-search, ...). Vazio = fallback gracioso.
};
