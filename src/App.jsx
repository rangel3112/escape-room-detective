import { useState, useEffect } from 'react';
import Home from './pages/Home.jsx';
import LevelSelect from './pages/LevelSelect.jsx';
import Game from './pages/Game.jsx';
import Result from './pages/Result.jsx';
import { books } from './data/books.js';
import { useProgress } from './hooks/useProgress.js';
import ProfilePrompt from './components/ProfilePrompt.jsx';
import Intro from './pages/Intro.jsx';


function speakText(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'es-ES';
  window.speechSynthesis.speak(utterance);
}

function playSuccessSound() {
  if (!window.AudioContext && !window.webkitAudioContext) return;
  const AudioConstructor = window.AudioContext || window.webkitAudioContext;
  const audioCtx = new AudioConstructor();
  const oscillator = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  oscillator.connect(gain);
  gain.connect(audioCtx.destination);
  oscillator.type = 'triangle';
  oscillator.frequency.value = 880;
  gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  oscillator.start(audioCtx.currentTime);
  oscillator.stop(audioCtx.currentTime + 0.12);
}

function App() {
  const [page, setPage] = useState('home');
  const [selectedBookId, setSelectedBookId] = useState(null);
  const [selectedLevelId, setSelectedLevelId] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [lastResult, setLastResult] = useState(null);
  const [timerKey, setTimerKey] = useState(0);
  const [rewardSummary, setRewardSummary] = useState(null);
  const [levelStartTime, setLevelStartTime] = useState(null);
  const progress = useProgress();

  const successMessages = [
    '¡Excelente detective! Has encontrado una nueva pista.',
    '¡Muy bien! Estás cada vez más cerca del Manuscrito del Conocimiento.',
    '¡Increíble trabajo! Has superado esta prueba.',
    '¡Gran observación! Tu capacidad de análisis está mejorando.',
    '¡Pista encontrada! Continúa investigando.',
    '¡Perfecto! Has desbloqueado una nueva evidencia.',
    '¡Buen trabajo detective! Sigamos avanzando.',
    '¡Fantástico! Has recuperado información valiosa.',
  ];

  const pageRewardMessages = [
    '¡Página recuperada!',
    'Has rescatado una página perdida del Manuscrito del Conocimiento.',
  ];

  const inspirationalMessages = [
    'Cada página leída es una puerta abierta al conocimiento.',
    'Los grandes detectives nunca dejan de aprender.',
    'Leer es descubrir mundos ocultos.',
    'Cada desafío superado te convierte en un mejor investigador.',
    'Hoy recuperaste un libro, mañana podrás descubrir un universo entero.',
    'Tu curiosidad es tu mejor herramienta.',
  ];

  const getRandomItem = (items) => items[Math.floor(Math.random() * items.length)];

  const getLevelDifficulty = (level) => {
    const key = (level?.name || '').toLowerCase();
    if (key.includes('liter')) return 'Fácil';
    if (key.includes('infer')) return 'Medio';
    if (key.includes('crit')) return 'Difícil';
    return 'Fácil';
  };

  const getLevelXP = (level) => {
    const difficulty = getLevelDifficulty(level);
    if (difficulty === 'Fácil') return 50;
    if (difficulty === 'Medio') return 75;
    if (difficulty === 'Difícil') return 100;
    return 50;
  };

  const getLevelCompletionMessage = (level) => {
    const difficulty = getLevelDifficulty(level);
    if (difficulty === 'Fácil') {
      return '¡Felicitaciones Detective!\n\nHas superado el nivel Fácil.\n\nHas recuperado una parte importante de la historia.\n\n+50 XP';
    }
    if (difficulty === 'Medio') {
      return '¡Excelente trabajo Detective!\n\nTu capacidad de comprensión está creciendo.\n\nHas recuperado una nueva pista del Manuscrito.\n\n+75 XP';
    }
    if (difficulty === 'Difícil') {
      return '¡Impresionante!\n\nHas resuelto uno de los desafíos más complejos.\n\nTu entrenamiento como detective está dando resultados.\n\n+100 XP';
    }
    return '¡Excelente trabajo Detective! Has recuperado información valiosa.';
  };

  const getNextBookIdToContinue = () => {
    const nextBook = books.find((book) => {
      const isCompleted = progress.isBookCompleted(book.id);
      return !isCompleted;
    });
    return nextBook?.id || books[0]?.id || null;
  };

  const isBookFullyCompleted = (bookId) => {
    const book = books.find((item) => item.id === bookId);
    if (!book) return false;
    return book.levels.every((level) => progress.isLevelCompleted(bookId, level.id));
  };

  useEffect(() => {
    const profile = progress.getProfile();
    if (!profile || !profile.detectiveName) {
      setPage('setup');
    } else {
      progress.updateLastLogin();
    }
  }, []);

  const selectedBook = books.find((book) => book.id === selectedBookId);
  const selectedLevel = selectedBook?.levels.find((level) => level.id === selectedLevelId);

  const resetGameState = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowFeedback(false);
    setLastResult(null);
    setRewardSummary(null);
    setTimerKey((prev) => prev + 1);
  };

  const handleBookSelect = (bookId) => {
    setSelectedBookId(bookId);
    setPage('levels');
  };

  const handleContinueAdventure = () => {
    const nextBookId = getNextBookIdToContinue();
    if (nextBookId) {
      setSelectedBookId(nextBookId);
      setPage('levels');
    }
  };

  const handleLevelSelect = (levelId) => {
    setSelectedLevelId(levelId);
    setLevelStartTime(Date.now());
    resetGameState();
    setPage('game');
  };

  const handleBackToHome = () => {
    setPage('home');
    setSelectedBookId(null);
    setSelectedLevelId(null);
    resetGameState();
  };

  const handleBackToLevels = () => {
    setPage('levels');
    resetGameState();
  };

  const handleAnswer = (isCorrect, explanation) => {
    const message = isCorrect
      ? getRandomItem(successMessages)
      : 'No te preocupes, analiza la siguiente pista y sigue investigando.';

    if (isCorrect) {
      setScore((currentScore) => currentScore + 10);
      playSuccessSound();
    }

    setLastResult({ correct: isCorrect, explanation, message });
    setShowFeedback(true);
    speakText(isCorrect ? 'Respuesta correcta' : 'Respuesta incorrecta');
  };

  const handleTimeExpire = () => {
    if (!selectedLevel) return;
    const explanation = selectedLevel.questions[currentQuestion].explanation;
    setLastResult({ correct: false, explanation, message: 'El tiempo se acabó. Respira hondo y sigue investigando.' });
    setShowFeedback(true);
    speakText('Se acabó el tiempo');
  };

  const handleNextQuestion = () => {
    if (!selectedLevel) return;
    const nextIndex = currentQuestion + 1;
    if (nextIndex >= selectedLevel.questions.length) {
      handleFinishLevel();
      setPage('result');
      return;
    }
    setCurrentQuestion(nextIndex);
    setShowFeedback(false);
    setLastResult(null);
    setTimerKey((prev) => prev + 1);
  };

  const handleRepeatLevel = () => {
    resetGameState();
    setLevelStartTime(Date.now());
    setPage('game');
  };

  const handleNextLevel = () => {
    if (!selectedBook) return;
    const currentLevelIndex = selectedBook.levels.findIndex((level) => level.id === selectedLevelId);
    if (currentLevelIndex < selectedBook.levels.length - 1) {
      const nextLevel = selectedBook.levels[currentLevelIndex + 1];
      setSelectedLevelId(nextLevel.id);
      setLevelStartTime(Date.now());
      resetGameState();
      setPage('game');
    }
  };

  const getNextLevel = () => {
    if (!selectedBook) return null;
    const currentLevelIndex = selectedBook.levels.findIndex((level) => level.id === selectedLevelId);
    if (currentLevelIndex < selectedBook.levels.length - 1) {
      return selectedBook.levels[currentLevelIndex + 1];
    }
    return null;
  };

  const hasNextLevel = () => {
    return getNextLevel() !== null;
  };

  const handleFinishLevel = () => {
    if (selectedBook && selectedLevel) {
      const totalScore = selectedLevel.questions.length * 10;
      const difficultyXP = getLevelXP(selectedLevel);
      const xpGain = difficultyXP + (score === totalScore ? 20 : 0);

      const wasLevelAlreadyCompleted = progress.isLevelCompleted(selectedBook.id, selectedLevel.id);
      progress.saveProgress(selectedBook.id, selectedLevel.id, score);
      progress.addXP(xpGain);

      let updatedProfile = progress.getProfile();
      if (!wasLevelAlreadyCompleted) {
        updatedProfile = progress.addRecoveredPage();
      }

      if (updatedProfile.recoveredPages === 1) {
        progress.addBadge('Primer Caso Resuelto');
      }

      const finishedBook = isBookFullyCompleted(selectedBook.id);
      if (finishedBook && !progress.isBookCompleted(selectedBook.id)) {
        progress.completeBook(selectedBook.id);
        progress.addBadge('Libro completado');
      }

      setRewardSummary({
        xpGain,
        recoveredPages: updatedProfile.recoveredPages,
        totalPages: books.reduce((acc, book) => acc + book.levels.length, 0),
        bookCompleted: progress.isBookCompleted(selectedBook.id),
        levelDifficulty: getLevelDifficulty(selectedLevel),
        levelMessage: getLevelCompletionMessage(selectedLevel),
        inspirationalMessage: getRandomItem(inspirationalMessages),
        timeSpent: levelStartTime ? Date.now() - levelStartTime : 0,
        isPerfect: score === totalScore,
      });
    }
  };

  const handleCreateProfile = (name) => {
    progress.createProfile(name);
    setPage('intro');
  };

  const handleAcceptMission = () => {
    setPage('home');
  };

  return (
    <div className="app-container">
      {page === 'setup' && <ProfilePrompt onCreate={handleCreateProfile} />}
      {page === 'intro' && <Intro onAccept={handleAcceptMission} />}
      {page === 'home' && (
        <Home
          books={books}
          onBookSelect={handleBookSelect}
          onContinue={handleContinueAdventure}
          progress={progress}
        />
      )}

      {page === 'levels' && selectedBook && (
        <LevelSelect 
          book={selectedBook} 
          onSelectLevel={handleLevelSelect} 
          onBack={handleBackToHome} 
          progress={progress}
        />
      )}

      {page === 'game' && selectedBook && selectedLevel && (
        <Game
          book={selectedBook}
          level={selectedLevel}
          score={score}
          currentQuestion={currentQuestion}
          timerKey={timerKey}
          showFeedback={showFeedback}
          lastResult={lastResult}
          onAnswer={handleAnswer}
          onTimeExpire={handleTimeExpire}
          onNext={handleNextQuestion}
          onBack={handleBackToLevels}
        />
      )}

      {page === 'result' && selectedBook && selectedLevel && (
        <Result
          book={selectedBook}
          level={selectedLevel}
          score={score}
          hasNextLevel={hasNextLevel()}
          onNextLevel={handleNextLevel}
          onRepeat={handleRepeatLevel}
          onSelectAnotherBook={handleBackToHome}
          rewardSummary={rewardSummary}
        />
      )}
    </div>
  );
}

export default App;
