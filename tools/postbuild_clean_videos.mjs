#!/usr/bin/env node
/**
 * Remove `build/videos` e `.svelte-kit/output/client/videos` após `vite build`.
 * Os 64 MP4s locais somam ~1,6 GB (arquivos de até 36 MB, acima do limite de
 * 25 MiB por asset do Workers Static Assets); em produção vêm do R2 via
 * `VITE_KYC_VIDEO_BASE`. Use `KYC_KEEP_LOCAL_BUILD_VIDEOS=1` apenas se quiser
 * manter os vídeos no build local. Nunca toca em `static/videos/`.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

if (process.env.KYC_KEEP_LOCAL_BUILD_VIDEOS !== '1') {
  for (const rel of ['build/videos', '.svelte-kit/output/client/videos']) {
    const target = path.join(root, rel);
    if (fs.existsSync(target)) {
      fs.rmSync(target, { recursive: true, force: true });
      console.log(`postbuild: removido ${rel} (static/videos preservado)`);
    }
  }
}
