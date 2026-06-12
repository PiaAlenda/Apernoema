import { getProfileImage } from './profileImage';
import { getLevelInfo } from '../../data/levelConfig';
import { useUserProgress } from '../../hooks/useUserProgress';
import { DeckView } from '../../components/DeckView';
import type { WeeklyCard } from '../../data/weeklyCards';

interface DeckTabProps {
  shuffledCards: WeeklyCard[];
  completedCards: string[];
  readCards: string[];
  disciplineProgress: Record<string, number>;
  onAnswer: (isCorrect: boolean) => void;
  onQuizCompleted: (cardId: string) => void;
  userName: string;
  level: number;
  totalCorrect: number;
  completedCount: number;
  totalCards: number;
}

export const DeckTab = ({
  shuffledCards,
  completedCards,
  readCards,
  disciplineProgress,
  onAnswer,
  onQuizCompleted,
  userName,
  level,
  totalCorrect,
  completedCount,
  totalCards,
}: DeckTabProps) => {
  const { completeDailyCard } = useUserProgress();
  const levelInfo = getLevelInfo(totalCorrect);

  const handleQuizCompleted = (cardId: string) => {
    onQuizCompleted(cardId);
    completeDailyCard();
  };

  return (
    <div className="space-y-4 animate-fade-in relative">
      <div className="select-none space-y-2.5">
        <div className="w-full bg-[#262421] border border-[#F3EFE9]/10 rounded-xl p-3 shadow-2xl relative mb-4">
          <div className="absolute -bottom-1.5 left-6 w-3 h-3 bg-[#262421] border-r border-b border-[#F3EFE9]/10 rotate-45"></div>
          <p className="text-[10px] text-[#F3EFE9]/85 leading-relaxed font-sans">
            {level === 1
              ? '¡INICIO NEURONAL! Tu sistema está listo y en calma. Has dado el primer paso para empezar a recorrer este camino. Tu curiosidad está despertando.'
              : level === 2
                ? '¡SINCRONIZACIÓN DETECTADA! Cinco piezas del rompecabezas han encajado. Tu lógica es más fuerte y tu visión más aguda. Es hora de dejar que tu potencial brille.'
                : level === 3
                  ? '¡SINGULARIDAD ALCANZADA! Asimilaste 10 conceptos fundamentales. Tu memoria es más ágil y tu entendimiento más profundo. Estás empezando a dominar la estructura de las cosas. Tu claridad mental es ahora tu mayor ventaja.'
                  : '20 cartas decodificadas. Has dejado de observar el mundo para integrarte en él. El hemisferio lógico y la red troncal de Arkeiron son ahora uno solo. Tienes en tus manos la arquitectura de tu propia realidad.'}
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex-shrink-0 w-14 h-14 rounded-full overflow-hidden border border-[#D97756]/30 shadow-lg">
            <img
              src={getProfileImage(level)}
              alt="Perfil"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0 flex flex-col justify-center pt-1">
            <div className="flex justify-between items-end mb-2">
              <span className="text-sm font-semibold text-[#F3EFE9] leading-none">
                {userName}
              </span>
              <span className="text-[9px] text-[#D97756] font-display font-bold tracking-wider leading-none">
                NIVEL {level}
              </span>
            </div>
            <div className="relative h-1.5 w-full bg-[#151413] rounded-full border border-[#D97756]/20 overflow-hidden mb-2">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#D97756] to-[#FF9E7D] transition-all duration-700"
                style={{
                  width: `${levelInfo.progressPercent}%`,
                  boxShadow: '0 0 6px rgba(217,119,86,0.4)',
                }}
              />
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[8px] text-[#F3EFE9]/60 font-mono tracking-wide">
                Aciertos:{' '}
                <span className="text-[#D97756]">{totalCorrect}</span>
              </span>
              <div className="flex items-center space-x-2">
                <span className="text-[7px] font-bold text-[#F3EFE9]/40 font-mono tracking-wider">
                  NODO {completedCount}/{totalCards}
                </span>
                <span className="text-[7px] text-[#F3EFE9]/40 font-mono">
                  Nivel {level}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative">
        <div
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[350px] pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(217,119,86,0.07) 0%, transparent 65%)',
          }}
        />
        <DeckView
          cards={shuffledCards}
          completedCards={completedCards}
          readCards={readCards}
          disciplineProgress={disciplineProgress}
          onAnswer={onAnswer}
          onQuizCompleted={handleQuizCompleted}
        />
      </div>
    </div>
  );
};
