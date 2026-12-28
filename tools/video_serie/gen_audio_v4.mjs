#!/usr/bin/env node
/**
 * gen_audio_v4.mjs — Extrator autocontido de narrações Google Gemini TTS (Alnilam)
 * para data/video-scripts-v4.json, sem dependência de skills ou caminhos externos.
 *
 * Modos:
 *   (padrão) Extrai até --limit narrações (1 chamada por vídeo, PT 00..31 primeiro, depois EN 00..31),
 *            com rotação automática pelos 5 modelos Gemini TTS disponíveis na chave, validação real
 *            (RIFF/WAVE, duração, volumedetect) e compactação lossless em FLAC 24 kHz mono em
 *            data/video-v4/audio/<fieldId>-<lang>.flac (+ .meta.json + manifest.json).
 *   --split  Decodifica os .flac extraídos e fatia em 6 WAVs (-16 LUFS, 44.1 kHz mono) + timings.json
 *            + captions.vtt em ~/Videos/kyc-aula/serie-v4/audio/<fieldId>-<lang>/ usando Whisper local
 *            (whisper-cli / faster-whisper / hyperframes transcribe) com fallback ffmpeg silencedetect.
 *
 * Segurança: lê GEMINI_API_KEY / GOOGLE_API_KEY de .env.local / .env / process.env sem nunca imprimir
 * a chave em logs ou mensagens de erro.
 */
import { createHash } from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  rmSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '../..');
const SCRIPTS_V4 = join(ROOT, 'data/video-scripts-v4.json');
const OUT_AUDIO_ROOT = join(ROOT, 'data/video-v4/audio');
const MANIFEST_PATH = join(OUT_AUDIO_ROOT, 'manifest.json');
const DESKTOP_AUDIO_ROOT = join(process.env.HOME || '', 'Videos/kyc-aula/serie-v4/audio');

const DEFAULT_MODELS = [
  'gemini-3.8-flash-tts',
  'gemini-3.8-flash-lite-tts',
  'gemini-3.1-flash-tts-preview',
  'gemini-2.5-flash-preview-tts',
  'gemini-2.5-pro-preview-tts',
];

const STYLE = {
  pt: 'Narrador masculino brasileiro de documentário científico e histórico. Voz grave, calma, envolvente, firme e natural. Pronúncia brasileira natural de nomes próprios e termos técnicos em inglês, sem soar robótico nem exagerado.',
  en: 'Engaging serious science and history documentary male narrator. Warm deep voice, crisp pacing, curious and authoritative delivery, zero hype.',
};

const BEAT_IDS = ['01-gancho', '02-virada', '03-mecanismo', '04-escala', '05-hoje', '06-fecho'];

const TRIM_EDGE_SILENCE =
  'silenceremove=start_periods=1:start_threshold=-48dB:start_duration=0.05,areverse,silenceremove=start_periods=1:start_threshold=-48dB:start_duration=0.05,areverse';

// Carrega GEMINI_API_KEY / GOOGLE_API_KEY de .env.local / .env sem vazar em logs
for (const fn of ['.env.local', '.env']) {
  const fp = join(ROOT, fn);
  if (!existsSync(fp)) continue;
  for (const line of readFileSync(fp, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*(?:export\s+)?(GEMINI_API_KEY|GOOGLE_API_KEY)\s*=\s*(.+?)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
}

const args = process.argv.slice(2);
const hasFlag = (k) => args.includes(k);
const flag = (k, def) => {
  const i = args.indexOf(k);
  return i >= 0 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : def;
};

const VOICE = flag('--voice', 'Alnilam');
const LANG_ARG = flag('--lang', 'both');
const ORDER = flag('--order', 'pt-first'); // 'pt-first' | 'interleaved'
const FIELDS_FILTER = flag('--fields', '') ? new Set(flag('--fields', '').split(',').map((s) => s.trim()).filter(Boolean)) : null;
const LIMIT = Number(flag('--limit', '64'));
const MODELS = flag('--models', DEFAULT_MODELS.join(',')).split(',').map((s) => s.trim()).filter(Boolean);
const FORCE = hasFlag('--force');
const SPLIT_MODE = hasFlag('--split');
const DRY_RUN = hasFlag('--dry-run');

function getApiKey() {
  return process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '';
}

function redact(msg) {
  const key = getApiKey();
  if (!key) return String(msg ?? '');
  return String(msg ?? '').split(key).join('[redacted]');
}

function countWords(text) {
  return (text.match(/[A-Za-zÀ-ÿ0-9]+(?:[-'][A-Za-zÀ-ÿ0-9]+)*/g) || []).length;
}

function sha256(text) {
  return createHash('sha256').update(text, 'utf8').digest('hex');
}

function probeDur(file) {
  const out = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], {
    encoding: 'utf8',
  }).trim();
  return Number(out);
}

function measureMeanVolume(file) {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-i', file, '-af', 'volumedetect', '-f', 'null', '-'], {
    encoding: 'utf8',
  });
  const text = `${r.stderr || ''}\n${r.stdout || ''}`;
  const m = text.match(/mean_volume:\s*([-\d.]+)\s*dB/);
  return m ? Number(m[1]) : -99;
}

function isWavBuffer(buf) {
  return (
    buf &&
    buf.length > 44 &&
    buf.toString('ascii', 0, 4) === 'RIFF' &&
    buf.toString('ascii', 8, 12) === 'WAVE'
  );
}

function pcmToWav(pcm, mime = '') {
  const rateMatch = /(?:^|;)\s*rate=(\d+)(?:;|$)/i.exec(mime);
  const rate = rateMatch ? Number(rateMatch[1]) : 24000;
  const chMatch = /(?:^|;)\s*channels=([^;]+)/i.exec(mime);
  if (chMatch && chMatch[1].trim() !== '1') {
    throw new Error(`PCM channels não suportado: ${chMatch[1]}`);
  }
  if (!Number.isInteger(rate) || rate < 8000 || rate > 96000 || !pcm.length || pcm.length % 2 !== 0) {
    throw new Error(`PCM inválido (rate=${rate}, bytes=${pcm.length})`);
  }
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write('WAVEfmt ', 8);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(rate, 24);
  header.writeUInt32LE(rate * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write('data', 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

function toWavBytes(b64Data, mimeType) {
  const raw = Buffer.from(b64Data, 'base64');
  const mime = String(mimeType || '').toLowerCase();
  if (mime.startsWith('audio/wav') || mime.startsWith('audio/x-wav') || isWavBuffer(raw)) {
    return raw;
  }
  if (/^audio\/(?:l16|pcm)(?:;|$)/i.test(mime)) {
    return pcmToWav(raw, mime);
  }
  throw new Error(`Formato de áudio não suportado: ${mimeType || 'vazio'}`);
}

async function callInteractions({ model, text, lang, useStyle, key }) {
  const content = { type: 'text', text };
  if (useStyle && STYLE[lang]) {
    content.annotations = [{ type: 'speech_metadata', style: STYLE[lang] }];
  }
  const body = {
    model,
    input: [{ type: 'user_input', content: [content] }],
    response_format: model.startsWith('gemini-3.8-') ? { type: 'audio', mime_type: 'audio/wav' } : { type: 'audio' },
    generation_config: { speech_config: [{ voice: VOICE }] },
    store: false,
  };
  const res = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    signal: AbortSignal.timeout(120_000),
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const detail = await res.text();
    const err = new Error(`HTTP ${res.status}: ${redact(detail).slice(0, 320)}`);
    err.status = res.status;
    err.detail = redact(detail);
    throw err;
  }
  const payload = await res.json();
  if (payload.status !== 'completed') {
    throw new Error(`interactions não completou (${payload.status ?? 'sem status'})`);
  }
  const audioParts = (payload.steps ?? [])
    .filter((s) => s.type === 'model_output')
    .flatMap((s) => s.content ?? [])
    .filter((p) => p.type === 'audio' && p.data);
  if (audioParts.length !== 1) {
    throw new Error(`interactions retornou ${audioParts.length} blocos de áudio`);
  }
  return toWavBytes(audioParts[0].data, audioParts[0].mime_type);
}

async function callGenerateContent({ model, text, key }) {
  // Texto puro sem prefixo de instrução em inglês para não vazar na fala dos modelos 2.5/3.1
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const body = {
    contents: [{ parts: [{ text }] }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: VOICE },
        },
      },
    },
  };
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    signal: AbortSignal.timeout(120_000),
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const detail = await res.text();
    const err = new Error(`HTTP ${res.status}: ${redact(detail).slice(0, 320)}`);
    err.status = res.status;
    err.detail = redact(detail);
    throw err;
  }
  const payload = await res.json();
  const parts = payload?.candidates?.[0]?.content?.parts ?? [];
  const audioPart = parts.find((p) => p.inlineData?.data || p.inline_data?.data);
  if (!audioPart) {
    throw new Error(`generateContent sem áudio (parts=${parts.length})`);
  }
  const inline = audioPart.inlineData || audioPart.inline_data;
  return toWavBytes(inline.data, inline.mimeType || inline.mime_type);
}

function isQuotaDayOrUnsupported(err) {
  const msg = String(err?.detail || err?.message || '');
  return (
    /requests per day|perday|per day|limit:\s*0|quota.*exceeded.*day|not found|not supported|unknown model/i.test(msg) ||
    err?.status === 404
  );
}

function isAuthFatal(err) {
  return err?.status === 401 || err?.status === 403 || /api_key_invalid|invalid api key/i.test(String(err?.detail || err?.message || ''));
}

function isRetryable(err) {
  const msg = String(err?.detail || err?.message || '');
  return (
    err?.status === 429 ||
    err?.status === 500 ||
    err?.status === 503 ||
    /perminute|per minute|resource_exhausted|service_unavailable|temporarily unavailable|fetch failed|timeout|abort/i.test(msg)
  );
}

const exhaustedModels = new Map(); // model -> reason

async function synthesizeOne({ text, lang, key }) {
  for (const model of MODELS) {
    if (exhaustedModels.has(model)) continue;
    const isModern38 = model.startsWith('gemini-3.8-');
    let tryInteractionsFallback = !isModern38;

    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        let wavBytes;
        let endpoint;
        if (isModern38) {
          endpoint = 'interactions';
          wavBytes = await callInteractions({ model, text, lang, useStyle: true, key });
        } else {
          try {
            endpoint = 'generateContent';
            wavBytes = await callGenerateContent({ model, text, key });
          } catch (gcErr) {
            if (isAuthFatal(gcErr)) throw gcErr;
            if (tryInteractionsFallback && (gcErr.status === 400 || gcErr.status === 404)) {
              console.log(`  [FALLBACK] ${model} generateContent HTTP ${gcErr.status}; tentando interactions sem prefixo...`);
              tryInteractionsFallback = false;
              endpoint = 'interactions';
              wavBytes = await callInteractions({ model, text, lang, useStyle: false, key });
            } else {
              throw gcErr;
            }
          }
        }
        if (!isWavBuffer(wavBytes)) {
          throw new Error('Header RIFF/WAVE inválido');
        }
        return { ok: true, model, endpoint, wavBytes };
      } catch (rawErr) {
        const errMsg = redact(rawErr?.message || rawErr);
        if (isAuthFatal(rawErr)) {
          return { ok: false, authFatal: true, error: errMsg };
        }
        if (isQuotaDayOrUnsupported(rawErr)) {
          console.log(`  [SKIP-MODEL] ${model}: ${errMsg.slice(0, 160)}`);
          exhaustedModels.set(model, errMsg.slice(0, 160));
          break;
        }
        if (rawErr?.status === 400) {
          console.log(`  [SKIP-MODEL] ${model} HTTP 400: ${errMsg.slice(0, 160)}`);
          exhaustedModels.set(model, errMsg.slice(0, 160));
          break;
        }
        if (isRetryable(rawErr) && attempt < 3) {
          const isRpm = rawErr?.status === 429 || /perminute|per minute|resource_exhausted/i.test(errMsg);
          const waitMs = isRpm ? 22_000 : 3_500 * attempt;
          console.log(`  [WAIT ${Math.round(waitMs / 1000)}s] ${model} (${attempt}/3): ${errMsg.slice(0, 100)}`);
          await new Promise((r) => setTimeout(r, waitMs));
          continue;
        }
        if (isRetryable(rawErr) && attempt === 3) {
          console.log(`  [SKIP-MODEL] ${model} esgotou retries (${errMsg.slice(0, 120)})`);
          exhaustedModels.set(model, errMsg.slice(0, 160));
          break;
        }
        console.log(`  [ERR] ${model}: ${errMsg.slice(0, 160)}`);
        exhaustedModels.set(model, errMsg.slice(0, 160));
        break;
      }
    }
  }
  return { ok: false, exhausted: exhaustedModels.size >= MODELS.length };
}

function buildQueue(fields) {
  const langs = LANG_ARG === 'both' ? ['pt', 'en'] : [LANG_ARG];
  const queue = [];
  if (ORDER === 'pt-first') {
    for (const lang of langs) {
      for (const f of fields) {
        if (FIELDS_FILTER && !FIELDS_FILTER.has(f.id)) continue;
        queue.push({ field: f, lang });
      }
    }
  } else {
    for (const f of fields) {
      if (FIELDS_FILTER && !FIELDS_FILTER.has(f.id)) continue;
      for (const lang of langs) queue.push({ field: f, lang });
    }
  }
  return queue;
}

function loadExistingValidMeta(flacPath, metaPath, expectedSha) {
  if (FORCE) return null;
  if (!existsSync(flacPath) || !existsSync(metaPath)) return null;
  try {
    const stat = statSync(flacPath);
    if (stat.size < 40_000) return null;
    const meta = JSON.parse(readFileSync(metaPath, 'utf8'));
    if (meta.scriptSha256 === expectedSha) return meta;
  } catch {
    return null;
  }
  return null;
}

function writeManifest(fields) {
  mkdirSync(OUT_AUDIO_ROOT, { recursive: true });
  const entries = [];
  const remaining = [];
  const byModel = {};

  for (const lang of ['pt', 'en']) {
    for (const f of fields) {
      const id = `${f.id}-${lang}`;
      const flacPath = join(OUT_AUDIO_ROOT, `${id}.flac`);
      const metaPath = join(OUT_AUDIO_ROOT, `${id}.meta.json`);
      const narrations = f[lang].scenes.map((s) => s.narration.trim());
      const joined = narrations.join('\n\n');
      const expectedSha = sha256(`${lang}|${VOICE}|${joined}`);
      if (existsSync(flacPath) && existsSync(metaPath)) {
        try {
          const meta = JSON.parse(readFileSync(metaPath, 'utf8'));
          if (meta.scriptSha256 === expectedSha && statSync(flacPath).size >= 40_000) {
            entries.push({
              id,
              num: f.num,
              fieldId: f.id,
              lang,
              file: `${id}.flac`,
              model: meta.model,
              endpoint: meta.endpoint,
              duration: meta.duration,
              bytes: meta.bytes,
              meanVolumeDb: meta.meanVolumeDb,
              scriptSha256: meta.scriptSha256,
            });
            byModel[meta.model] = (byModel[meta.model] || 0) + 1;
            continue;
          }
        } catch {
          // cai em remaining
        }
      }
      remaining.push({ id, num: f.num, fieldId: f.id, lang });
    }
  }

  const manifest = {
    version: 4,
    voice: VOICE,
    updatedAt: new Date().toISOString(),
    targetTotal: fields.length * 2,
    extractedCount: entries.length,
    remainingCount: remaining.length,
    modelsBreakdown: byModel,
    exhaustedModels: Object.fromEntries(exhaustedModels.entries()),
    entries,
    remaining,
  };
  writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n');
  return manifest;
}

function cleanupFiles(paths) {
  for (const p of paths) {
    try {
      if (existsSync(p)) unlinkSync(p);
    } catch {}
  }
}

async function runExtract(fields) {
  const key = getApiKey();
  if (!key && !DRY_RUN) {
    console.error('ERRO: GEMINI_API_KEY ou GOOGLE_API_KEY não encontrada em .env.local, .env ou ambiente.');
    process.exit(1);
  }
  mkdirSync(OUT_AUDIO_ROOT, { recursive: true });
  const queue = buildQueue(fields);
  let extractedThisRun = 0;

  for (const { field, lang } of queue) {
    if (extractedThisRun >= LIMIT) break;
    const id = `${field.id}-${lang}`;
    const flacPath = join(OUT_AUDIO_ROOT, `${id}.flac`);
    const metaPath = join(OUT_AUDIO_ROOT, `${id}.meta.json`);
    const narrations = field[lang].scenes.map((s) => s.narration.trim());
    const joined = narrations.join('\n\n');
    const words = countWords(joined);
    const expectedSha = sha256(`${lang}|${VOICE}|${joined}`);

    if (loadExistingValidMeta(flacPath, metaPath, expectedSha)) {
      continue;
    }

    if (DRY_RUN) {
      console.log(`[DRY-RUN] ${String(field.num).padStart(2, '0')} ${id} (${words} palavras)`);
      extractedThisRun += 1;
      continue;
    }

    if (exhaustedModels.size >= MODELS.length) {
      console.log('STOP: todos os modelos Gemini TTS atingiram limite ou ficaram indisponíveis hoje.');
      break;
    }

    console.log(`=== EXTRACT ${String(field.num).padStart(2, '0')} ${id} (${words} palavras, voz=${VOICE}) ===`);
    const res = await synthesizeOne({ text: joined, lang, key });
    if (res.authFatal) {
      console.error(`FATAL AUTH: ${res.error}`);
      writeManifest(fields);
      process.exit(2);
    }
    if (!res.ok) {
      if (res.exhausted) {
        console.log('STOP: cota diária atingida em todos os modelos configurados.');
        break;
      }
      continue;
    }

    const tmpWav = join(OUT_AUDIO_ROOT, `.${id}.raw.wav`);
    const tmpFlac = join(OUT_AUDIO_ROOT, `.${id}.tmp.flac`);
    try {
      writeFileSync(tmpWav, res.wavBytes);
      const dur = Number(probeDur(tmpWav).toFixed(3));
      const minDur = Math.max(28, Number((words * 0.22).toFixed(2)));
      const maxDur = 125;
      const meanDb = measureMeanVolume(tmpWav);
      if (!Number.isFinite(dur) || dur < minDur || dur > maxDur) {
        throw new Error(`Duração inválida: ${dur}s (esperado ${minDur}s-${maxDur}s para ${words} palavras)`);
      }
      if (meanDb <= -42) {
        throw new Error(`Áudio silencioso demais: mean_volume=${meanDb} dB`);
      }

      execFileSync('ffmpeg', [
        '-y', '-v', 'error', '-i', tmpWav,
        '-ar', '24000', '-ac', '1', '-c:a', 'flac', '-compression_level', '8',
        tmpFlac,
      ]);
      const flacBytes = statSync(tmpFlac).size;
      if (flacBytes < 40_000) {
        throw new Error(`FLAC muito pequeno (${flacBytes} bytes)`);
      }
      renameSync(tmpFlac, flacPath);
      const meta = {
        fieldId: field.id,
        num: field.num,
        lang,
        voice: VOICE,
        model: res.model,
        endpoint: res.endpoint,
        scriptSha256: expectedSha,
        words,
        duration: dur,
        meanVolumeDb: meanDb,
        bytes: flacBytes,
        createdAt: new Date().toISOString(),
      };
      writeFileSync(metaPath, JSON.stringify(meta, null, 2) + '\n');
      cleanupFiles([tmpWav]);
      extractedThisRun += 1;
      const man = writeManifest(fields);
      console.log(
        `  OK ${id}.flac | ${dur.toFixed(1)}s | ${(flacBytes / 1024 / 1024).toFixed(2)} MB | ` +
          `${meanDb.toFixed(1)} dB | ${res.model} (${res.endpoint}) | total=${man.extractedCount}/${man.targetTotal}`
      );
    } catch (err) {
      cleanupFiles([tmpWav, tmpFlac]);
      console.log(`  [FAIL-VALIDATE] ${id}: ${redact(err?.message || err)}`);
    }
  }

  if (DRY_RUN) {
    console.log(`DRY-RUN DONE: ${extractedThisRun} pendente(s) na fila.`);
    return;
  }

  const finalMan = writeManifest(fields);
  console.log(
    `EXTRACT SUMMARY: +${extractedThisRun} nesta rodada | ` +
      `${finalMan.extractedCount}/${finalMan.targetTotal} extraídos | ` +
      `${finalMan.remainingCount} restantes | modelos=${JSON.stringify(finalMan.modelsBreakdown)}`
  );
  if (finalMan.remainingCount > 0) {
    console.log('Próximos pendentes:', finalMan.remaining.slice(0, 8).map((r) => r.id).join(', '));
  }
}

/* ==================== MODO --split (OFFLINE NO DESKTOP) ==================== */

function normWord(w) {
  return String(w || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
}

function cmdExists(cmd) {
  const r = spawnSync('which', [cmd], { encoding: 'utf8' });
  return r.status === 0;
}

function normalizeWav(src, dst) {
  execFileSync('ffmpeg', [
    '-y', '-v', 'error', '-i', src,
    '-af', 'loudnorm=I=-16:TP=-1.5:LRA=9,aresample=44100',
    '-ac', '1', dst,
  ]);
}

function detectPauses(fullWav, noise, minDur) {
  const r = spawnSync('ffmpeg', ['-i', fullWav, '-af', `silencedetect=noise=${noise}:d=${minDur}`, '-f', 'null', '-'], {
    encoding: 'utf8',
  });
  const text = `${r.stderr || ''}\n${r.stdout || ''}`;
  const pauses = [];
  let start = null;
  for (const line of text.split(/\r?\n/)) {
    const ms = line.match(/silence_start:\s*([0-9.]+)/);
    const me = line.match(/silence_end:\s*([0-9.]+)\s*\|\s*silence_duration:\s*([0-9.]+)/);
    if (ms) start = Number(ms[1]);
    if (me && start !== null) {
      pauses.push({ start, end: Number(me[1]), dur: Number(me[2]), mid: (start + Number(me[1])) / 2 });
      start = null;
    }
  }
  return pauses;
}

function sliceSegments(fullWav, cuts, outDir, texts) {
  const tmpSegs = [];
  const toClean = [];
  for (let i = 0; i < texts.length; i++) {
    const dur = cuts[i + 1] - cuts[i];
    if (dur < 2.8 || dur > 28.0) {
      cleanupFiles(toClean);
      return null;
    }
    const rawSeg = join(outDir, `${BEAT_IDS[i]}.split.raw.wav`);
    const tmpSeg = join(outDir, `${BEAT_IDS[i]}.split.tmp.wav`);
    toClean.push(rawSeg, tmpSeg);
    execFileSync('ffmpeg', [
      '-y', '-v', 'error', '-ss', cuts[i].toFixed(3), '-t', dur.toFixed(3), '-i', fullWav,
      '-af', TRIM_EDGE_SILENCE,
      rawSeg,
    ]);
    normalizeWav(rawSeg, tmpSeg);
    const d = Number(probeDur(tmpSeg).toFixed(3));
    if (d < 2.5) {
      cleanupFiles(toClean);
      return null;
    }
    tmpSegs.push({ tmpFile: tmpSeg, duration: d });
    cleanupFiles([rawSeg]);
  }
  const finalSegs = [];
  for (let i = 0; i < tmpSegs.length; i++) {
    const dst = join(outDir, `${BEAT_IDS[i]}.wav`);
    renameSync(tmpSegs[i].tmpFile, dst);
    finalSegs.push({ id: BEAT_IDS[i], text: texts[i], file: dst, duration: tmpSegs[i].duration });
  }
  return finalSegs;
}

function alignWordsToCuts(words, texts, total) {
  const n = texts.length;
  if (words.length < n * 5) return null;
  const beatWords = texts.map((t) => t.split(/\s+/).map(normWord).filter(Boolean));
  const totalRef = beatWords.reduce((a, b) => a + b.length, 0);
  const cuts = [0];
  let minIdx = 2;
  let cumRef = 0;
  for (let k = 1; k < n; k++) {
    cumRef += beatWords[k - 1].length;
    const expTime = total * (cumRef / totalRef);
    const prevTail = beatWords[k - 1].slice(-3);
    const nextHead = beatWords[k].slice(0, 4);
    let bestIdx = -1;
    let bestScore = -1e9;
    for (let j = minIdx; j <= words.length - 3; j++) {
      const t = (words[j - 1].end + words[j].start) / 2;
      if (t < cuts[cuts.length - 1] + 2.8) continue;
      if (t > total - (n - k) * 2.6) break;
      let score = -Math.abs(t - expTime) * 0.35;
      for (let a = 1; a <= prevTail.length; a++) {
        const w = words[j - a]?.norm;
        if (w && w === prevTail[prevTail.length - a]) score += 4.0;
        else if (w && prevTail.includes(w)) score += 1.5;
      }
      for (let b = 0; b < nextHead.length; b++) {
        const w = words[j + b]?.norm;
        if (w && w === nextHead[b]) score += 5.0;
        else if (w && nextHead.includes(w)) score += 1.5;
      }
      const gap = words[j].start - words[j - 1].end;
      if (gap >= 0.15) score += Math.min(3.5, gap * 4.0);
      if (/[.!?]$/.test(words[j - 1].text || '')) score += 2.5;
      if (score > bestScore) {
        bestScore = score;
        bestIdx = j;
      }
    }
    if (bestIdx < 0 || bestScore < 1.8) return null;
    cuts.push(Number(((words[bestIdx - 1].end + words[bestIdx].start) / 2).toFixed(3)));
    minIdx = bestIdx + 2;
  }
  cuts.push(total);
  return cuts;
}

function transcribeWords(fullWav, outDir, lang) {
  const tmpDir = join(outDir, '.whisper-tmp');
  mkdirSync(tmpDir, { recursive: true });
  try {
    if (cmdExists('faster-whisper') || cmdExists('python3')) {
      const pyCode = [
        'import json, sys',
        'from faster_whisper import WhisperModel',
        'm = WhisperModel("small", compute_type="int8")',
        'segs, _ = m.transcribe(sys.argv[1], language=sys.argv[2], word_timestamps=True)',
        'words = [{"text": w.word.strip(), "start": float(w.start), "end": float(w.end)} for s in segs for w in (s.words or [])]',
        'print(json.dumps(words))',
      ].join('; ');
      const r = spawnSync('python3', ['-c', pyCode, fullWav, lang], { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 });
      if (r.status === 0 && r.stdout.trim().startsWith('[')) {
        return JSON.parse(r.stdout.trim()).map((w) => ({
          text: w.text,
          norm: normWord(w.text),
          start: Number(w.start),
          end: Number(w.end),
        }));
      }
    }
    if (cmdExists('whisper-cli')) {
      const modelPath = process.env.WHISPER_MODEL || '';
      if (modelPath && existsSync(modelPath)) {
        const outBase = join(tmpDir, 'out');
        const r = spawnSync('whisper-cli', ['-m', modelPath, '-l', lang, '-oj', '-of', outBase, '-f', fullWav], {
          encoding: 'utf8',
          maxBuffer: 20 * 1024 * 1024,
        });
        const jPath = `${outBase}.json`;
        if (r.status === 0 && existsSync(jPath)) {
          const data = JSON.parse(readFileSync(jPath, 'utf8'));
          const words = [];
          for (const seg of data.transcription || []) {
            for (const tok of seg.tokens || []) {
              const t = String(tok.text || '').trim();
              if (!t || t.startsWith('[')) continue;
              words.push({
                text: t,
                norm: normWord(t),
                start: (tok.offsets?.from ?? 0) / 1000,
                end: (tok.offsets?.to ?? 0) / 1000,
              });
            }
          }
          if (words.length > 20) return words.filter((w) => w.norm);
        }
      }
    }
    if (cmdExists('hyperframes')) {
      const r = spawnSync('hyperframes', ['transcribe', fullWav, '--dir', tmpDir, '--engine', 'whisper', '--model', 'small', '--language', lang, '--json'], {
        encoding: 'utf8',
        maxBuffer: 20 * 1024 * 1024,
      });
      const trPath = join(tmpDir, 'transcript.json');
      if (r.status === 0 && existsSync(trPath)) {
        const raw = JSON.parse(readFileSync(trPath, 'utf8'));
        return (Array.isArray(raw) ? raw : raw.words || [])
          .map((w) => ({ text: w.text, norm: normWord(w.text), start: Number(w.start), end: Number(w.end) }))
          .filter((w) => w.norm && Number.isFinite(w.start));
      }
    }
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
  return null;
}

function trySplitBySilence(fullWav, outDir, texts) {
  const total = probeDur(fullWav);
  for (const [noise, minDur] of [['-36dB', 0.40], ['-32dB', 0.30], ['-28dB', 0.22]]) {
    const pauses = detectPauses(fullWav, noise, minDur).filter((p) => p.mid > 2.8 && p.mid < total - 2.4);
    if (pauses.length < 5) continue;
    const top5 = [...pauses].sort((a, b) => b.dur - a.dur).slice(0, 5).sort((a, b) => a.mid - b.mid);
    const cuts = [0, ...top5.map((p) => p.mid), total];
    const wordCounts = texts.map((t) => countWords(t));
    const totalWords = wordCounts.reduce((a, b) => a + b, 0);
    const ok = wordCounts.every((wc, i) => {
      const d = cuts[i + 1] - cuts[i];
      const exp = total * (wc / totalWords);
      return d >= 2.8 && d <= 26.0 && Math.abs(d - exp) <= Math.max(4.5, exp * 0.65);
    });
    if (!ok) continue;
    const segs = sliceSegments(fullWav, cuts, outDir, texts);
    if (segs) return segs;
  }
  return null;
}

function writeVtt(segments, outPath) {
  const fmt = (s) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = (s % 60).toFixed(3).padStart(6, '0');
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${sec}`;
  };
  const lines = ['WEBVTT', ''];
  for (const seg of segments) {
    lines.push(`${fmt(seg.start)} --> ${fmt(seg.start + seg.vo_dur)}`);
    lines.push(seg.text);
    lines.push('');
  }
  writeFileSync(outPath, lines.join('\n'));
}

function runSplit(fields) {
  const queue = buildQueue(fields);
  let done = 0;
  let failed = 0;
  for (const { field, lang } of queue) {
    const id = `${field.id}-${lang}`;
    const flacPath = join(OUT_AUDIO_ROOT, `${id}.flac`);
    const metaPath = join(OUT_AUDIO_ROOT, `${id}.meta.json`);
    if (!existsSync(flacPath) || !existsSync(metaPath)) continue;

    const outDir = join(DESKTOP_AUDIO_ROOT, id);
    const timingsFile = join(outDir, 'timings.json');
    if (!FORCE && existsSync(timingsFile)) {
      const prev = JSON.parse(readFileSync(timingsFile, 'utf8'));
      if (prev.segments?.length === 6 && prev.segments.every((s) => existsSync(s.file))) continue;
    }

    mkdirSync(outDir, { recursive: true });
    const meta = JSON.parse(readFileSync(metaPath, 'utf8'));
    const texts = field[lang].scenes.map((s) => s.narration.trim());
    const fullWav = join(outDir, '.decoded.full.wav');
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', flacPath, '-ar', '44100', '-ac', '1', fullWav]);

    const totalRaw = probeDur(fullWav);
    const words = transcribeWords(fullWav, outDir, lang);
    let segs = null;
    let method = 'silence';
    if (words) {
      const cuts = alignWordsToCuts(words, texts, totalRaw);
      if (cuts) {
        segs = sliceSegments(fullWav, cuts, outDir, texts);
        if (segs) method = 'whisper';
      }
    }
    if (!segs) segs = trySplitBySilence(fullWav, outDir, texts);
    cleanupFiles([fullWav]);

    if (!segs) {
      console.log(`  [SPLIT-FAIL] ${id}: nem Whisper nem silencedetect acharam 6 segmentos limpos.`);
      failed += 1;
      continue;
    }

    let t = 0;
    const timed = segs.map((s, idx) => {
      const pad = idx === 5 ? 0.85 : 0.45;
      const dur = Number((s.duration + pad).toFixed(2));
      const item = { id: s.id, text: s.text, file: s.file, vo_dur: s.duration, start: Number(t.toFixed(2)), dur };
      t = Number((t + dur).toFixed(2));
      return item;
    });
    writeFileSync(
      timingsFile,
      JSON.stringify(
        { fieldId: field.id, num: field.num, lang, voice: meta.voice, model: meta.model, splitMethod: method, total: t, segments: timed },
        null,
        2,
      ) + '\n',
    );
    writeVtt(timed, join(outDir, 'captions.vtt'));
    done += 1;
    console.log(`  SPLIT OK ${id} (${method}): ${t}s | ${segs.map((s) => s.duration.toFixed(1) + 's').join(' | ')}`);
  }
  console.log(`SPLIT SUMMARY: ${done} fatiado(s), ${failed} falha(s) -> ${DESKTOP_AUDIO_ROOT}`);
  if (failed > 0) process.exit(1);
}

async function main() {
  if (!existsSync(SCRIPTS_V4)) {
    console.error(`ERRO: ${SCRIPTS_V4} não encontrado.`);
    process.exit(1);
  }
  const data = JSON.parse(readFileSync(SCRIPTS_V4, 'utf8'));
  const fields = data.fields || [];
  if (SPLIT_MODE) {
    runSplit(fields);
  } else {
    await runExtract(fields);
  }
}

main().catch((err) => {
  console.error(redact(err?.stack || err));
  process.exit(1);
});
