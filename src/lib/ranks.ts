// Ranking oficial know-your-cs (PT + EN labels, mesma ordem)
export interface Rank {
  id: string;
  min: number; // inclusive
  max: number; // inclusive
  pt: string;
  en: string;
  color: string; // tailwind-ish hex for badges
  description_pt: string;
  description_en: string;
}

export const RANKS: Rank[] = [
  {
    id: 'calouro',
    min: 0,
    max: 20,
    pt: 'Calouro',
    en: 'Freshman',
    color: '#94a3b8',
    description_pt: 'Ouviu falar. Hora de diagnosticar sem culpa.',
    description_en: 'Heard of it. Time for a guilt-free diagnostic.'
  },
  {
    id: 'graduando',
    min: 20,
    max: 40,
    pt: 'Graduando',
    en: 'Undergraduate',
    color: '#38bdf8',
    description_pt: 'Reconhece os conceitos, ainda troca nomes.',
    description_en: 'Recognizes concepts, still mixes up names.'
  },
  {
    id: 'bacharel',
    min: 40,
    max: 60,
    pt: 'Bacharel',
    en: 'Bachelor',
    color: '#a78bfa',
    description_pt: 'Usa sem colar no básico. Nível esperado ao formar.',
    description_en: 'Uses the basics without copying. Expected at graduation.'
  },
  {
    id: 'especialista',
    min: 60,
    max: 80,
    pt: 'Especialista',
    en: 'Specialist',
    color: '#34d399',
    description_pt: 'Explica trade-offs e escolhe com critério.',
    description_en: 'Explains trade-offs and chooses with criteria.'
  },
  {
    id: 'mestre',
    min: 80,
    max: 94,
    pt: 'Mestre',
    en: 'Master',
    color: '#fbbf24',
    description_pt: 'Resolve sem ajuda e revisa os outros.',
    description_en: 'Solves without help and reviews others.'
  },
  {
    id: 'turing',
    min: 95,
    max: 100,
    pt: 'Turing',
    en: 'Turing',
    color: '#f472b6',
    description_pt: 'Referência: ensina e define o padrão.',
    description_en: 'Reference: teaches and sets the standard.'
  }
];

export function getRank(score: number): Rank {
  const s = Math.max(0, Math.min(100, Math.round(score)));
  // Turing só com 95+
  for (const r of RANKS) {
    if (s >= r.min && s <= r.max) return r;
  }
  return RANKS[0];
}

export function rankLabel(rank: Rank, locale: 'pt' | 'en'): string {
  return locale === 'pt' ? rank.pt : rank.en;
}
