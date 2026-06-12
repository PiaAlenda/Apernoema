import { useState, useEffect } from 'react';
import type { CharacterState } from '../components/Character';
import { LevelUpModal } from '../components/LevelUpModal';
import { DeviceHeader } from './dashboard/DeviceHeader';
import { DeckTab } from './dashboard/DeckTab';
import { CortexTab } from './dashboard/CortexTab';
import { QuotesFooter } from './dashboard/QuotesFooter';
import { NavBar } from './dashboard/NavBar';
import { useShuffledCards } from './dashboard/deckShuffle';

interface DashboardProps {
  userName: string;
  activeTab: 'deck' | 'cortex';
  setActiveTab: (tab: 'deck' | 'cortex') => void;
  completedCards: string[];
  onCardRead: (cardId: string) => void;
  readCards: string[];
  energy: number;
  level: number;
  disciplineProgress: Record<string, number>;
  totalCorrect: number;
  characterState: CharacterState;
  characterMessage: string;
  onAnswer: (isCorrect: boolean) => void;
  onQuizCompleted: (cardId: string) => void;
  onLogout: () => void;
  showLevelUpBadge: number | null;
  onDismissBadge: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  userName,
  activeTab,
  setActiveTab,
  completedCards,
  readCards,
  level,
  disciplineProgress,
  totalCorrect,
  onAnswer,
  onQuizCompleted,
  onLogout,
  showLevelUpBadge,
  onDismissBadge,
}) => {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const shuffledCards = useShuffledCards();

  const completedCount = completedCards.length;
  const totalCards = shuffledCards.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setQuoteIdx(prev => (prev + 1) % 8);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-[100dvh] w-full flex flex-col justify-center items-center bg-[#1E1C1A] md:bg-[#121110] md:bg-[radial-gradient(rgba(243,239,233,0.05)_1px,transparent_1px)] md:bg-[length:20px_20px] md:p-4 selection:bg-[#D97756]/30">
      <div
        className="w-full h-[100dvh] md:w-[420px] md:h-[840px] flex flex-col justify-between py-5 px-4 md:rounded-[28px] border-0 md:border border-[#F3EFE9]/10 bg-[#1E1C1A] md:shadow-2xl relative overflow-hidden"
        style={{
          backgroundImage: `
            radial-gradient(circle at 15% 20%, rgba(217,119,86,0.04) 0%, transparent 45%),
            radial-gradient(circle at 85% 15%, rgba(243,239,233,0.02) 0%, transparent 40%),
            radial-gradient(circle at 50% 80%, rgba(217,119,86,0.02) 0%, transparent 40%)
          `,
          backgroundColor: '#1E1C1A',
        }}
      >
        <DeviceHeader onLogout={onLogout} />

        <div className="flex-1 overflow-y-auto no-scrollbar py-3 space-y-4">
          {activeTab === 'deck' && (
            <DeckTab
              shuffledCards={shuffledCards}
              completedCards={completedCards}
              readCards={readCards}
              disciplineProgress={disciplineProgress}
              onAnswer={onAnswer}
              onQuizCompleted={onQuizCompleted}
              userName={userName}
              level={level}
              totalCorrect={totalCorrect}
              completedCount={completedCount}
              totalCards={totalCards}
            />
          )}

          {activeTab === 'cortex' && (
            <CortexTab
              disciplineProgress={disciplineProgress}
              level={level}
              totalCorrect={totalCorrect}
            />
          )}
        </div>

        <QuotesFooter quoteIdx={quoteIdx} />
        <NavBar activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>

      {showLevelUpBadge && (
        <LevelUpModal level={showLevelUpBadge} onClose={onDismissBadge} />
      )}
    </div>
  );
};
