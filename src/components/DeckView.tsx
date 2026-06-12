import React, { useState } from 'react';
import type { WeeklyCard } from '../data/weeklyCards';
import { Flashcard } from './Flashcard';

interface DeckViewProps {
  cards: WeeklyCard[];
  completedCards: string[];
  readCards?: string[];
  disciplineProgress: Record<string, number>;
  onAnswer: (isCorrect: boolean) => void;
  onQuizCompleted: (cardId: string) => void;
}

export const DeckView: React.FC<DeckViewProps> = ({
  cards,
  completedCards,
  disciplineProgress,
  onAnswer,
  onQuizCompleted,
}) => {
  const [deck, setDeck] = useState<WeeklyCard[]>(() => {
    const uncompleted = cards.filter(c => !completedCards.includes(c.id));
    const done = cards.filter(c => completedCards.includes(c.id));
    return [...uncompleted, ...done];
  });
  const [currentIndex, setCurrentIndex] = useState(0);
  const total = deck.length;

  const handleSkipCard = () => {
    if (total === 0) return;
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const handleCompleteCard = () => {
    if (total === 0) return;
    const cardId = deck[currentIndex]?.id;
    if (!cardId) return;

    setDeck((prev) => {
      const next = [...prev];
      const [card] = next.splice(currentIndex, 1);
      next.push(card);
      return next;
    });
    onQuizCompleted(cardId);
  };

  if (total === 0) {
    return (
      <div className="w-full flex justify-center items-center h-[410px]">
        <p className="text-[11px] font-sans text-[#F3EFE9]/40 tracking-wide">
          Cargando mazo...
        </p>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col items-center select-none">
      <div className="flex items-center justify-center w-full px-2 mb-6 h-4">
        <span className="text-[10px] font-mono text-[#F3EFE9]/40 tracking-widest uppercase">
          Nodo {currentIndex + 1} de {total}
        </span>
      </div>

      <div className="relative flex items-center justify-center w-[290px] h-[410px]">
        {deck
          .map((card, idx) => {
            const relativeIndex = (idx - currentIndex + total) % total;
            if (relativeIndex > 2) return null;

            return (
              <Flashcard
                key={card.id}
                card={card}
                index={relativeIndex}
                isCompleted={completedCards.includes(card.id)}
                disciplineProgress={disciplineProgress}
                onAnswer={onAnswer}
                onSkipCard={handleSkipCard}
                onCompleteCard={handleCompleteCard}
              />
            );
          })
          .reverse()}
      </div>
    </div>
  );
};
