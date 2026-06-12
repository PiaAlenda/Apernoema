import { useState, useCallback, useMemo, useRef, useEffect } from 'react';

export interface UserProgress {
  currentStreak: number;
  totalCardsRead: number;
  lastReadDate: string | null;
}

const STORAGE_KEY = 'apernoema_user_progress';

function getToday(): string {
  return new Date().toISOString().slice(0, 10);
}

function getYesterday(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: UserProgress = JSON.parse(raw);
      if (
        typeof parsed.currentStreak === 'number' &&
        typeof parsed.totalCardsRead === 'number' &&
        (parsed.lastReadDate === null || typeof parsed.lastReadDate === 'string')
      ) {
        return parsed;
      }
    }
  } catch { }
  return { currentStreak: 0, totalCardsRead: 0, lastReadDate: null };
}

function saveProgress(p: UserProgress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
}

const STREAK_LEVELS = [
  { minStreak: 0, maxStreak: 2, levelIndex: 0 },
  { minStreak: 3, maxStreak: 6, levelIndex: 1 },
  { minStreak: 7, maxStreak: 14, levelIndex: 2 },
  { minStreak: 15, maxStreak: 21, levelIndex: 3 },
  { minStreak: 22, maxStreak: Infinity, levelIndex: 4 },
];

function getStreakLevelIndex(streak: number): number {
  for (const l of STREAK_LEVELS) {
    if (streak >= l.minStreak && streak <= l.maxStreak) return l.levelIndex;
  }
  return 0;
}

export function useUserProgress() {
  const [progress, setProgress] = useState<UserProgress>(loadProgress);
  const prevStreakRef = useRef(progress.currentStreak);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const levelUpTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const today = getToday();

  const streakLevelIndex = getStreakLevelIndex(progress.currentStreak);

  const completedToday = progress.lastReadDate === today;

  const willLevelUp = useMemo(() => {
    if (completedToday) return false;
    const newStreak = progress.lastReadDate === getYesterday()
      ? progress.currentStreak + 1
      : 1;
    return getStreakLevelIndex(newStreak) > streakLevelIndex;
  }, [progress.currentStreak, progress.lastReadDate, completedToday, streakLevelIndex]);

  const completeDailyCard = useCallback(() => {
    setProgress(prev => {
      if (prev.lastReadDate === getToday()) return prev;

      const newStreak = prev.lastReadDate === getYesterday()
        ? prev.currentStreak + 1
        : 1;

      const newProgress: UserProgress = {
        currentStreak: newStreak,
        totalCardsRead: prev.totalCardsRead + 1,
        lastReadDate: getToday(),
      };

      saveProgress(newProgress);
      return newProgress;
    });
  }, []);

  useEffect(() => {
    const prev = prevStreakRef.current;
    if (progress.currentStreak > prev) {
      const prevLevel = getStreakLevelIndex(prev);
      const newLevel = getStreakLevelIndex(progress.currentStreak);
      if (newLevel > prevLevel) {
        if (levelUpTimerRef.current) clearTimeout(levelUpTimerRef.current);
        setShowLevelUp(true);
        levelUpTimerRef.current = setTimeout(() => setShowLevelUp(false), 3000);
      }
    }
    prevStreakRef.current = progress.currentStreak;

    return () => {
      if (levelUpTimerRef.current) clearTimeout(levelUpTimerRef.current);
    };
  }, [progress.currentStreak]);

  const setLastReadToYesterday = useCallback(() => {
    setProgress(prev => {
      const next: UserProgress = { ...prev, lastReadDate: getYesterday() };
      saveProgress(next);
      return next;
    });
  }, []);

  const setLastReadToDaysAgo = useCallback((days: number) => {
    setProgress(prev => {
      const d = new Date();
      d.setDate(d.getDate() - days);
      const next: UserProgress = { ...prev, lastReadDate: d.toISOString().slice(0, 10) };
      saveProgress(next);
      return next;
    });
  }, []);

  const levelInfo = {
    levelIndex: streakLevelIndex,
    glowColor: streakLevelIndex >= 4 ? 'rgba(192,132,252,0.3)' : streakLevelIndex >= 3 ? 'rgba(96,165,250,0.3)' : streakLevelIndex >= 2 ? 'rgba(251,146,60,0.3)' : streakLevelIndex >= 1 ? 'rgba(250,204,21,0.3)' : 'rgba(52,211,153,0.3)',
    iconName: streakLevelIndex >= 4 ? 'Sparkles' : streakLevelIndex >= 3 ? 'Zap' : streakLevelIndex >= 2 ? 'Flame' : streakLevelIndex >= 1 ? 'Book' : 'Sprout',
    title: streakLevelIndex >= 4 ? 'Deidad Coctelera' : streakLevelIndex >= 3 ? 'Hipervínculo Humano' : streakLevelIndex >= 2 ? 'Mente en Llamas' : streakLevelIndex >= 1 ? 'Cerebrito Académico' : 'Cerebro en Gesta',
    textColor: streakLevelIndex >= 4 ? 'text-purple-400' : streakLevelIndex >= 3 ? 'text-blue-400' : streakLevelIndex >= 2 ? 'text-orange-400' : streakLevelIndex >= 1 ? 'text-yellow-400' : 'text-emerald-400',
    barColor: streakLevelIndex >= 4 ? 'bg-purple-400' : streakLevelIndex >= 3 ? 'bg-blue-400' : streakLevelIndex >= 2 ? 'bg-orange-400' : streakLevelIndex >= 1 ? 'bg-yellow-400' : 'bg-emerald-400',
    progressPercent: Math.min(100, Math.round(((progress.currentStreak - STREAK_LEVELS[streakLevelIndex].minStreak) / (STREAK_LEVELS[Math.min(streakLevelIndex + 1, 4)].minStreak - STREAK_LEVELS[streakLevelIndex].minStreak)) * 100)),
    nextLevelAt: streakLevelIndex < 4 ? STREAK_LEVELS[streakLevelIndex + 1].minStreak : null,
  };

  return {
    progress,
    levelInfo,
    completedToday,
    completeDailyCard,
    willLevelUp,
    showLevelUp,
    setLastReadToYesterday,
    setLastReadToDaysAgo,
  };
}
