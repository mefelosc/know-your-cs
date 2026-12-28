import { writable } from 'svelte/store';
import { browser } from '$app/environment';
import type { LevelId } from './curriculum';
import { migrateBlockKeys, migrateBlockList, migrateResourceKeys } from './aliases';

/**
 * Gamificação (spec §1): XP + níveis + badges + streak. Sem moedas, loja,
 * ranking social, loot box, vidas ou timer (YAGNI). Progresso % continua
 * existindo lado a lado — XP complementa, não substitui.
 *
 * Campos antifraude (além do spec, para XP não ser farmável no clique):
 * - viewsAwarded: +5 de visto só na 1ª vez por recurso (desmarcar/remarcar não conta)
 * - selfcheckAwarded: +5 de self-check só 1 vez por bloco
 * - localesDone: bloco -> ['pt','en'] (poliglota; progress é cego a idioma)
 * - cleanFirstTry: blocos com 100% de 1ª sem nenhum erro (century/perfect-run)
 * Migração tolerante: campos ausentes = default.
 */

export interface GamificationState {
  xp: number;
  streak: number;
  lastActiveDay: string; // 'YYYY-MM-DD' (local), '' = nunca
  badges: string[];
  blocksCompletedAt: Record<string, string>;
  quizAttempts: Record<string, number>;
  localesDone: Record<string, string[]>;
  cleanFirstTry: string[];
  viewsAwarded: Record<string, true>;
  selfcheckAwarded: Record<string, true>;
}

export function emptyGamification(): GamificationState {
  return {
    xp: 0,
    streak: 0,
    lastActiveDay: '',
    badges: [],
    blocksCompletedAt: {},
    quizAttempts: {},
    localesDone: {},
    cleanFirstTry: [],
    viewsAwarded: {},
    selfcheckAwarded: {}
  };
}

export function migrateGamification(raw: unknown): GamificationState {
  const p = (raw ?? {}) as Partial<GamificationState>;
  return {
    xp: typeof p.xp === 'number' && p.xp > 0 ? Math.floor(p.xp) : 0,
    streak: typeof p.streak === 'number' && p.streak > 0 ? Math.floor(p.streak) : 0,
    lastActiveDay: typeof p.lastActiveDay === 'string' ? p.lastActiveDay : '',
    badges: Array.isArray(p.badges) ? p.badges.filter((b) => typeof b === 'string') : [],
    blocksCompletedAt:
      migrateBlockKeys(
        p.blocksCompletedAt ??
          (p as unknown as { topicsCompletedAt?: Record<string, string> }).topicsCompletedAt ??
          {}
      ),
    quizAttempts: migrateBlockKeys(p.quizAttempts ?? {}),
    localesDone: migrateBlockKeys(p.localesDone ?? {}),
    cleanFirstTry: Array.isArray(p.cleanFirstTry) ? migrateBlockList(p.cleanFirstTry) : [],
    viewsAwarded: migrateResourceKeys(p.viewsAwarded ?? {}),
    selfcheckAwarded: migrateBlockKeys(p.selfcheckAwarded ?? {})
  };
}

const KEY = 'kyc-gamification-v1';

function load(): GamificationState {
  if (!browser) return emptyGamification();
  try {
    return migrateGamification(JSON.parse(localStorage.getItem(KEY) ?? 'null'));
  } catch {
    return emptyGamification();
  }
}

export const gamification = writable<GamificationState>(load());
if (browser) {
  gamification.subscribe((g) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(g));
    } catch {
      // storage cheio/bloqueado: ignora
    }
  });
}

export function resetGamification() {
  gamification.set(emptyGamification());
  if (browser) {
    try {
      localStorage.removeItem(KEY);
    } catch {
      // ignora
    }
  }
}

// ---- datas locais ----

export function todayLocal(d = new Date()): string {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

function yesterdayLocal(today: string): string {
  const d = new Date(`${today}T12:00:00`);
  d.setDate(d.getDate() - 1);
  return todayLocal(d);
}

// ---- streak (puro) ----

/** Avança o dia: retorna {streak, isNewDay, hit7}. */
export function touchDay(
  s: Pick<GamificationState, 'streak' | 'lastActiveDay'>,
  today: string
): { streak: number; lastActiveDay: string; isNewDay: boolean; hit7: boolean } {
  if (s.lastActiveDay === today) {
    return { streak: s.streak, lastActiveDay: s.lastActiveDay, isNewDay: false, hit7: false };
  }
  const streak = s.lastActiveDay === yesterdayLocal(today) && s.streak > 0 ? s.streak + 1 : 1;
  return { streak, lastActiveDay: today, isNewDay: true, hit7: streak === 7 };
}

/** Últimos 7 dias (hoje por último): true = com atividade. Streak é consecutivo por definição. */
export function last7Dots(streak: number, lastActiveDay: string, today: string): boolean[] {
  const out: boolean[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(`${today}T12:00:00`);
    d.setDate(d.getDate() - i);
    const key = todayLocal(d);
    const first = new Date(`${lastActiveDay}T12:00:00`);
    first.setDate(first.getDate() - (streak - 1));
    out.push(streak > 0 && lastActiveDay !== '' && key >= todayLocal(first) && key <= lastActiveDay);
  }
  return out;
}

// ---- XP (puro) ----

export type Activity =
  | { type: 'view'; rid: string }
  | { type: 'quiz-attempt'; blockId: string }
  | { type: 'quiz-pass'; blockId: string; attempts: number; clean: boolean; firstTime: boolean }
  | { type: 'selfcheck'; blockId: string }
  | { type: 'review-ok' };

/** Aplica 1 atividade: XP + streak + bônus diário (+10) + bônus streak-7 (+25 ao atingir). XP nunca diminui. */
export function applyActivity(s: GamificationState, a: Activity, today: string): GamificationState {
  if (a.type === 'quiz-attempt') {
    return {
      ...s,
      quizAttempts: {
        ...s.quizAttempts,
        [a.blockId]: (s.quizAttempts[a.blockId] ?? 0) + 1
      }
    };
  }
  const t = touchDay(s, today);
  let { xp, streak } = { xp: s.xp, streak: t.streak };
  if (t.isNewDay) xp += 10; // bônus diário
  if (t.hit7) xp += 25; // streak 7, uma vez (transição 6→7)
  const next: GamificationState = {
    ...s,
    xp,
    streak,
    lastActiveDay: t.lastActiveDay,
    viewsAwarded: { ...s.viewsAwarded },
    selfcheckAwarded: { ...s.selfcheckAwarded },
    quizAttempts: { ...s.quizAttempts },
    cleanFirstTry: [...s.cleanFirstTry]
  };
  if (a.type === 'view') {
    if (!next.viewsAwarded[a.rid]) {
      next.viewsAwarded[a.rid] = true;
      next.xp += 5;
    }
  } else if (a.type === 'quiz-pass') {
    next.quizAttempts[a.blockId] = a.attempts;
    if (a.clean && a.attempts === 1 && !next.cleanFirstTry.includes(a.blockId)) {
      next.cleanFirstTry.push(a.blockId);
    }
    next.xp += a.firstTime ? 50 : 10;
  } else if (a.type === 'selfcheck') {
    if (!next.selfcheckAwarded[a.blockId]) {
      next.selfcheckAwarded[a.blockId] = true;
      next.xp += 5;
    }
  } else if (a.type === 'review-ok') {
    next.xp += 2;
  }
  return next;
}

/** Marca bloco concluído (data) e idioma estudado. Chamar quando isBlockDone virar true. */
export function markBlockDone(
  s: GamificationState,
  blockId: string,
  locale: 'pt' | 'en',
  today: string
): GamificationState {
  const locales = s.localesDone[blockId] ?? [];
  return {
    ...s,
    blocksCompletedAt: { ...s.blocksCompletedAt, [blockId]: s.blocksCompletedAt[blockId] ?? today },
    localesDone: {
      ...s.localesDone,
      [blockId]: locales.includes(locale) ? locales : [...locales, locale]
    }
  };
}

// ---- níveis ----

export interface LevelDef {
  level: number;
  xp: number;
  pt: string;
  en: string;
}

export const LEVELS_XP: LevelDef[] = [
  { level: 1, xp: 0, pt: 'Calouro', en: 'Freshman' },
  { level: 2, xp: 150, pt: 'Aprendiz', en: 'Apprentice' },
  { level: 3, xp: 350, pt: 'Codificador', en: 'Coder' },
  { level: 4, xp: 650, pt: 'Graduando', en: 'Undergraduate' },
  { level: 5, xp: 1000, pt: 'Bacharel', en: 'Bachelor' },
  { level: 6, xp: 1500, pt: 'Especialista', en: 'Specialist' },
  { level: 7, xp: 2200, pt: 'Arquiteto', en: 'Architect' },
  { level: 8, xp: 3200, pt: 'Mestre', en: 'Master' },
  { level: 9, xp: 4500, pt: 'Doutor', en: 'Doctor' },
  { level: 10, xp: 6500, pt: 'Turing 🏆', en: 'Turing 🏆' }
];

/** Nível atual + próximo marco (null no topo). */
export function levelForXp(xp: number): { level: number; pt: string; en: string; nextAt: number | null } {
  let cur = LEVELS_XP[0];
  for (const l of LEVELS_XP) {
    if (xp >= l.xp) cur = l;
    else break;
  }
  const idx = LEVELS_XP.indexOf(cur);
  return { level: cur.level, pt: cur.pt, en: cur.en, nextAt: idx + 1 < LEVELS_XP.length ? LEVELS_XP[idx + 1].xp : null };
}

// ---- badges ----

export interface BadgeDef {
  id: string;
  emoji: string;
  pt: string;
  en: string;
}

export const BADGES: BadgeDef[] = [
  { id: 'first-byte', emoji: '🖥️', pt: 'Primeiro byte', en: 'First byte' },
  { id: 'century', emoji: '💯', pt: 'Centena limpa', en: 'Clean century' },
  { id: 'perfect-run', emoji: '🎯', pt: 'Mira certa', en: 'Dead aim' },
  { id: 'streak-3', emoji: '🔥', pt: 'Em chamas (3 dias)', en: 'On fire (3 days)' },
  { id: 'streak-7', emoji: '🔥🔥', pt: 'Fornalha (7 dias)', en: 'Furnace (7 days)' },
  { id: 'explorer', emoji: '🧭', pt: 'Explorador', en: 'Explorer' },
  { id: 'poliglota', emoji: '🌎', pt: 'Poliglota', en: 'Polyglot' },
  { id: 'maratonista', emoji: '🏃', pt: 'Maratonista', en: 'Marathoner' },
  { id: 'completista', emoji: '👑', pt: 'Completista', en: 'Completionist' },
  { id: 'debugger', emoji: '🐛', pt: 'Debugger', en: 'Debugger' },
  { id: 'hacker', emoji: '🕶️', pt: 'Hacker', en: 'Hacker' },
  { id: 'intro-done', emoji: '🌱', pt: 'Intro dominada', en: 'Intro mastered' },
  { id: 'core-done', emoji: '🧱', pt: 'Core dominado', en: 'Core mastered' },
  { id: 'avancado-done', emoji: '🚀', pt: 'Avançado dominado', en: 'Advanced mastered' },
  { id: 'selo-iniciante', emoji: '🌿', pt: 'Iniciante', en: 'Beginner' },
  { id: 'selo-obrigatorio', emoji: '🏅', pt: 'Fluência Real', en: 'Real Fluency' },
  { id: 'selo-dificil', emoji: '🧗', pt: 'Avançado', en: 'Advanced' },
  { id: 'selo-hardcore', emoji: '👹', pt: 'Elite', en: 'Elite' }
];

export interface BadgeContext {
  completed: string[];
  totalBlocks: number;
  levelBlocks: Record<LevelId, string[]>;
  /** blockId -> depth (§6). Ausente = sem selos de nível (compat). */
  depths?: Record<string, number>;
}

/** Ids conquistados a partir do estado + conclusões (pura; blocos futuros inertes até existirem). */
export function earnedBadges(g: GamificationState, ctx: BadgeContext): string[] {
  const out = new Set<string>();
  const has = (arr: string[], id: string) => arr.includes(id);
  if (ctx.completed.length >= 1) out.add('first-byte');
  if (g.cleanFirstTry.length >= 1) out.add('century');
  if (g.cleanFirstTry.length >= 5) out.add('perfect-run');
  if (g.streak >= 3) out.add('streak-3');
  if (g.streak >= 7) out.add('streak-7');
  const perLevel = (l: LevelId) => ctx.levelBlocks[l].filter((id) => has(ctx.completed, id)).length;
  if (perLevel('intro') >= 1 && perLevel('core') >= 1 && perLevel('avancado') >= 1) out.add('explorer');
  if (Object.values(g.localesDone).some((ls) => ls.includes('pt') && ls.includes('en'))) out.add('poliglota');
  if (ctx.completed.length >= 25) out.add('maratonista');
  if (ctx.totalBlocks > 0 && ctx.completed.length >= ctx.totalBlocks) out.add('completista');
  if (has(ctx.completed, 'debug-erros')) out.add('debugger');
  if (has(ctx.completed, 'pentest-red-team')) out.add('hacker');
  if (ctx.levelBlocks.intro.length > 0 && perLevel('intro') >= ctx.levelBlocks.intro.length) out.add('intro-done');
  if (ctx.levelBlocks.core.length > 0 && perLevel('core') >= ctx.levelBlocks.core.length) out.add('core-done');
  if (ctx.levelBlocks.avancado.length > 0 && perLevel('avancado') >= ctx.levelBlocks.avancado.length) out.add('avancado-done');
  // selos de profundidade (§6): todos do nível concluídos
  const depths = ctx.depths ?? {};
  const atDepth = (d: number) => Object.keys(depths).filter((id) => depths[id] === d);
  const seal = (d: number, id: string) => {
    const list = atDepth(d);
    if (list.length > 0 && list.every((bid) => has(ctx.completed, bid))) out.add(id);
  };
  seal(1, 'selo-iniciante');
  seal(2, 'selo-obrigatorio');
  seal(3, 'selo-dificil');
  seal(4, 'selo-hardcore');
  return [...out];
}

// ---- toast de conquista (slide-in discreto; UI limpa ao clicar) ----

export const badgeToast = writable<string[]>([]);

export function pushToast(ids: string[]) {
  if (!ids.length) return;
  badgeToast.update((t) => [...t, ...ids.filter((id) => !t.includes(id))].slice(-3));
}

export function dismissToast() {
  badgeToast.set([]);
}

/** Concede badge idempotente. */
export function grantBadge(g: GamificationState, id: string): GamificationState {
  if (g.badges.includes(id)) return g;
  return { ...g, badges: [...g.badges, id] };
}

/** Mescla badges derivados; retorna os frescos (p/ toast). */
export function syncBadges(
  g: GamificationState,
  ctx: BadgeContext
): { state: GamificationState; fresh: string[] } {
  const earned = earnedBadges(g, ctx);
  const fresh = earned.filter((id) => !g.badges.includes(id));
  if (!fresh.length) return { state: g, fresh };
  return { state: { ...g, badges: [...g.badges, ...fresh] }, fresh };
}
