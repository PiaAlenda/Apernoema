import { useGameState } from './hooks/useGameState';
import { Onboarding } from './pages/Onboarding';
import { Dashboard } from './pages/Dashboard';
import { TutorialModal } from './components/TutorialModal';

function App() {
  const {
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
  } = useGameState();

  if (!userName) {
    return <Onboarding onStart={handleStartGame} />;
  }

  return (
    <>
      <Dashboard
        userName={userName}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        completedCards={completedCards}
        readCards={readCards}
        onCardRead={handleCardRead}
        energy={energy}
        level={level}
        disciplineProgress={disciplineProgress}
        characterState={characterState}
        characterMessage={characterMessage}
        totalCorrect={totalCorrect}
        onAnswer={handleQuizAnswer}
        onQuizCompleted={handleQuizCompleted}
        onLogout={handleLogout}
        showLevelUpBadge={showLevelUpBadge}
        onDismissBadge={handleDismissBadge}
      />
      {showTutorial && <TutorialModal onDismiss={handleTutorialDismiss} />}
    </>
  );
}

export default App;
