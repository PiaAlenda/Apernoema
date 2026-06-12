import React, { useState, useRef, useEffect } from 'react';
import type { WeeklyCard } from '../data/weeklyCards';
import { Lightbulb, Unlock } from 'lucide-react';

interface FlashcardProps {
  card: WeeklyCard;
  isCompleted: boolean;
  disciplineProgress: Record<string, number>;
  onAnswer: (isCorrect: boolean) => void;
  onSkipCard: () => void;
  onCompleteCard: () => void;
  index: number;
}

export const Flashcard: React.FC<FlashcardProps> = ({
  card,
  isCompleted,
  disciplineProgress,
  onAnswer,
  onSkipCard,
  onCompleteCard,
  index,
}) => {
  const isDisciplineDiscovered = disciplineProgress[card.categoriaOculta] > 0;
  const totalContentQuestions = card.preguntas.length;

  const [isFlipped, setIsFlipped] = useState(false);
  const [quizPhase, setQuizPhase] = useState<'reading' | 'discipline' | 'content' | 'review'>('reading');
  const [contentIndex, setContentIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [shakingIdx, setShakingIdx] = useState<number | null>(null);
  const [showCategory, setShowCategory] = useState(isCompleted || isDisciplineDiscovered);


  const [disciplineOptions, setDisciplineOptions] = useState<{ text: string, isCorrect: boolean }[]>([]);
  const [shuffledQuestions, setShuffledQuestions] = useState<{ pregunta: string; opciones: string[]; respuestaCorrecta: number }[]>([]);

  const isTopCard = index === 0;

  useEffect(() => {
    if (isDisciplineDiscovered) {
      setShowCategory(true);
    }
  }, [isDisciplineDiscovered]);

  useEffect(() => {
    if (!isTopCard) return;
    const shuffled = card.preguntas.map(q => {
      const indices = q.opciones.map((_, i) => i);
      for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
      }
      return {
        pregunta: q.pregunta,
        opciones: indices.map(i => q.opciones[i]),
        respuestaCorrecta: indices.indexOf(q.respuestaCorrecta),
      };
    });
    setShuffledQuestions(shuffled);
  }, [isTopCard, card.preguntas]);

  useEffect(() => {
    const allDisciplines = ['Psicología & Neurociencia', 'Filosofía', 'Arquitectura', 'Odontología', 'Arqueología', 'Biología', 'Historia'];
    const lower = card.categoriaOculta.toLowerCase();
    let correct = 'Conocimiento General';
    if (lower.includes('psicología') || lower.includes('psico') || lower.includes('neuro')) correct = 'Psicología & Neurociencia';
    else if (lower.includes('filosofía')) correct = 'Filosofía';
    else if (lower.includes('arquitectura')) correct = 'Arquitectura';
    else if (lower.includes('odontología') || lower.includes('odonto')) correct = 'Odontología';
    else if (lower.includes('arqueología')) correct = 'Arqueología';
    else if (lower.includes('historia')) correct = 'Historia';
    else if (lower.includes('biología') || lower.includes('anatomía')) correct = 'Biología';
    else if (card.categoriaOculta.includes('/')) correct = card.categoriaOculta.split('/')[0].trim();
    else correct = card.categoriaOculta.split(' ')[0].trim();

    const others = allDisciplines.filter(d => d !== correct);
    const shuffledOthers = others.sort(() => 0.5 - Math.random()).slice(0, 2);
    const options = [correct, ...shuffledOthers].sort(() => 0.5 - Math.random());
    setDisciplineOptions(options.map(o => ({ text: o, isCorrect: o === correct })));
  }, [card.categoriaOculta]);

  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isGoingToBack, setIsGoingToBack] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!isTopCard) {
      setIsFlipped(false);
      setQuizPhase('reading');
      setContentIndex(0);
      setSelectedOpt(null);
      setShowCategory(isCompleted || isDisciplineDiscovered);
    }
  }, [isTopCard, isCompleted, isDisciplineDiscovered]);

  const handleStart = (clientX: number, clientY: number) => {
    if (!isTopCard || isGoingToBack) return;
    setIsDragging(true);
    dragStart.current = { x: clientX, y: clientY };
  };

  const handleMove = (clientX: number, clientY: number) => {
    if (!isDragging || !isTopCard || isGoingToBack) return;
    const offsetX = clientX - dragStart.current.x;
    const offsetY = clientY - dragStart.current.y;
    setDragOffset({ x: offsetX, y: offsetY * 0.3 });
  };

  const handleEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);

    const swipeThreshold = 80;
    if (dragOffset.x > swipeThreshold) {
      triggerSendToBack(340);
    } else if (dragOffset.x < -swipeThreshold) {
      triggerSendToBack(-340);
    } else {
      setDragOffset({ x: 0, y: 0 });
    }
  };

  const triggerSendToBack = (exitX: number) => {
    if (isGoingToBack) return;
    setIsGoingToBack(true);
    setDragOffset({ x: exitX, y: 0 });

    setTimeout(() => {
      if (quizPhase === 'review') {
        onCompleteCard();
      } else {
        onSkipCard();
      }
      setTimeout(() => {
        setDragOffset({ x: 0, y: 0 });
        setIsGoingToBack(false);
      }, 10);
    }, 200);
  };

  const advanceToContent = () => {
    setSelectedOpt(null);
    setContentIndex(0);
    setQuizPhase('content');
  };

  const handleOptionClick = (idx: number, isCorrect: boolean) => {
    if (selectedOpt !== null) return;

    if (isCorrect) {
      setSelectedOpt(idx);

      if (quizPhase === 'discipline') {
        setShowCategory(true);
        setTimeout(() => {
          advanceToContent();
        }, 1000);
      } else {
        onAnswer(true);
        const nextIdx = contentIndex + 1;
        if (nextIdx < totalContentQuestions) {
          setTimeout(() => {
            setSelectedOpt(null);
            setContentIndex(nextIdx);
          }, 1000);
        } else {
          setTimeout(() => {
            setSelectedOpt(null);
            setQuizPhase('review');
          }, 1000);
        }
      }
    } else {
      setShakingIdx(idx);
      if (quizPhase === 'content') {
        onAnswer(false);
      }
      setTimeout(() => setShakingIdx(null), 500);
    }
  };

  const formatKeywords = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-semibold text-[#D97756]">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  const scale = 1 - index * 0.055;
  const translateY = index * 11;
  const rotation = isTopCard ? dragOffset.x * 0.06 : 0;
  const brightness = 1 - index * 0.35;

  const currentQuestion = quizPhase === 'content' && contentIndex < totalContentQuestions ? shuffledQuestions[contentIndex] ?? card.preguntas[contentIndex] : null;

  const contentStepNumber = (isDisciplineDiscovered ? contentIndex : contentIndex + 1) + 1;
  const totalSteps = totalContentQuestions + (isDisciplineDiscovered ? 0 : 1);

  const renderOptions = () => {
    if (quizPhase === 'discipline') return disciplineOptions;
    if (currentQuestion) {
      return currentQuestion.opciones.map((opt, i) => ({ text: opt, isCorrect: i === currentQuestion.respuestaCorrecta }));
    }
    return [];
  };

  return (
    <div
      className={`w-[280px] h-[390px] absolute inset-x-0 mx-auto top-0 select-none ${isDragging || isGoingToBack ? 'transition-none' : 'transition-all duration-300 ease-out'
        }`}
      style={{
        transform: `translate3d(${dragOffset.x}px, ${translateY + dragOffset.y}px, 0) scale(${scale}) rotate(${rotation}deg)`,
        filter: `brightness(${brightness})`,
        opacity: isGoingToBack ? 0 : 1,
        zIndex: 50 - index,
        touchAction: 'none',
        pointerEvents: isTopCard && !isGoingToBack ? 'auto' : 'none',
      }}
      onTouchStart={(e) => handleStart(e.touches[0].clientX, e.touches[0].clientY)}
      onTouchMove={(e) => handleMove(e.touches[0].clientX, e.touches[0].clientY)}
      onTouchEnd={handleEnd}
      onMouseDown={(e) => handleStart(e.clientX, e.clientY)}
      onMouseMove={(e) => isDragging && handleMove(e.clientX, e.clientY)}
      onMouseUp={handleEnd}
      onMouseLeave={handleEnd}
    >
      {isCompleted && isTopCard && (
        <div className="absolute -top-2 -right-2 z-[60] bg-emerald-500/90 text-white text-[8px] font-bold px-2 py-1 rounded-full shadow-lg pointer-events-none">
          Completada
        </div>
      )}
      <div className={`w-full h-full perspective-1000 ${isTopCard && !isGoingToBack ? 'cursor-grab active:cursor-grabbing' : ''}`}>
        <div className={`relative w-full h-full duration-700 transform-style-3d transition-transform ${isFlipped ? 'rotate-y-180' : ''}`}>

          <div className="absolute inset-0 w-full h-full rounded-[20px] bg-[#262421] border border-[#F3EFE9]/10 flex flex-col justify-between p-5 shadow-2xl backface-hidden">
            <div className="text-center mt-2">
              <span className="text-5xl font-serif text-[#D97756]/30">?</span>
            </div>
            <div className="my-auto text-center px-1">
              <h2 className="text-base font-normal tracking-tight font-serif text-[#F3EFE9] leading-snug">
                {card.gancho}
              </h2>
            </div>
            <div className="mt-auto">
              <button
                type="button"
                disabled={isGoingToBack}
                onClick={(e) => { e.stopPropagation(); setIsFlipped(true); }}
                className="w-full py-2.5 bg-transparent hover:bg-[#F3EFE9]/5 text-[#F3EFE9] font-sans text-[10px] font-semibold tracking-widest rounded-lg border border-[#F3EFE9]/20 transition-all active:scale-[0.98] uppercase cursor-pointer disabled:opacity-50"
              >
                Explorar Nodo
              </button>
            </div>
          </div>

          <div className="absolute inset-0 w-full h-full rounded-[20px] bg-[#262421] border border-[#F3EFE9]/10 flex flex-col justify-between p-4 shadow-2xl backface-hidden rotate-y-180 overflow-y-auto no-scrollbar">
            <div className="text-center mt-0.5 min-h-[24px]">
              {showCategory ? (
                <span className="inline-flex items-center justify-center gap-1.5 animate-fade-in">
                  <Unlock size={10} className="text-[#D97756]" strokeWidth={2.5} />
                  <span className="text-[7px] uppercase tracking-wider font-sans font-semibold text-[#F3EFE9]/70">
                    {card.categoriaOculta}
                  </span>
                </span>
              ) : (
                <span className="text-[8px] uppercase tracking-[0.2em] font-semibold text-[#F3EFE9]/40 font-display">
                  [ Disciplina Oculta ]
                </span>
              )}
            </div>

            {quizPhase === 'reading' && (
              <>
                <div className="my-2 text-left space-y-2 flex-1 flex flex-col justify-center animate-fade-in">
                  <p className="text-[11px] text-[#F3EFE9]/90 leading-relaxed font-sans font-light">{formatKeywords(card.esencia)}</p>
                  <div className="p-2.5 rounded-lg bg-[#1E1C1A] border border-[#F3EFE9]/5 text-[10px] text-[#F3EFE9]/85 leading-relaxed font-sans">
                    <span className="font-semibold text-[#D97756] block mb-0.5"><Lightbulb size={10} className="inline-block mr-1 -mt-0.5" />Dato Coctelero:</span>
                    {card.datoCoctelero}
                  </div>
                </div>
                <button
                  type="button"
                  disabled={isGoingToBack}
                  onClick={(e) => { e.stopPropagation(); setQuizPhase(isDisciplineDiscovered ? 'content' : 'discipline'); }}
                  className="w-full py-2.5 bg-transparent hover:bg-[#F3EFE9]/5 text-[#F3EFE9] font-sans text-[10px] font-semibold tracking-widest rounded-lg border border-[#F3EFE9]/20 transition-all active:scale-[0.98] uppercase cursor-pointer mt-auto mb-1 disabled:opacity-50"
                >
                  Sincronizar Concepto
                </button>
              </>
            )}

            {quizPhase === 'review' && (
              <div className="my-auto space-y-3 w-full animate-fade-in flex flex-col justify-center flex-1">
                <div className="text-center">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#D97756] font-display">Para saber más</span>
                </div>
                <div className="p-3 rounded-lg bg-[#1E1C1A] border border-[#F3EFE9]/5 text-[10px] text-[#F3EFE9]/85 leading-relaxed font-sans">
                  {card.paraSaberMas || card.datoCoctelero}
                </div>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); triggerSendToBack(300); }}
                  className="w-full py-2.5 bg-[#D97756] hover:bg-[#c06a4e] text-white font-sans text-[10px] font-semibold tracking-widest rounded-lg transition-all active:scale-[0.98] uppercase cursor-pointer"
                >
                  Cerrar
                </button>
              </div>
            )}

            {(quizPhase === 'discipline' || quizPhase === 'content') && (
              <div className="my-auto space-y-3 pb-1 w-full animate-fade-in flex flex-col justify-center flex-1">
                <div className="text-center mb-2 relative">
                  {quizPhase === 'content' && contentIndex === 0 && selectedOpt === null && (
                    <button
                      onClick={() => setQuizPhase('reading')}
                      className="absolute left-0 top-0 text-[#F3EFE9]/40 hover:text-[#D97756] transition-colors text-sm cursor-pointer leading-none"
                    >
                      ←
                    </button>
                  )}
                  <span className="text-[9px] uppercase tracking-wider text-[#F3EFE9]/50 font-sans">
                    {quizPhase === 'discipline' ? 'Paso 1: Identificar Disciplina' : `Paso ${contentStepNumber} de ${totalSteps}: Consolidar Concepto`}
                  </span>
                  <p className="text-[10px] font-semibold text-[#F3EFE9] mt-1 px-2 leading-relaxed">
                    {quizPhase === 'discipline' ? '¿A qué disciplina pertenece este nodo?' : currentQuestion?.pregunta}
                  </p>
                </div>
                <div className="space-y-1.5 w-full">
                  {renderOptions().map((option, idx) => {
                    let btnStyle = 'border-[#F3EFE9]/10 bg-transparent text-[#F3EFE9]/80 hover:bg-[#F3EFE9]/5';

                    if (shakingIdx === idx) {
                      btnStyle = 'border-rose-500/50 bg-rose-500/10 text-rose-300 animate-shake';
                    } else if (selectedOpt !== null) {
                      if (option.isCorrect) {
                        btnStyle = 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.1)]';
                      } else if (idx === selectedOpt) {
                        btnStyle = 'border-rose-500/50 bg-rose-500/10 text-rose-300';
                      } else {
                        btnStyle = 'border-[#F3EFE9]/5 text-[#F3EFE9]/30 opacity-40';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        disabled={selectedOpt !== null || isGoingToBack}
                        onClick={(e) => { e.stopPropagation(); handleOptionClick(idx, option.isCorrect); }}
                        className={`w-full text-center py-2 px-3 rounded-lg border text-[10px] font-sans transition-all duration-300 flex items-center justify-center cursor-pointer select-none min-h-[36px] ${btnStyle}`}
                      >
                        {option.text}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
