export interface LevelConfig {
  minCorrect: number;
  maxCorrect: number;
  title: string;
  iconName: string;
  textColor: string;
  barColor: string;
  glowColor: string;
}

export const LEVELS: LevelConfig[] = [
  { minCorrect: 0,  maxCorrect: 4,  title: 'Cerebro en Gesta',       iconName: 'Sprout',   textColor: 'text-emerald-400', barColor: 'bg-emerald-400', glowColor: 'rgba(52,211,153,0.3)' },
  { minCorrect: 5,  maxCorrect: 9,  title: 'Cerebrito Académico',    iconName: 'Book',     textColor: 'text-yellow-400',  barColor: 'bg-yellow-400',  glowColor: 'rgba(250,204,21,0.3)' },
  { minCorrect: 10, maxCorrect: 19, title: 'Mente en Llamas',        iconName: 'Flame',    textColor: 'text-orange-400',  barColor: 'bg-orange-400',  glowColor: 'rgba(251,146,60,0.3)' },
  { minCorrect: 20, maxCorrect: 29, title: 'Hipervínculo Humano',    iconName: 'Zap',      textColor: 'text-blue-400',    barColor: 'bg-blue-400',    glowColor: 'rgba(96,165,250,0.3)' },
  { minCorrect: 30, maxCorrect: Infinity, title: 'Deidad Coctelera', iconName: 'Sparkles', textColor: 'text-purple-400',  barColor: 'bg-purple-400',  glowColor: 'rgba(192,132,252,0.3)' },
];

export function getLevelIndex(totalCorrect: number): number {
  let idx = LEVELS.length - 1;
  while (idx > 0 && totalCorrect < LEVELS[idx].minCorrect) idx--;
  return idx;
}

export function getLevelInfo(totalCorrect: number) {
  const idx = getLevelIndex(totalCorrect);
  const current = LEVELS[idx];
  const next = LEVELS[idx + 1] ?? null;

  let progressPercent = 100;
  let nextLevelAt: number | null = null;

  if (next) {
    const range = next.minCorrect - current.minCorrect;
    const progressInRange = totalCorrect - current.minCorrect;
    progressPercent = Math.min(100, Math.round((progressInRange / range) * 100));
    nextLevelAt = next.minCorrect;
  }

  return {
    levelIndex: idx,
    title: current.title,
    iconName: current.iconName,
    textColor: current.textColor,
    barColor: current.barColor,
    glowColor: current.glowColor,
    progressPercent,
    nextLevelAt,
  };
}
