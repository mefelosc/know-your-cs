import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DEFAULT_OG_IMAGE, REPO_URL, SITE_URL, absoluteAssetUrl, canonicalUrl, feedbackIssueUrl } from './site';

describe('site canonical & SEO consistency', () => {
  it('builds absolute canonical and asset URLs', () => {
    expect(canonicalUrl('/')).toBe(`${SITE_URL}/`);
    expect(canonicalUrl('/campos')).toBe(`${SITE_URL}/campos`);
    expect(canonicalUrl('faq/')).toBe(`${SITE_URL}/faq`);
    expect(absoluteAssetUrl('/covers/fields/c1.webp')).toBe(`${SITE_URL}/covers/fields/c1.webp`);
    expect(absoluteAssetUrl('https://cdn.example.com/x.jpg')).toBe('https://cdn.example.com/x.jpg');
    expect(absoluteAssetUrl(undefined)).toBe(DEFAULT_OG_IMAGE);
  });

  it('keeps robots.txt, sitemap.xml and og-cover.jpg aligned with SITE_URL', () => {
    const root = resolve(process.cwd());
    const robots = readFileSync(resolve(root, 'static/robots.txt'), 'utf8');
    const sitemap = readFileSync(resolve(root, 'static/sitemap.xml'), 'utf8');
    expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
    expect(sitemap).not.toContain('knowyourcs.dev');

    const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(locs.length).toBeGreaterThan(400);
    for (const loc of locs) {
      expect(loc.startsWith(`${SITE_URL}/`), loc).toBe(true);
    }

    expect(existsSync(resolve(root, 'static/og-cover.jpg'))).toBe(true);
    expect(sitemap).toMatch(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
  });

  it('self-hosts all fonts without Google Fonts references', () => {
    const root = resolve(process.cwd());
    const appHtml = readFileSync(resolve(root, 'src/app.html'), 'utf8');
    const headers = readFileSync(resolve(root, 'static/_headers'), 'utf8');
    for (const host of ['fonts.googleapis.com', 'fonts.gstatic.com']) {
      expect(appHtml).not.toContain(host);
      expect(headers).not.toContain(host);
    }
  });

  it('builds pre-filled GitHub feedback URLs aligned with feedback.yml', () => {
    const root = resolve(process.cwd());
    const tpl = readFileSync(resolve(root, '.github/ISSUE_TEMPLATE/feedback.yml'), 'utf8');
    expect(tpl).toContain('id: page');
    expect(tpl).toContain('id: details');

    const base = new URL(feedbackIssueUrl());
    expect(`${base.origin}${base.pathname}`).toBe(`${REPO_URL}/issues/new`);
    expect(base.searchParams.get('template')).toBe('feedback.yml');
    expect(base.searchParams.get('page')).toBeNull();

    const pt = new URL(
      feedbackIssueUrl({
        blockId: 'por-que-computar',
        blockTitle: 'Por que computar',
        step: 'A história primeiro',
        locale: 'pt'
      })
    );
    expect(pt.searchParams.get('title')).toBe('[por-que-computar] Problema ou sugestão no bloco');
    expect(pt.searchParams.get('page')).toBe(`${SITE_URL}/bloco/por-que-computar`);
    expect(pt.searchParams.get('details')).toContain('Bloco: Por que computar (por-que-computar)');
    expect(pt.searchParams.get('details')).toContain('Idioma: PT-BR');
    expect(pt.searchParams.get('details')).toContain('Etapa: A história primeiro');

    const en = new URL(
      feedbackIssueUrl({
        blockId: 'bits-bytes',
        blockTitle: 'Bits and bytes',
        locale: 'en'
      })
    );
    expect(en.searchParams.get('title')).toBe('[bits-bytes] Issue or suggestion on block');
    expect(en.searchParams.get('details')).toContain('Language: EN');
    expect(en.searchParams.get('details')).not.toContain('Step:');

    const fld = new URL(feedbackIssueUrl({ fieldId: 'c1', locale: 'pt' }));
    expect(fld.searchParams.get('page')).toBe(`${SITE_URL}/campo/c1`);
    expect(fld.searchParams.get('title')).toBe('[campo/c1] Feedback no campo');

    const pathOnly = new URL(feedbackIssueUrl({ pathname: '/campos/', locale: 'pt' }));
    expect(pathOnly.searchParams.get('page')).toBe(`${SITE_URL}/campos`);
  });
});
