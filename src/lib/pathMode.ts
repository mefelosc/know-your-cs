/**
 * Modo de caminho de estudo no bloco (Essencial por padrão vs Completo).
 *
 * - `essential` (padrão): mesa limpa — verbete, 1 vídeo inline, 1 prática,
 *   1 leitura online, espelho aberto opcional, quiz 100% e uma única gaveta
 *   recolhida "Aprofundar mais (+N)".
 * - `full`: exibe todos os recursos, `deepDive` inline e cartões expandidos.
 *
 * Persistência: `kyc-path-mode` ('essential' | 'full'), entra no backup JSON.
 */
import { writable } from 'svelte/store';
import { browser } from '$app/environment';

export type PathMode = 'essential' | 'full';

export const PATH_MODE_KEY = 'kyc-path-mode';

export function parsePathMode(raw: string | null | undefined): PathMode {
  return raw === 'full' ? 'full' : 'essential';
}

function initial(): PathMode {
  if (!browser) return 'essential';
  try {
    return parsePathMode(localStorage.getItem(PATH_MODE_KEY));
  } catch {
    return 'essential';
  }
}

export const pathMode = writable<PathMode>(initial());

if (browser) {
  pathMode.subscribe((mode) => {
    try {
      localStorage.setItem(PATH_MODE_KEY, mode);
    } catch {
      // storage cheio/bloqueado: ignora
    }
  });
}

export function setPathMode(mode: PathMode) {
  pathMode.set(mode);
}
