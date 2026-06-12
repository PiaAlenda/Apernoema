import { useState, useEffect } from 'react';
import type { CharacterState } from '../components/Character';
import { weeklyCards } from '../data/weeklyCards';
import { getLevelIndex } from '../data/levelConfig';

interface GameState {
  userName: string | null;
  activeTab: 'deck' | 'cortex';
  readCards: string[];
  completedCards: string[];
  energy: number;
  level: number;
  disciplineProgress: Record<string, number>;
  totalCorrect: number;
  characterState: CharacterState;
  characterMessage: string;
  showTutorial: boolean;
  showLevelUpBadge: number | null;
}

interface GameActions {
  setActiveTab: (tab: 'deck' | 'cortex') => void;
  handleStartGame: (name: string) => void;
  handleTutorialDismiss: () => void;
  handleCardRead: (cardId: string) => void;
  handleQuizAnswer: (isCorrect: boolean) => void;
  handleQuizCompleted: (cardId: string) => void;
  handleDismissBadge: () => void;
  handleLogout: () => void;
}

export function useGameState(): GameState & GameActions {
  const [userName, setUserName] = useState<string | null>(() => localStorage.getItem('apernoema_user'));
  const [activeTab, setActiveTab] = useState<'deck' | 'cortex'>('deck');
  const [readCards, setReadCards] = useState<string[]>(() => {
    const saved = localStorage.getItem('apernoema_read');
    return saved ? JSON.parse(saved) : [];
  });
  const [completedCards, setCompletedCards] = useState<string[]>(() => {
    const saved = localStorage.getItem('apernoema_completed');
    return saved ? JSON.parse(saved) : [];
  });
  const [energy, setEnergy] = useState<number>(() => {
    const saved = localStorage.getItem('apernoema_energy');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [level, setLevel] = useState<number>(() => {
    const saved = localStorage.getItem('apernoema_correct');
    const correct = saved ? parseInt(saved, 10) : 0;
    return getLevelIndex(correct) + 1;
  });
  const [disciplineProgress, setDisciplineProgress] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem('apernoema_discipline');
    return saved ? JSON.parse(saved) : {};
  });
  const [totalCorrect, setTotalCorrect] = useState<number>(() => {
    const saved = localStorage.getItem('apernoema_correct');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [characterState, setCharacterState] = useState<CharacterState>('idle');
  const [characterMessage, setCharacterMessage] = useState<string>('');
  const [showTutorial, setShowTutorial] = useState(false);
  const [showLevelUpBadge, setShowLevelUpBadge] = useState<number | null>(null);

  // Welcome message on load
  useEffect(() => {
    if (userName) {
      setCharacterMessage(`¡Hola de nuevo, ${userName}! El córtex está listo para continuar con la asimilación del mazo.`);
    }
  }, [userName]);

  // Persist to localStorage
  useEffect(() => {
    if (userName) localStorage.setItem('apernoema_user', userName);
    else localStorage.removeItem('apernoema_user');
  }, [userName]);

  useEffect(() => { localStorage.setItem('apernoema_read', JSON.stringify(readCards)); }, [readCards]);
  useEffect(() => { localStorage.setItem('apernoema_completed', JSON.stringify(completedCards)); }, [completedCards]);
  useEffect(() => { localStorage.setItem('apernoema_energy', energy.toString()); }, [energy]);
  useEffect(() => { localStorage.setItem('apernoema_discipline', JSON.stringify(disciplineProgress)); }, [disciplineProgress]);

  useEffect(() => {
    localStorage.setItem('apernoema_correct', totalCorrect.toString());
    const calculatedLevel = getLevelIndex(totalCorrect) + 1;
    if (calculatedLevel !== level) {
      setLevel(calculatedLevel);
      setShowLevelUpBadge(calculatedLevel);
      setCharacterState('correct');
      setCharacterMessage(`¡IMPACTO NEURAL! Has ascendido al Nivel ${calculatedLevel}. El potencial sináptico se expande.`);
    }
  }, [totalCorrect, level]);

  const handleStartGame = (name: string) => {
    setUserName(name);
    setEnergy(0);
    setLevel(1);
    setReadCards([]);
    setCompletedCards([]);
    setDisciplineProgress({});
    setTotalCorrect(0);
    setCharacterState('idle');
    setCharacterMessage(`¡Conexión establecida, ${name}! Comencemos analizando el primer nodo del mazo.`);
    if (!localStorage.getItem('apernoema_tutorial_seen')) {
      setShowTutorial(true);
    }
  };

  const handleTutorialDismiss = () => {
    localStorage.setItem('apernoema_tutorial_seen', 'true');
    setShowTutorial(false);
    setShowLevelUpBadge(1);
  };

  const handleCardRead = (cardId: string) => {
    if (!readCards.includes(cardId)) {
      setReadCards(prev => [...prev, cardId]);
      setEnergy(prev => prev + 15);
      setCharacterState('idle');
      setCharacterMessage('Nodo leído. Se ha habilitado el desafío sináptico.');
    }
  };

  const handleQuizAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setTotalCorrect(prev => prev + 1);
      setCharacterState('correct');
      setEnergy(prev => prev + 25);
      setCharacterMessage('¡Excelente deducción! Tu córtex absorbe la sinapsis del nodo.');
    } else {
      setCharacterState('wrong');
      setEnergy(prev => Math.max(0, prev - 5));
      setCharacterMessage('Respuesta inconsistente con los datos. Revisa la esencia y vuelve a intentar.');
      setTimeout(() => { setCharacterState('idle'); }, 3000);
    }
  };

  const handleQuizCompleted = (cardId: string) => {
    if (!completedCards.includes(cardId)) {
      setCompletedCards(prev => [...prev, cardId]);
      const card = weeklyCards.find(c => c.id === cardId);
      if (card) {
        const category = card.categoriaOculta;
        setDisciplineProgress(prev => ({
          ...prev,
          [category]: (prev[category] || 0) + 1
        }));
      }
      setCharacterState('idle');
      setCharacterMessage('Sincronización del nodo completada. ¡Buen trabajo!');
    }
  };

  const handleDismissBadge = () => setShowLevelUpBadge(null);

  const handleLogout = () => {
    localStorage.clear();
    setUserName(null);
    setReadCards([]);
    setCompletedCards([]);
    setEnergy(0);
    setLevel(1);
    setDisciplineProgress({});
    setTotalCorrect(0);
    setCharacterMessage('');
    setCharacterState('idle');
  };

  return {
    userName,
    activeTab,
    readCards,
    completedCards,
    energy,
    level,
    disciplineProgress,
    totalCorrect,
    characterState,
    characterMessage,
    showTutorial,
    showLevelUpBadge,
    setActiveTab,
    handleStartGame,
    handleTutorialDismiss,
    handleCardRead,
    handleQuizAnswer,
    handleQuizCompleted,
    handleDismissBadge,
    handleLogout,
  };
}
