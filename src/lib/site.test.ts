import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DEFAULT_OG_IMAGE, SITE_URL, absoluteAssetUrl, canonicalUrl } from './site';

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
});
