
import React, { useState, useCallback } from 'react';
import { View, GameResult } from './types';
import Home from './components/Home';
import LearnMode from './components/LearnMode';
import GamesMode from './components/GamesMode';
import QuizMode from './components/QuizMode';
import ResultsMode from './components/ResultsMode';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('home');
  const [quizResult, setQuizResult] = useState<GameResult | null>(null);

  const navigateTo = (view: View) => {
    setCurrentView(view);
  };

  const handleQuizFinish = (result: GameResult) => {
    setQuizResult(result);
    setCurrentView('results');
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home onNavigate={navigateTo} />;
      case 'learn':
        return <LearnMode onBack={() => navigateTo('home')} />;
      case 'games':
        return <GamesMode onBack={() => navigateTo('home')} />;
      case 'quiz':
        return <QuizMode onFinish={handleQuizFinish} onBack={() => navigateTo('home')} />;
      case 'results':
        return <ResultsMode result={quizResult} onHome={() => navigateTo('home')} onRetry={() => navigateTo('quiz')} />;
      default:
        return <Home onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-green-50 to-blue-50">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden border-8 border-white">
        {renderView()}
      </div>
      <footer className="mt-8 text-gray-500 text-sm font-medium">
        © 2024 Bé Vui Học Chữ Cái - Ứng dụng Giáo dục Mầm non
      </footer>
    </div>
  );
};

export default App;
