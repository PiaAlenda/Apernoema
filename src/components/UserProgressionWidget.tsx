import React from 'react';
import { Book, Flame, Sparkles, Sprout, Zap } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useUserProgress } from '../hooks/useUserProgress';
import { ConfettiEffect } from './ConfettiEffect';

const iconMap: Record<string, LucideIcon> = { Sprout, Book, Flame, Zap, Sparkles };

export const UserProgressionWidget: React.FC = () => {
  const {
    progress,
    levelInfo,
    completedToday,
    completeDailyCard,
    willLevelUp,
    showLevelUp,
    setLastReadToYesterday,
    setLastReadToDaysAgo,
  } = useUserProgress();

  return (
    <div className="relative p-4 rounded-2xl bg-[#262421] border border-[#F3EFE9]/5 overflow-hidden select-none">
      <ConfettiEffect active={showLevelUp} />

      {showLevelUp && (
        <div className="absolute inset-x-0 top-2 z-40 flex justify-center pointer-events-none">
          <span className="px-3 py-1.5 rounded-lg bg-[#D97756]/20 border border-[#D97756]/40 text-[11px] font-semibold text-[#D97756] font-sans animate-float-up-fade shadow-lg">
            ¡Tu cerebrito ha evolucionado!
          </span>
        </div>
      )}

      <div className="flex flex-col items-center pt-1 pb-3 space-y-1">
        <span
          className={`text-5xl select-none inline-block ${showLevelUp ? 'animate-level-up-pulse' : 'animate-float'
            }`}
          style={{ filter: `drop-shadow(0 0 12px ${levelInfo.glowColor})` }}
        >
          {(() => { const Icon = iconMap[levelInfo.iconName]; return Icon ? <Icon size={48} className={levelInfo.textColor} /> : null; })()}
        </span>
        <h3 className={`text-sm font-bold font-display tracking-wide ${levelInfo.textColor}`}>
          {levelInfo.title}
        </h3>
      </div>

      <div className="text-center mb-3">
        <span className="text-[13px] font-mono font-bold text-[#F3EFE9]/90">
          Racha actual: {progress.currentStreak} {progress.currentStreak === 1 ? 'día' : 'días'}
        </span>
      </div>

      <div className="mb-1">
        <div className="h-2 w-full bg-[#1E1C1A] rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ease-out ${levelInfo.barColor}`}
            style={{ width: `${levelInfo.progressPercent}%` }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[9px] text-[#F3EFE9]/40 font-mono">
            {progress.currentStreak} {progress.currentStreak === 1 ? 'día' : 'días'}
          </span>
          {levelInfo.nextLevelAt !== null && (
            <span className="text-[9px] text-[#F3EFE9]/40 font-mono">
              Meta: {levelInfo.nextLevelAt} {levelInfo.nextLevelAt === 1 ? 'día' : 'días'}
            </span>
          )}
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <button
          onClick={completeDailyCard}
          disabled={completedToday}
          className={`w-full py-2.5 px-4 rounded-xl text-sm font-semibold font-sans tracking-wide transition-all duration-200 ${completedToday
              ? 'bg-[#1E1C1A] text-[#F3EFE9]/30 border border-[#F3EFE9]/5 cursor-not-allowed'
              : willLevelUp
                ? 'bg-gradient-to-r from-[#D97756] to-[#C084FC] text-white shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] cursor-pointer'
                : 'bg-[#D97756] text-white hover:bg-[#c06a4e] hover:shadow-lg active:scale-[0.98] cursor-pointer'
            }`}
        >
          {completedToday ? '¡Contenido completado por hoy!' : 'Completar Carta Diaria'}
        </button>
      </div>

      <div className="mt-3 pt-3 border-t border-[#F3EFE9]/5 flex justify-between text-[10px] text-[#F3EFE9]/50 font-mono">
        <span>Total leídas: {progress.totalCardsRead}</span>
        <span>Nivel {levelInfo.levelIndex + 1}</span>
      </div>
      {false && (
        <div className="mt-3 pt-2 border-t border-[#F3EFE9]/5 flex gap-1.5">
          <button onClick={setLastReadToYesterday} className="flex-1 py-1.5 text-[9px] font-sans uppercase tracking-wider rounded-lg bg-[#1E1C1A] text-[#F3EFE9]/40 hover:text-[#F3EFE9]/70 border border-[#F3EFE9]/5 transition-colors cursor-pointer">← Simular Ayer</button>
          <button onClick={() => setLastReadToDaysAgo(2)} className="flex-1 py-1.5 text-[9px] font-sans uppercase tracking-wider rounded-lg bg-[#1E1C1A] text-[#F3EFE9]/40 hover:text-[#F3EFE9]/70 border border-[#F3EFE9]/5 transition-colors cursor-pointer">Romper Racha →</button>
        </div>
      )}
    </div>
  );
};
