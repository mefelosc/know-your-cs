export interface VideoConfig {
  canStream: boolean;
  base: string;
  crossOrigin: 'anonymous' | undefined;
}

export function resolveVideoConfig(rawBase: string | undefined, isDev: boolean): VideoConfig {
  const raw = rawBase?.trim() ?? '';
  const canStream = isDev || raw.length > 0;
  const base = raw === '/' ? '' : raw.replace(/\/+$/, '');
  const crossOrigin = base.length > 0 ? 'anonymous' : undefined;
  return { canStream, base, crossOrigin };
}

export function resolveMediaUrl(base: string, assetPath: string): string {
  if (!assetPath) return '';
  return base ? `${base}${assetPath}` : assetPath;
}
