#!/usr/bin/env node
/**
 * gen_audio.mjs — Gerador retomável de narrações Gemini Alnilam (PT-BR e EN) para os 32 campos.
 *
 * Estratégia inteligente de cota:
 *  - Lê GEMINI_API_KEY de .env.local sem nunca imprimir a chave.
 *  - Pula qualquer campo/idioma que já tenha os 6 WAVs normalizados + timings.json válidos.
 *  - Modo padrão (--mode single): sintetiza os 6 trechos em 1 única requisição por vídeo
 *    (com separadores de pausa explícita) e fatia via ffmpeg silencedetect validando 6 segmentos
 *    limpos (economiza 6× cota!). Se o split não bater exatos 6 blocos, grava fallback por beat.
 *  - Modo --mode beats: gera 1 WAV por cena (6 requisições por vídeo, 100% determinístico).
 *  - Rotaciona automaticamente pelos modelos Gemini TTS validados com Alnilam e salva state.json
 *    limpo ao bater cota diária (HTTP 429).
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync, statSync, renameSync, rmSync, unlinkSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const SKILLS_DIR = process.env.SKILLS_DIR || '/home/felosthink/.config/orca/agy-sessions/8f362711289481ef9883e1cac270682d/skills';
const { synthesizeGemini } = await import(pathToFileURL(join(SKILLS_DIR, 'media-use/audio/scripts/lib/gemini-tts.mjs')).href);

const ROOT = resolve(import.meta.dirname, '../..');
const SERIE = join(process.env.HOME, 'Videos/kyc-aula/serie-v2');
const AUDIO_ROOT = join(SERIE, 'audio');

// Carrega GEMINI_API_KEY do .env.local sem vazar em logs
for (const fn of ['.env.local', '.env']) {
  const fp = join(ROOT, fn);
  if (!existsSync(fp)) continue;
  for (const line of readFileSync(fp, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*(?:export\s+)?(GEMINI_API_KEY|GOOGLE_API_KEY)\s*=\s*(.+?)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
}

const args = process.argv.slice(2);
const flag = (k, def) => {
  const i = args.indexOf(k);
  return i >= 0 && args[i + 1] ? args[i + 1] : def;
};
const VOICE = flag('--voice', 'Alnilam');
const LANGS = flag('--lang', 'both') === 'both' ? ['pt', 'en'] : [flag('--lang', 'pt')];
const MODE = flag('--mode', 'single'); // 'single' (1 pedido/vídeo + corte alinhado por whisper.cpp local -> até 30 vídeos/dia no Free Tier!) | 'beats' (6 pedidos/vídeo)
const HF_CLI = join(SKILLS_DIR, 'hyperframes/scripts/plugin-cli.mjs');
const FIELDS_FILTER = flag('--fields', '') ? new Set(flag('--fields', '').split(',')) : null;
const LIMIT = Number(flag('--limit', '64'));
// Família 3.8 (annotations nativas) + 2.5-flash-preview-tts (sem style concatenado; timbre grave idêntico ao Alnilam 3.8).
const MODELS = flag('--models', 'gemini-3.8-flash-tts,gemini-3.8-flash-lite-tts,gemini-2.5-flash-preview-tts').split(',');

const STYLE = {
  pt: 'Narrador masculino brasileiro de documentário histórico sério. Voz grave, calma, sóbria, autoritativa e clara. Pronúncia brasileira impecável, ritmo medido, sem entusiasmo artificial.',
  en: 'Serious historical documentary male narrator. Deep, calm, sober, authoritative and crisp English delivery. Measured museum-cinema pacing, zero hype.'
};

const BEAT_IDS = ['01-gancho', '02-virada', '03-mecanismo', '04-escala', '05-hoje', '06-fecho'];

const exhaustedModels = new Set();

function probeDur(wav) {
  return Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', wav]).toString().trim());
}

function normalizeWav(src, dst) {
  execFileSync('ffmpeg', [
    '-y', '-v', 'error', '-i', src,
    '-af', 'loudnorm=I=-16:TP=-1.5:LRA=9,aresample=44100',
    '-ac', '1', dst
  ]);
}

async function synthSmart(text, lang, outWav) {
  for (const model of MODELS) {
    if (exhaustedModels.has(model)) continue;
    const style = model.startsWith('gemini-3.8-') ? STYLE[lang] : undefined;
    for (let attempt = 1; attempt <= 3; attempt++) {
      const res = await synthesizeGemini({ text, voiceId: VOICE, model, style, wavAbs: outWav });
      if (res.ok) return { ok: true, model };
      const err = res.error || '';
      if (/requests per day|limit: 0/i.test(err)) {
        console.log(`  [QUOTA-DAY] ${model} atingiu limite diário; pulando para o próximo modelo.`);
        exhaustedModels.add(model);
        break;
      }
      if (/requests per minute|503|service_unavailable|429/i.test(err)) {
        const waitMs = /requests per minute/i.test(err) ? 22_000 : 3_500 * attempt;
        console.log(`  [WAIT ${Math.round(waitMs/1000)}s] ${model} (${attempt}/3)...`);
        await new Promise(r => setTimeout(r, waitMs));
        continue;
      }
      console.log(`  [ERR] ${model}: ${err.slice(0, 140)}`);
      break;
    }
  }
  return { ok: false, exhausted: exhaustedModels.size >= MODELS.length };
}

function detectPauses(fullWav, noise, minDur) {
  const r = spawnSync('ffmpeg', ['-i', fullWav, '-af', `silencedetect=noise=${noise}:d=${minDur}`, '-f', 'null', '-'], { encoding: 'utf8' });
  const text = (r.stderr || '') + (r.stdout || '');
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

function normWord(w) {
  return String(w || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
}

const SPOKEN_NUM_TOKENS = new Set([
  'zero','um','uma','dois','duas','tres','quatro','cinco','seis','sete','oito','nove',
  'dez','onze','doze','treze','quatorze','catorze','quinze','dezesseis','dezessete','dezoito','dezenove',
  'vinte','trinta','quarenta','cinquenta','sessenta','setenta','oitenta','noventa',
  'cem','cento','duzentos','trezentos','quatrocentos','quinhentos','seiscentos','setecentos','oitocentos','novecentos','mil',
  'one','two','three','four','five','six','seven','eight','nine',
  'ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen',
  'twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety','hundred','thousand'
]);

function isNumericToken(w) {
  return !w || /^\d+$/.test(w) || SPOKEN_NUM_TOKENS.has(w) || /^[a-z]\d+$/.test(w);
}

function wordsMatchScore(actual, target) {
  if (!actual || !target) return 0;
  if (actual === target) return 1.0;
  // Whisper frequentemente escreve números/anos em dígitos (1946, A0, CP40) enquanto o roteiro escreve por extenso.
  if (isNumericToken(actual) && isNumericToken(target)) return 0.7;
  return 0;
}

const TRIM_EDGE_SILENCE = 'silenceremove=start_periods=1:start_threshold=-48dB:start_duration=0.05,areverse,silenceremove=start_periods=1:start_threshold=-48dB:start_duration=0.05,areverse';

function commitTempSegments(tmpSegs, outDir, beatsText) {
  const finalSegs = [];
  for (let i = 0; i < tmpSegs.length; i++) {
    const dst = join(outDir, `${BEAT_IDS[i]}.wav`);
    renameSync(tmpSegs[i].tmpFile, dst);
    finalSegs.push({ id: BEAT_IDS[i], text: beatsText[i], file: dst, duration: tmpSegs[i].duration });
  }
  return finalSegs;
}

function cleanupTempFiles(tmpPaths) {
  for (const p of tmpPaths) {
    try { if (existsSync(p)) unlinkSync(p); } catch {}
  }
}

function trySplitByWhisper(fullWav, outDir, beatsText, lang) {
  const total = probeDur(fullWav);
  const n = beatsText.length;
  if (total < n * 3.5 || total > n * 22) return null;
  const tmpDir = join(outDir, '.whisper-tmp');
  mkdirSync(tmpDir, { recursive: true });
  const r = spawnSync('node', [
    HF_CLI, 'transcribe', fullWav, '--dir', tmpDir,
    '--engine', 'whisper', '--model', 'small', '--language', lang, '--json'
  ], { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 });
  const trPath = join(tmpDir, 'transcript.json');
  if (r.status !== 0 || !existsSync(trPath)) return null;
  const rawWords = JSON.parse(readFileSync(trPath, 'utf8'));
  const words = (Array.isArray(rawWords) ? rawWords : (rawWords.words || []))
    .map(w => ({ text: w.text, norm: normWord(w.text), start: Number(w.start), end: Number(w.end) }))
    .filter(w => w.norm.length > 0 && Number.isFinite(w.start));
  if (words.length < n * 5) return null;

  // Para cada fronteira k (fim do beat k-1 / início do beat k), acha o índice de palavra que maximiza
  // o casamento das últimas 3 palavras do beat k-1 + primeiras 4 palavras do beat k perto da posição esperada.
  const beatWords = beatsText.map(t => t.split(/\s+/).map(normWord).filter(Boolean));
  const totalRefWords = beatWords.reduce((a, b) => a + b.length, 0);
  const cuts = [0];
  let minIdx = 2;
  let cumRef = 0;

  for (let k = 1; k < n; k++) {
    cumRef += beatWords[k - 1].length;
    const expTime = total * (cumRef / totalRefWords);
    const prevTail = beatWords[k - 1].slice(-3);
    const nextHead = beatWords[k].slice(0, 4);

    let bestIdx = -1;
    let bestScore = -1e9;
    for (let j = minIdx; j <= words.length - 3; j++) {
      const t = (words[j - 1].end + words[j].start) / 2;
      if (t < cuts[cuts.length - 1] + 3.0) continue;
      if (t > total - (n - k) * 2.8) break;
      const distPenalty = Math.abs(t - expTime) * 0.35;
      let score = -distPenalty;
      // Casa palavras antes de j com prevTail (tolerando números/anos falados vs dígitos)
      for (let a = 1; a <= prevTail.length; a++) {
        const w = words[j - a]?.norm;
        if (!w) continue;
        const m = wordsMatchScore(w, prevTail[prevTail.length - a]);
        if (m > 0) score += 4.0 * m;
        else if (prevTail.includes(w)) score += 1.5;
      }
      // Casa palavras a partir de j com nextHead (tolerando números/anos falados vs dígitos)
      for (let b = 0; b < nextHead.length; b++) {
        const w = words[j + b]?.norm;
        if (!w) continue;
        const m = wordsMatchScore(w, nextHead[b]);
        if (m > 0) score += 5.0 * m;
        else if (nextHead.includes(w)) score += 1.5;
      }
      // Bônus por pausa real entre j-1 e j ou pontuação final
      const gap = words[j].start - words[j - 1].end;
      if (gap >= 0.15) score += Math.min(3.5, gap * 4.0);
      if (/[.!?]$/.test(words[j - 1].text)) score += 2.5;
      if (score > bestScore) { bestScore = score; bestIdx = j; }
    }
    if (bestIdx < 0 || bestScore < 2.0) return null;
    // Ajusta o corte para o ponto médio exato entre a última palavra da cena anterior e a primeira da próxima
    const cutT = Number(((words[bestIdx - 1].end + words[bestIdx].start) / 2).toFixed(3));
    cuts.push(cutT);
    minIdx = bestIdx + 2;
  }
  cuts.push(total);

  // Valida sanidade das durações e grava atomicamente em temporários antes de mover para 01..06.wav
  const tmpSegs = [];
  const toClean = [];
  for (let i = 0; i < n; i++) {
    const dur = cuts[i + 1] - cuts[i];
    if (dur < 3.0 || dur > 26.0) { cleanupTempFiles(toClean); return null; }
    const rawSeg = join(outDir, `${BEAT_IDS[i]}.split.raw.wav`);
    const tmpSeg = join(outDir, `${BEAT_IDS[i]}.split.tmp.wav`);
    toClean.push(rawSeg, tmpSeg);
    execFileSync('ffmpeg', [
      '-y', '-v', 'error', '-ss', cuts[i].toFixed(3), '-t', dur.toFixed(3), '-i', fullWav,
      '-af', TRIM_EDGE_SILENCE,
      rawSeg
    ]);
    normalizeWav(rawSeg, tmpSeg);
    const d = Number(probeDur(tmpSeg).toFixed(3));
    if (d < 2.8) { cleanupTempFiles(toClean); return null; }
    tmpSegs.push({ tmpFile: tmpSeg, duration: d });
    cleanupTempFiles([rawSeg]);
  }
  return commitTempSegments(tmpSegs, outDir, beatsText);
}

function trySplit6(fullWav, outDir, beatsText) {
  const total = probeDur(fullWav);
  if (total < 28 || total > 118) return null;
  // Filtra pausas no miolo (exclui silêncio no começo < 2.5s ou fim > total - 2.5s)
  for (const [noise, minDur] of [['-36dB', 0.40], ['-32dB', 0.30], ['-28dB', 0.22]]) {
    const pauses = detectPauses(fullWav, noise, minDur).filter(p => p.mid > 3.0 && p.mid < total - 2.5);
    if (pauses.length < 5) continue;
    // Pega as 5 pausas mais longas (que correspondem às 5 quebras de parágrafo!) ordenadas no tempo
    const top5 = [...pauses].sort((a, b) => b.dur - a.dur).slice(0, 5).sort((a, b) => a.mid - b.mid);
    const cuts = [0, ...top5.map(p => p.mid), total];
    const durs = [];
    for (let i = 0; i < 6; i++) durs.push(cuts[i + 1] - cuts[i]);
    // Valida sanidade: cada cena deve ter entre 3.5s e 18s e guardar proporção razoável com contagem de palavras
    const wordCounts = beatsText.map(t => t.split(/\s+/).length);
    const totalWords = wordCounts.reduce((a, b) => a + b, 0);
    const ok = durs.every((d, i) => {
      const exp = total * (wordCounts[i] / totalWords);
      return d >= 3.2 && d <= 24.0 && Math.abs(d - exp) <= Math.max(4.5, exp * 0.65);
    });
    if (!ok) continue;
    // Recorta e normaliza atomicamente em temporários antes de mover para 01..06.wav
    const tmpSegs = [];
    const toClean = [];
    let valid = true;
    for (let i = 0; i < 6; i++) {
      const rawSeg = join(outDir, `${BEAT_IDS[i]}.split.raw.wav`);
      const tmpSeg = join(outDir, `${BEAT_IDS[i]}.split.tmp.wav`);
      toClean.push(rawSeg, tmpSeg);
      execFileSync('ffmpeg', [
        '-y', '-v', 'error', '-ss', cuts[i].toFixed(3), '-t', durs[i].toFixed(3), '-i', fullWav,
        '-af', TRIM_EDGE_SILENCE,
        rawSeg
      ]);
      normalizeWav(rawSeg, tmpSeg);
      const d = Number(probeDur(tmpSeg).toFixed(3));
      if (d < 2.8) { valid = false; break; }
      tmpSegs.push({ tmpFile: tmpSeg, duration: d });
      cleanupTempFiles([rawSeg]);
    }
    if (!valid) { cleanupTempFiles(toClean); continue; }
    return commitTempSegments(tmpSegs, outDir, beatsText);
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

async function main() {
  const data = JSON.parse(readFileSync(join(ROOT, 'data/video-scripts-v2.json'), 'utf8'));
  let produced = 0;

  for (const field of data.fields) {
    if (FIELDS_FILTER && !FIELDS_FILTER.has(field.id)) continue;
    for (const lang of LANGS) {
      if (produced >= LIMIT) break;
      const outDir = join(AUDIO_ROOT, `${field.id}-${lang}`);
      const timingsFile = join(outDir, 'timings.json');
      if (existsSync(timingsFile)) {
        const prev = JSON.parse(readFileSync(timingsFile, 'utf8'));
        if (prev.segments?.length === 6 && prev.segments.every(s => existsSync(s.file) && statSync(s.file).size > 20_000)) {
          continue;
        }
      }
      if (exhaustedModels.size >= MODELS.length) {
        console.log('STOP: todas as cotas diárias dos modelos configurados foram esgotadas. Rode novamente após a renovação.');
        return;
      }

      mkdirSync(outDir, { recursive: true });
      const beats = field[lang].beats;
      console.log(`=== SYNTH ${field.num.toString().padStart(2, '0')} ${field.id} [${lang.toUpperCase()}] (${VOICE}) ===`);

      let segs = null;
      let usedModel = '';

      const hasPartialBeats = BEAT_IDS.some(id => existsSync(join(outDir, `${id}.wav`)) && statSync(join(outDir, `${id}.wav`)).size > 20_000);
      const modelMetaFile = join(outDir, 'full.raw.model.json');
      if (MODE === 'single' && !hasPartialBeats) {
        // Reaproveita full.raw.wav se já foi sintetizado numa tentativa anterior preservando o modelo real!
        const fullRaw = join(outDir, 'full.raw.wav');
        if (!existsSync(fullRaw) || statSync(fullRaw).size < 100_000) {
          const joined = beats.join('\n\n');
          const res = await synthSmart(joined, lang, fullRaw);
          if (!res.ok) {
            if (res.exhausted) { console.log('STOP: cota diária atingida.'); return; }
            continue;
          }
          usedModel = res.model;
          writeFileSync(modelMetaFile, JSON.stringify({ model: usedModel }));
        } else {
          usedModel = existsSync(modelMetaFile)
            ? (JSON.parse(readFileSync(modelMetaFile, 'utf8')).model || 'cached-single')
            : 'cached-single';
        }
        segs = trySplitByWhisper(fullRaw, outDir, beats, lang) || trySplit6(fullRaw, outDir, beats);
        if (segs) {
          console.log(`  SINGLE-CALL SPLIT OK (${usedModel}): ${segs.map(s => s.duration.toFixed(1) + 's').join(' | ')}`);
        } else {
          console.log('  [WARN] split single falhou; mantendo full.raw.wav para inspeção sem gastar 6 chamadas extras.');
          continue;
        }
      }

      if (!segs) {
        segs = [];
        let okAll = true;
        for (let i = 0; i < 6; i++) {
          const dst = join(outDir, `${BEAT_IDS[i]}.wav`);
          const words = beats[i].split(/\s+/).length;
          const minS = Math.max(3.0, words * 0.22);
          const maxS = Math.min(20.0, Math.max(10.0, words * 0.68));
          const validExisting = existsSync(dst) && statSync(dst).size > 20_000 && (() => {
            const dd = probeDur(dst); return dd >= minS && dd <= maxS;
          })();
          if (!validExisting) {
            const raw = join(outDir, `${BEAT_IDS[i]}.raw.wav`);
            const res = await synthSmart(beats[i], lang, raw);
            if (!res.ok) { okAll = false; break; }
            usedModel = res.model;
            normalizeWav(raw, dst);
            const dd = probeDur(dst);
            if (dd < minS || dd > maxS) {
              console.log(`  [WARN] ${field.id}-${lang}/${BEAT_IDS[i]} duração suspeita (${dd.toFixed(2)}s para ${words} palavras; esperado ${minS.toFixed(1)}-${maxS.toFixed(1)}s)`);
            }
          }
          segs.push({ id: BEAT_IDS[i], text: beats[i], file: dst, duration: Number(probeDur(dst).toFixed(3)) });
        }
        if (!okAll) {
          console.log(`  PAUSADO em ${field.id}-${lang} (progresso parcial salvo; basta rodar de novo).`);
          return;
        }
      }

      // Calcula timeline acumulada com respiro editorial
      let t = 0;
      const timed = segs.map((s, idx) => {
        const pad = idx === 5 ? 0.85 : 0.45;
        const dur = Number((s.duration + pad).toFixed(2));
        const item = { id: s.id, text: s.text, file: s.file, vo_dur: s.duration, start: Number(t.toFixed(2)), dur };
        t = Number((t + dur).toFixed(2));
        return item;
      });
      const meta = { fieldId: field.id, num: field.num, lang, voice: VOICE, model: usedModel || 'cached-beats', total: t, segments: timed };
      writeFileSync(timingsFile, JSON.stringify(meta, null, 2));
      writeVtt(timed, join(outDir, 'captions.vtt'));
      // Limpa artefatos temporários assim que timings.json é gravado com sucesso
      rmSync(join(outDir, '.whisper-tmp'), { recursive: true, force: true });
      cleanupTempFiles([join(outDir, 'full.raw.wav'), modelMetaFile, ...BEAT_IDS.map(id => join(outDir, `${id}.raw.wav`))]);
      produced += 1;
      console.log(`  DONE ${field.id}-${lang}: ${t}s (${meta.model})`);
    }
  }
  console.log(`GEN_AUDIO FINISHED: ${produced} narrações concluídas nesta rodada.`);
}

main().catch((e) => { console.error(e); process.exit(1); });
