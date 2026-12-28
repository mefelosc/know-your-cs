import { writable } from 'svelte/store';

export interface LightboxData {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
  creditUrl?: string;
  /** Placa clara em modo escuro para diagramas/SVGs com traço escuro transparente. */
  lightPlate?: boolean;
}

/** Modal de imagem (lightbox): null = fechado. Uma instância global no layout. */
export const lightbox = writable<LightboxData | null>(null);

export function openLightbox(data: LightboxData): void {
  lightbox.set(data);
}

export function closeLightbox(): void {
  lightbox.set(null);
}

// Contagem de travas de scroll compartilhada entre modais (Lightbox, prévia de campo, busca).
let bodyScrollLocks = 0;

export function lockBodyScroll(): void {
  if (typeof document === 'undefined') return;
  bodyScrollLocks += 1;
  if (bodyScrollLocks === 1) {
    document.body.style.overflow = 'hidden';
  }
}

export function unlockBodyScroll(): void {
  if (typeof document === 'undefined') return;
  bodyScrollLocks = Math.max(0, bodyScrollLocks - 1);
  if (bodyScrollLocks === 0) {
    document.body.style.overflow = '';
  }
}
