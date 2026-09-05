/**
 * Registro de diagramas SVG inline (código do app, tema-aware).
 * Exceção aprovada à regra "só Commons": SVG aqui é código versionado,
 * não mídia externa — usa currentColor e respeita o tema via CSS.
 *
 * 1 tópico = 1 entrada: importe o componente e registre pelo id usado
 * no bloco `{ type: 'svg', id }` do verbete.
 */
import type { ComponentType } from 'svelte';

export const SVG_REGISTRY: Record<string, ComponentType> = {
  // Fase B preenche (stack-heap-diagram, tcp-handshake, ...). Vazio = fallback gracioso.
};
