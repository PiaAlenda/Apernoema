import { useMemo } from 'react';
import { weeklyCards } from '../../data/weeklyCards';

function getOrCreateSeed(): number {
  const stored = sessionStorage.getItem('apernoema_deck_seed');
  if (stored) return parseInt(stored, 10);
  const seed = Math.floor(Math.random() * 1_000_000);
  sessionStorage.setItem('apernoema_deck_seed', seed.toString());
  return seed;
}

export const useShuffledCards = () =>
  useMemo(() => {
    const seed = getOrCreateSeed();
    const arr = [...weeklyCards];
    let s = seed;
    const rand = () => {
      s = (s * 1664525 + 1013904223) & 0xffffffff;
      return (s >>> 0) / 0xffffffff;
    };
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, []);
