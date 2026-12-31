const rawSiteUrl = (import.meta.env.VITE_KYC_SITE_URL as string | undefined)?.trim();

/**
 * URL base canônica única do atlas. Em produção aponta para
 * `https://knowyourcs.pages.dev` (ou `VITE_KYC_SITE_URL` ao migrar para domínio próprio).
 */
export const SITE_URL = (rawSiteUrl && rawSiteUrl.length > 0 ? rawSiteUrl : 'https://knowyourcs.pages.dev').replace(
  /\/+$/,
  ''
);

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-cover.jpg`;

export function canonicalUrl(pathname: string): string {
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  if (clean === '/') return `${SITE_URL}/`;
  return `${SITE_URL}${clean.replace(/\/+$/, '')}`;
}

export function absoluteAssetUrl(assetPath: string | undefined): string {
  if (!assetPath) return DEFAULT_OG_IMAGE;
  if (/^https?:\/\//.test(assetPath)) return assetPath;
  const clean = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
  return `${SITE_URL}${clean}`;
}
