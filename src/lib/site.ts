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
export const REPO_URL = 'https://github.com/mefelosc/know-your-cs';

export interface FeedbackIssueOptions {
  blockId?: string;
  blockTitle?: string;
  fieldId?: string;
  step?: string;
  locale?: 'pt' | 'en';
  pathname?: string;
}

export function feedbackIssueUrl(opts: FeedbackIssueOptions = {}): string {
  const params = new URLSearchParams({ template: 'feedback.yml' });
  const en = opts.locale === 'en';

  if (opts.blockId) {
    params.set(
      'title',
      en
        ? `[${opts.blockId}] Issue or suggestion on block`
        : `[${opts.blockId}] Problema ou sugestão no bloco`
    );
    params.set('page', canonicalUrl(`/bloco/${opts.blockId}`));
    const lines = [
      en
        ? `Block: ${opts.blockTitle ? `${opts.blockTitle} (${opts.blockId})` : opts.blockId}`
        : `Bloco: ${opts.blockTitle ? `${opts.blockTitle} (${opts.blockId})` : opts.blockId}`,
      en ? 'Language: EN' : 'Idioma: PT-BR'
    ];
    if (opts.step) lines.push(en ? `Step: ${opts.step}` : `Etapa: ${opts.step}`);
    lines.push('', en ? 'What I found:\n' : 'O que encontrei:\n');
    params.set('details', lines.join('\n'));
  } else if (opts.fieldId) {
    params.set(
      'title',
      en ? `[field/${opts.fieldId}] Field feedback` : `[campo/${opts.fieldId}] Feedback no campo`
    );
    params.set('page', canonicalUrl(`/campo/${opts.fieldId}`));
    params.set(
      'details',
      [
        en ? `Field: ${opts.fieldId}` : `Campo: ${opts.fieldId}`,
        en ? 'Language: EN' : 'Idioma: PT-BR',
        '',
        en ? 'What I found:\n' : 'O que encontrei:\n'
      ].join('\n')
    );
  } else if (opts.pathname) {
    params.set('page', canonicalUrl(opts.pathname));
  }

  return `${REPO_URL}/issues/new?${params.toString()}`;
}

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
