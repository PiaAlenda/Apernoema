import React, { useState } from 'react';
import type { Question } from '../data/weeklyCards';

interface QuizSectionProps {
  preguntas: Question[];
  onAnswer: (isCorrect: boolean) => void;
  onQuizCompleted: () => void;
}

export const QuizSection: React.FC<QuizSectionProps> = ({
  preguntas,
  onAnswer,
  onQuizCompleted
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const currentQuestion = preguntas[currentIdx];

  const handleOptionSelect = (optionIndex: number) => {
    if (selectedOpt !== null) return;

    setSelectedOpt(optionIndex);
    setShowFeedback(true);

    const isCorrect = optionIndex === currentQuestion.respuestaCorrecta;
    onAnswer(isCorrect);
  };

  const handleNext = () => {
    setSelectedOpt(null);
    setShowFeedback(false);

    if (currentIdx + 1 < preguntas.length) {
      setCurrentIdx(currentIdx + 1);
    } else {
      onQuizCompleted();
    }
  };

  if (!currentQuestion) return null;

  return (
    <div className="w-full max-w-sm mx-auto p-4 glass rounded-3xl border-zinc-700/50 bg-zinc-950/80 shadow-xl overflow-hidden mt-6 animate-fade-in">
      <div className="flex justify-between items-center mb-4">
        <span className="text-[10px] uppercase tracking-widest font-semibold text-violet-400 font-display">
          Desafío Cognitivo
        </span>
        <span className="text-xs text-zinc-500 font-mono">
          Pregunta {currentIdx + 1} de {preguntas.length}
        </span>
      </div>

      <h3 className="text-sm md:text-base font-semibold text-zinc-100 font-sans mb-5 leading-snug">
        {currentQuestion.pregunta}
      </h3>
      <div className="space-y-2.5">
        {currentQuestion.opciones.map((opcion, idx) => {
          let btnStyle = 'border-zinc-800 bg-zinc-900/50 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-900';

          if (selectedOpt !== null) {
            if (idx === currentQuestion.respuestaCorrecta) {
              btnStyle = 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300 ring-2 ring-emerald-500/20';
            } else if (idx === selectedOpt) {
              btnStyle = 'border-rose-500/50 bg-rose-500/10 text-rose-300 ring-2 ring-rose-500/20';
            } else {
              btnStyle = 'border-zinc-800/40 bg-zinc-900/20 text-zinc-500 opacity-60';
            }
          }

          return (
            <button
              key={idx}
              disabled={selectedOpt !== null}
              onClick={() => handleOptionSelect(idx)}
              className={`w-full text-left p-3.5 rounded-2xl border text-xs md:text-sm font-sans transition-all duration-300 flex items-center justify-between select-none ${btnStyle} ${selectedOpt === null ? 'active:scale-[0.99] cursor-pointer' : 'cursor-default'
                }`}
            >
              <span className="flex-1 pr-2">{opcion}</span>
              {selectedOpt !== null && idx === currentQuestion.respuestaCorrecta && (
                <span className="text-emerald-400 text-sm">✓</span>
              )}
              {selectedOpt !== null && idx === selectedOpt && idx !== currentQuestion.respuestaCorrecta && (
                <span className="text-rose-400 text-sm">✗</span>
              )}
            </button>
          );
        })}
      </div>

      {showFeedback && (
        <div className="mt-4 p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800/50 animate-slide-up">
          <p className="text-xs text-zinc-400 font-sans leading-relaxed mb-3">
            {currentQuestion.feedback}
          </p>
          <button
            onClick={handleNext}
            className="w-full bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white font-sans text-xs font-bold py-2.5 px-4 rounded-xl transition-all shadow-md active:scale-95 cursor-pointer text-center"
          >
            {currentIdx + 1 < preguntas.length ? 'Siguiente Pregunta' : 'Completar Quiz'}
          </button>
        </div>
      )}
    </div>
  );
};
