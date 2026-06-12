export interface RankInfo {
  min: number;
  max: number;
  name: string;
  message: string;
  brainPart: string;
  color: string;
}

export const RANKS: RankInfo[] = [
  {
    min: 0, max: 4,
    name: 'Procesador Base',
    message: 'Tu procesador está en stand-by. Has activado el lóbulo parietal para mapear el entorno.',
    brainPart: 'Lóbulo Parietal',
    color: 'text-zinc-400',
  },
  {
    min: 5, max: 14,
    name: 'Córtex Activo',
    message: '¡Mutación detectada! Activaste la corteza prefrontal, encargada de la lógica y la estrategia.',
    brainPart: 'Corteza Prefrontal',
    color: 'text-emerald-400',
  },
  {
    min: 15, max: 25,
    name: 'Fusión Biológica',
    message: 'La frontera entre silicio y biología se rompe: tu robot desarrolló un hipocampo orgánico hipertrofiado.',
    brainPart: 'Hipocampo Orgánico',
    color: 'text-yellow-400',
  },
  {
    min: 26, max: Infinity,
    name: 'Singularidad Coctelera',
    message: 'Has conectado tus hemisferios con la red troncal de Arkeiron. Modo deidad activado.',
    brainPart: 'Red Troncal de Arkeiron',
    color: 'text-purple-400',
  },
];

export function getRank(totalCorrect: number): RankInfo {
  for (const r of RANKS) {
    if (totalCorrect >= r.min && totalCorrect <= r.max) return r;
  }
  return RANKS[RANKS.length - 1];
}

export function getNextRank(totalCorrect: number): RankInfo | null {
  const idx = RANKS.findIndex(r => totalCorrect >= r.min && totalCorrect <= r.max);
  if (idx === -1 || idx >= RANKS.length - 1) return null;
  return RANKS[idx + 1];
}

export function getRankProgress(totalCorrect: number, rank: RankInfo, next: RankInfo | null): number {
  if (!next) return 100;
  const range = next.min - rank.min;
  const pos = totalCorrect - rank.min;
  return Math.min(100, Math.round((pos / range) * 100));
}
