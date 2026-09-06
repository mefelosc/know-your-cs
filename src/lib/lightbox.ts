import { writable } from 'svelte/store';

export interface LightboxData {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
  creditUrl?: string;
}

/** Modal de imagem (lightbox): null = fechado. Uma instância global no layout. */
export const lightbox = writable<LightboxData | null>(null);

export function openLightbox(data: LightboxData): void {
  lightbox.set(data);
}

export function closeLightbox(): void {
  lightbox.set(null);
}
