#!/usr/bin/env node
/**
 * Upload em lote dos 64 MP4s + 64 legendas `.vtt` em `static/videos/campos/`
 * para o bucket R2 via `cf r2 objects put` (limite 300 MB/objeto; maior MP4: ~36 MB).
 *
 * Uso:
 *   node tools/upload_videos_r2.mjs --dry-run
 *   node tools/upload_videos_r2.mjs --only aprender-a-aprender --dry-run
 *   node tools/upload_videos_r2.mjs --bucket kycs-videos --skip-existing --concurrency 4
 *
 * Nota: `cf r2 objects put` não expõe `--cache-control`; o Worker
 * `cloudflare-media` já envia `Cache-Control: public, max-age=31536000, immutable`
 * e CORS em toda resposta GET/HEAD.
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const EXPECTED_MP4 = 64;
const EXPECTED_VTT = 64;
const DEFAULT_BUCKET = 'kycs-videos';
const DEFAULT_DIR = path.resolve(import.meta.dirname, '..', 'static', 'videos', 'campos');
const PREFIX = 'videos/campos';
const ALLOWED_NAME_RE = /^[a-z0-9-]+(?:\.en)?\.(mp4|vtt)$/;

function parseArgs(argv) {
  const opts = {
    bucket: DEFAULT_BUCKET,
    dir: DEFAULT_DIR,
    only: '',
    concurrency: 4,
    skipExisting: false,
    retry: 2,
    dryRun: false
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--dry-run') opts.dryRun = true;
    else if (arg === '--skip-existing') opts.skipExisting = true;
    else if (arg === '--bucket') opts.bucket = argv[++i] ?? '';
    else if (arg === '--dir') opts.dir = path.resolve(argv[++i] ?? '');
    else if (arg === '--only') opts.only = argv[++i] ?? '';
    else if (arg === '--concurrency') opts.concurrency = Number(argv[++i]);
    else if (arg === '--retry') opts.retry = Number(argv[++i]);
    else if (arg === '--help' || arg === '-h') {
      console.log(
        [
          'Uso: node tools/upload_videos_r2.mjs [opções]',
          '  --bucket <nome>       Bucket R2 (padrão: kycs-videos)',
          '  --dir <caminho>       Pasta com *.mp4/*.vtt (padrão: static/videos/campos)',
          '  --only <campo>        Envia apenas os 4 arquivos de um campo (piloto)',
          '  --concurrency <N>     Uploads paralelos (padrão: 4)',
          '  --skip-existing       Lista objetos no bucket e pula chaves já enviadas',
          '  --retry <N>           Tentativas extras em caso de falha (padrão: 2)',
          '  --dry-run             Apenas mostra o plano sem chamar o upload real'
        ].join('\n')
      );
      process.exit(0);
    } else {
      throw new Error(`Argumento desconhecido: ${arg}`);
    }
  }

  if (!opts.bucket.trim()) throw new Error('--bucket não pode ser vazio.');
  if (!Number.isInteger(opts.concurrency) || opts.concurrency < 1) {
    throw new Error('--concurrency deve ser inteiro >= 1.');
  }
  if (!Number.isInteger(opts.retry) || opts.retry < 0) {
    throw new Error('--retry deve ser inteiro >= 0.');
  }
  return opts;
}

function formatBytes(bytes) {
  if (bytes >= 1024 ** 3) return `${(bytes / 1024 ** 3).toFixed(2)} GiB`;
  if (bytes >= 1024 ** 2) return `${(bytes / 1024 ** 2).toFixed(1)} MiB`;
  if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)} KiB`;
  return `${bytes} B`;
}

function contentTypeFor(filename) {
  return filename.endsWith('.vtt') ? 'text/vtt; charset=utf-8' : 'video/mp4';
}

function collectFiles(dir, only) {
  if (!fs.existsSync(dir)) {
    throw new Error(`Diretório não encontrado: ${dir}`);
  }
  const allEntries = fs
    .readdirSync(dir)
    .filter((name) => name.endsWith('.mp4') || name.endsWith('.vtt'))
    .sort();

  const invalid = allEntries.filter((name) => !ALLOWED_NAME_RE.test(name));
  if (invalid.length > 0) {
    throw new Error(`Arquivos fora do padrão allowlist: ${invalid.join(', ')}`);
  }

  let selected = allEntries;
  if (only) {
    const allowed = new Set([`${only}.mp4`, `${only}.en.mp4`, `${only}.vtt`, `${only}.en.vtt`]);
    selected = allEntries.filter((name) => allowed.has(name));
    if (selected.length !== 4) {
      throw new Error(
        `Esperados 4 arquivos para --only ${only}, encontrados ${selected.length}: ${selected.join(', ')}`
      );
    }
  } else {
    const mp4Count = allEntries.filter((n) => n.endsWith('.mp4')).length;
    const vttCount = allEntries.filter((n) => n.endsWith('.vtt')).length;
    if (mp4Count !== EXPECTED_MP4 || vttCount !== EXPECTED_VTT) {
      throw new Error(
        `Contagem inesperada em ${dir}: ${mp4Count} MP4 / ${vttCount} VTT (esperado: ${EXPECTED_MP4} MP4 / ${EXPECTED_VTT} VTT).`
      );
    }
  }

  return selected.map((name) => {
    const fullPath = path.join(dir, name);
    const stat = fs.statSync(fullPath);
    return {
      name,
      key: `${PREFIX}/${name}`,
      fullPath,
      size: stat.size,
      contentType: contentTypeFor(name)
    };
  });
}

function runCf(args) {
  return new Promise((resolve, reject) => {
    const child = spawn('cf', args, { stdio: ['ignore', 'pipe', 'pipe'] });
    let stdout = '';
    let stderr = '';
    child.stdout.setEncoding('utf8');
    child.stderr.setEncoding('utf8');
    child.stdout.on('data', (chunk) => (stdout += chunk));
    child.stderr.on('data', (chunk) => (stderr += chunk));
    child.on('error', reject);
    child.on('close', (code) => {
      if (code === 0) resolve({ stdout, stderr });
      else reject(new Error(`cf exited with code ${code}: ${stderr.trim() || stdout.trim()}`));
    });
  });
}

async function listExistingKeys(bucket) {
  const existing = new Map();
  let cursor = '';

  for (let page = 0; page < 50; page++) {
    const args = [
      'r2',
      'objects',
      'list',
      '--bucket-name',
      bucket,
      '--prefix',
      `${PREFIX}/`,
      '--per-page',
      '1000'
    ];
    if (cursor) args.push('--cursor', cursor);

    const { stdout } = await runCf(args);
    const parsed = JSON.parse(stdout);
    const items = Array.isArray(parsed)
      ? parsed
      : Array.isArray(parsed?.objects)
        ? parsed.objects
        : Array.isArray(parsed?.result)
          ? parsed.result
          : [];

    for (const item of items) {
      if (item && typeof item.key === 'string') {
        existing.set(item.key, typeof item.size === 'number' ? item.size : -1);
      }
    }

    const nextCursor = parsed?.cursor ?? parsed?.result_info?.cursor ?? '';
    const truncated = Boolean(parsed?.truncated ?? parsed?.result_info?.is_truncated);
    if (!truncated || !nextCursor || nextCursor === cursor) break;
    cursor = String(nextCursor);
  }

  return existing;
}

async function uploadOne(bucket, item, retry, dryRun) {
  const args = [
    'r2',
    'objects',
    'put',
    item.key,
    '--bucket-name',
    bucket,
    '--file',
    item.fullPath,
    '--content-type',
    item.contentType,
    '--content-length',
    String(item.size)
  ];

  if (dryRun) {
    console.log(`[dry-run] ${item.key} (${formatBytes(item.size)}, ${item.contentType})`);
    return;
  }

  let lastErr;
  for (let attempt = 0; attempt <= retry; attempt++) {
    try {
      await runCf(args);
      console.log(`[ok] ${item.key} (${formatBytes(item.size)})`);
      return;
    } catch (err) {
      lastErr = err;
      if (attempt < retry) {
        console.warn(`[retry ${attempt + 1}/${retry}] ${item.key}: ${err.message}`);
        await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
      }
    }
  }
  throw new Error(`Falhou ao enviar ${item.key}: ${lastErr?.message ?? lastErr}`);
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const files = collectFiles(opts.dir, opts.only);
  const totalBytes = files.reduce((sum, f) => sum + f.size, 0);
  const mp4Count = files.filter((f) => f.name.endsWith('.mp4')).length;
  const vttCount = files.filter((f) => f.name.endsWith('.vtt')).length;

  console.log(
    `Plano: ${files.length} arquivos (${mp4Count} MP4, ${vttCount} VTT, ${formatBytes(totalBytes)}) -> R2 "${opts.bucket}/${PREFIX}/"`
  );

  let queue = files;
  if (opts.skipExisting) {
    if (opts.dryRun) {
      console.log('[dry-run] --skip-existing ignorado no modo dry-run (não consulta bucket remoto).');
    } else {
      const existing = await listExistingKeys(opts.bucket);
      const before = queue.length;
      queue = queue.filter((item) => {
        const remoteSize = existing.get(item.key);
        return remoteSize === undefined || (remoteSize >= 0 && remoteSize !== item.size);
      });
      console.log(`Ignorando ${before - queue.length} já presentes com mesmo tamanho; restam ${queue.length}.`);
    }
  }

  if (queue.length === 0) {
    console.log('Nada a enviar.');
    return;
  }

  let idx = 0;
  let failed = 0;
  const workers = Array.from({ length: Math.min(opts.concurrency, queue.length) }, async () => {
    while (idx < queue.length) {
      const item = queue[idx++];
      try {
        await uploadOne(opts.bucket, item, opts.retry, opts.dryRun);
      } catch (err) {
        failed++;
        console.error(`[erro] ${err.message}`);
      }
    }
  });

  await Promise.all(workers);

  if (failed > 0) {
    console.error(`Concluído com ${failed} erro(s). Reexecute com --skip-existing para retomar.`);
    process.exit(1);
  }
  console.log(`Concluído: ${queue.length} arquivo(s) processado(s)${opts.dryRun ? ' (dry-run)' : ''}.`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
