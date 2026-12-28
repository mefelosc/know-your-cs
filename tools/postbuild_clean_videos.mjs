#!/usr/bin/env node
/**
 * Remove `build/videos` após `vite build` quando `VITE_KYC_VIDEO_BASE` está vazio,
 * evitando publicar ~130 MiB de MP4s locais não referenciados em produção.
 * Nunca toca em `static/videos/`.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

let videoBase = process.env.VITE_KYC_VIDEO_BASE ?? '';
if (!videoBase) {
  for (const fn of ['.env.production.local', '.env.production', '.env.local', '.env']) {
    const fp = path.join(root, fn);
    if (!fs.existsSync(fp)) continue;
    for (const line of fs.readFileSync(fp, 'utf8').split(/\r?\n/)) {
      const m = line.match(/^\s*(?:export\s+)?VITE_KYC_VIDEO_BASE\s*=\s*(.+?)\s*$/);
      if (m) {
        videoBase = m[1].replace(/^['"]|['"]$/g, '').trim();
        break;
      }
    }
    if (videoBase) break;
  }
}

if (!videoBase.trim()) {
  for (const rel of ['build/videos', '.svelte-kit/output/client/videos']) {
    const target = path.join(root, rel);
    if (fs.existsSync(target)) {
      fs.rmSync(target, { recursive: true, force: true });
      console.log(`postbuild: removido ${rel} (VITE_KYC_VIDEO_BASE vazio; static/videos preservado)`);
    }
  }
}
