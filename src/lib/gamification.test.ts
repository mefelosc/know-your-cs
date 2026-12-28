import { describe, it, expect } from 'vitest';
import {
  emptyGamification,
  migrateGamification,
  todayLocal,
  touchDay,
  last7Dots,
  applyActivity,
  markBlockDone,
  levelForXp,
  earnedBadges,
  LEVELS_XP,
  type GamificationState
} from '$lib/gamification';

const D = '2026-09-05'; // sábado (fixo p/ testes determinísticos)

describe('gamification XP', () => {
  it('view premia 5 só na primeira vez por recurso', () => {
    let s = emptyGamification();
    s = applyActivity(s, { type: 'view', rid: 'a#0' }, D);
    expect(s.xp).toBe(15); // 5 visto + 10 bônus diário
    s = applyActivity(s, { type: 'view', rid: 'a#0' }, D);
    expect(s.xp).toBe(15); // remarcar não farma
    s = applyActivity(s, { type: 'view', rid: 'a#1' }, D);
    expect(s.xp).toBe(20);
  });

  it('quiz-attempt incrementa tentativas sem dar XP nem alterar streak/lastActiveDay', () => {
    let s = emptyGamification();
    s = applyActivity(s, { type: 'quiz-attempt', blockId: 'a' }, D);
    expect(s.quizAttempts.a).toBe(1);
    expect(s.xp).toBe(0);
    expect(s.streak).toBe(0);
    expect(s.lastActiveDay).toBe('');
    s = applyActivity(s, { type: 'quiz-attempt', blockId: 'a' }, D);
    expect(s.quizAttempts.a).toBe(2);
    expect(s.xp).toBe(0);
  });

  it('quiz: 50 primeira vez, 10 repetição; registra tentativas e clean', () => {
    let s = emptyGamification();
    s = applyActivity(s, { type: 'quiz-pass', blockId: 'a', attempts: 3, clean: false, firstTime: true }, D);
    expect(s.xp).toBe(60); // 50 + 10 diário
    expect(s.quizAttempts.a).toBe(3);
    expect(s.cleanFirstTry).toEqual([]);
    s = applyActivity(s, { type: 'quiz-pass', blockId: 'a', attempts: 1, clean: true, firstTime: false }, D);
    expect(s.xp).toBe(70); // +10 repetição
    expect(s.cleanFirstTry).toEqual(['a']);
  });

  it('selfcheck premia 5 uma vez por bloco; review-ok dá 2 sempre', () => {
    let s = emptyGamification();
    s = applyActivity(s, { type: 'selfcheck', blockId: 'a' }, D);
    expect(s.xp).toBe(15);
    s = applyActivity(s, { type: 'selfcheck', blockId: 'a' }, D);
    expect(s.xp).toBe(15);
    s = applyActivity(s, { type: 'review-ok' }, D);
    s = applyActivity(s, { type: 'review-ok' }, D);
    expect(s.xp).toBe(19);
  });

  it('bônus diário uma vez ao dia; streak conta consecutivos e reseta', () => {
    let s = emptyGamification();
    s = applyActivity(s, { type: 'view', rid: 'a' }, '2026-09-01');
    expect(s.streak).toBe(1);
    expect(s.xp).toBe(15);
    s = applyActivity(s, { type: 'view', rid: 'b' }, '2026-09-02');
    expect(s.streak).toBe(2);
    expect(s.xp).toBe(30); // 5 + 10 diário de novo
    s = applyActivity(s, { type: 'view', rid: 'c' }, '2026-09-05'); // pulou dias
    expect(s.streak).toBe(1);
  });

  it('streak 7 dá +25 uma vez (transição 6→7)', () => {
    let s: GamificationState = { ...emptyGamification(), streak: 6, lastActiveDay: '2026-09-04' };
    s = applyActivity(s, { type: 'view', rid: 'x' }, '2026-09-05');
    expect(s.streak).toBe(7);
    expect(s.xp).toBe(10 + 25 + 5);
    const before = s.xp;
    s = applyActivity(s, { type: 'view', rid: 'y' }, '2026-09-05');
    expect(s.xp).toBe(before + 5); // sem novo bônus no mesmo dia
  });

  it('XP nunca diminui; reset zera (via store, aqui modelado)', () => {
    const s = applyActivity(emptyGamification(), { type: 'view', rid: 'a' }, D);
    expect(s.xp).toBeGreaterThan(0);
    expect(emptyGamification().xp).toBe(0);
  });
});

describe('touchDay', () => {
  it('mesmo dia mantém; ontem incrementa; falha reseta', () => {
    expect(touchDay({ streak: 3, lastActiveDay: D }, D).isNewDay).toBe(false);
    expect(touchDay({ streak: 3, lastActiveDay: '2026-09-04' }, D).streak).toBe(4);
    expect(touchDay({ streak: 3, lastActiveDay: '2026-09-01' }, D).streak).toBe(1);
    expect(touchDay({ streak: 0, lastActiveDay: '' }, D).streak).toBe(1);
  });
});

describe('last7Dots', () => {
  it('marca janela consecutiva terminando hoje', () => {
    expect(last7Dots(3, '2026-09-05', '2026-09-05')).toEqual([false, false, false, false, true, true, true]);
    expect(last7Dots(0, '', '2026-09-05')).toEqual([false, false, false, false, false, false, false]);
  });
});

describe('levelForXp', () => {
  it('tabela exata com fronteiras', () => {
    expect(LEVELS_XP).toHaveLength(10);
    expect(levelForXp(0)).toMatchObject({ level: 1, pt: 'Calouro', nextAt: 150 });
    expect(levelForXp(149).level).toBe(1);
    expect(levelForXp(150).pt).toBe('Aprendiz');
    expect(levelForXp(1000).pt).toBe('Bacharel');
    expect(levelForXp(6499).level).toBe(9);
    expect(levelForXp(6500)).toMatchObject({ level: 10, pt: 'Turing 🏆', nextAt: null });
    expect(levelForXp(99999).level).toBe(10);
  });
});

describe('earnedBadges', () => {
  const ctx: { completed: string[]; totalBlocks: number; levelBlocks: Record<'intro' | 'core' | 'avancado', string[]> } = {
    completed: ['a', 'b'],
    totalBlocks: 28,
    levelBlocks: { intro: ['a'], core: ['b'], avancado: ['c'] }
  };
  it('first-byte, explorer e maratonista/completista por contagem', () => {
    expect(earnedBadges(emptyGamification(), { ...ctx, completed: [] })).toEqual([]);
    const g: GamificationState = { ...emptyGamification(), cleanFirstTry: ['a'], streak: 7 };
    const got = earnedBadges(g, { ...ctx, completed: ['a', 'b', 'c'] });
    expect(got).toContain('first-byte');
    expect(got).toContain('century');
    expect(got).toContain('streak-3');
    expect(got).toContain('streak-7');
    expect(got).toContain('explorer');
    expect(got).not.toContain('perfect-run');
    expect(got).not.toContain('maratonista');
  });

  it('perfect-run com 5 limpas; poliglota com pt+en; level-done e debugger/hacker', () => {
    const g: GamificationState = {
      ...emptyGamification(),
      cleanFirstTry: ['a', 'b', 'c', 'd', 'e'],
      localesDone: { a: ['pt', 'en'] }
    };
    const got = earnedBadges(g, {
      completed: ['a', 'debug-erros', 'pentest-red-team'],
      totalBlocks: 3,
      levelBlocks: { intro: ['a'], core: [], avancado: [] }
    });
    expect(got).toContain('perfect-run');
    expect(got).toContain('poliglota');
    expect(got).toContain('completista');
    expect(got).toContain('debugger');
    expect(got).toContain('hacker');
    expect(got).toContain('intro-done');
    expect(got).not.toContain('core-done');
  });
});

describe('markBlockDone', () => {
  it('registra data (mantém a primeira) e idiomas', () => {
    let s = emptyGamification();
    s = markBlockDone(s, 'a', 'pt', D);
    s = markBlockDone(s, 'a', 'en', '2026-09-06');
    expect(s.blocksCompletedAt.a).toBe(D);
    expect(s.localesDone.a).toEqual(['pt', 'en']);
  });
});

describe('migrateGamification', () => {
  it('tolera vazio e lixo', () => {
    expect(migrateGamification(null)).toEqual(emptyGamification());
    expect(migrateGamification({ xp: 'muito' }).xp).toBe(0);
    expect(migrateGamification({ xp: 42, badges: ['x'] }).xp).toBe(42);
  });

  it('migra topicsCompletedAt legado para blocksCompletedAt', () => {
    const m = migrateGamification({ topicsCompletedAt: { a: '2026-09-01' } });
    expect(m.blocksCompletedAt.a).toBe('2026-09-01');
  });

  it('todayLocal formata YYYY-MM-DD', () => {
    expect(todayLocal(new Date(2026, 8, 5))).toBe('2026-09-05');
  });
});

describe('selos de profundidade (§6)', () => {
  const ctx = {
    completed: [] as string[],
    totalBlocks: 4,
    levelBlocks: { intro: [], core: [], avancado: [] } as Record<'intro' | 'core' | 'avancado', string[]>,
    depths: { a: 1, b: 1, c: 2, d: 4 }
  };
  it('selo por nível só com todos do nível concluídos', () => {
    expect(earnedBadges(emptyGamification(), { ...ctx, completed: ['a'] })).not.toContain('selo-iniciante');
    expect(earnedBadges(emptyGamification(), { ...ctx, completed: ['a', 'b'] })).toContain('selo-iniciante');
    expect(earnedBadges(emptyGamification(), { ...ctx, completed: ['a', 'b'] })).not.toContain('selo-obrigatorio');
    expect(earnedBadges(emptyGamification(), { ...ctx, completed: ['a', 'b', 'c'] })).toContain('selo-obrigatorio');
    expect(earnedBadges(emptyGamification(), { ...ctx, completed: ['a', 'b', 'c'] })).not.toContain('selo-hardcore');
    expect(earnedBadges(emptyGamification(), { ...ctx, completed: ['a', 'b', 'c', 'd'] })).toContain('selo-hardcore');
  });
  it('sem depths, nenhum selo novo (compat)', () => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { depths: _drop, ...bare } = ctx;
    expect(earnedBadges(emptyGamification(), { ...bare, completed: ['a', 'b', 'c', 'd'] })).not.toContain('selo-iniciante');
  });
});
