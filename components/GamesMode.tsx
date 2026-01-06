
import React, { useState, useEffect, useCallback } from 'react';
import { ALPHABET } from '../constants';
import { AlphabetItem } from '../types';

interface GamesModeProps {
  onBack: () => void;
}

const GamesMode: React.FC<GamesModeProps> = ({ onBack }) => {
  const [gameState, setGameState] = useState<'selection' | 'picking' | 'matching'>('selection');
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);
  const [currentChallenge, setCurrentChallenge] = useState<{ target: AlphabetItem; options: string[] } | null>(null);

  const generateChallenge = useCallback(() => {
    const target = ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
    const options = [target.letter];
    while (options.length < 3) {
      const randomLetter = ALPHABET[Math.floor(Math.random() * ALPHABET.length)].letter;
      if (!options.includes(randomLetter)) {
        options.push(randomLetter);
      }
    }
    setCurrentChallenge({
      target,
      options: options.sort(() => Math.random() - 0.5)
    });
  }, []);

  const handleChoice = (letter: string) => {
    if (letter === currentChallenge?.target.letter) {
      setScore(s => s + 1);
      setFeedback({ msg: 'Giỏi quá! Chính xác rồi!', type: 'success' });
      setTimeout(() => {
        setFeedback(null);
        generateChallenge();
      }, 1500);
    } else {
      setFeedback({ msg: 'Con thử lại nhé!', type: 'error' });
      setTimeout(() => setFeedback(null), 1000);
    }
  };

  useEffect(() => {
    if (gameState !== 'selection') {
      generateChallenge();
    }
  }, [gameState, generateChallenge]);

  if (gameState === 'selection') {
    return (
      <div className="flex flex-col min-h-[500px]">
        <div className="p-4 bg-sky-400 flex items-center justify-between text-white">
          <button onClick={onBack} className="text-xl font-bold hover:underline">← Quay lại</button>
          <h2 className="text-2xl font-bold">Trò Chơi Vui Nhộn</h2>
          <div className="w-20"></div>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-6">
          <button 
            onClick={() => setGameState('picking')}
            className="w-full max-w-md bg-white border-4 border-sky-400 p-8 rounded-3xl shadow-xl flex items-center space-x-6 hover:bg-sky-50 transition-colors"
          >
            <span className="text-6xl">🔍</span>
            <div className="text-left">
              <h3 className="text-2xl font-bold text-sky-600">Chọn chữ cái đúng</h3>
              <p className="text-gray-500">Tìm chữ cái bắt đầu cho hình ảnh</p>
            </div>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-[500px] relative">
      <div className="p-4 bg-sky-400 flex items-center justify-between text-white">
        <button onClick={() => setGameState('selection')} className="text-xl font-bold hover:underline">← Đổi trò chơi</button>
        <div className="text-xl font-bold">Điểm: {score}</div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-12">
        {currentChallenge && (
          <div className="text-center space-y-8 pop-in">
            <div className="text-9xl mb-4 p-8 bg-sky-50 rounded-full inline-block border-4 border-dashed border-sky-200">
              {currentChallenge.target.illustration}
            </div>
            <p className="text-3xl font-bold text-gray-700 italic">Đây là gì nhỉ?</p>
            
            <div className="flex justify-center gap-6">
              {currentChallenge.options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleChoice(opt)}
                  className="w-24 h-24 bg-white border-4 border-sky-400 rounded-2xl text-4xl font-bold text-sky-600 shadow-lg hover:bg-sky-400 hover:text-white transform hover:scale-110 active:scale-90 transition-all"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {feedback && (
        <div className={`absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50 pop-in`}>
          <div className={`p-10 rounded-3xl shadow-2xl text-center transform scale-125 ${feedback.type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}>
            <div className="text-7xl mb-4">{feedback.type === 'success' ? '🌟' : '💡'}</div>
            <div className="text-3xl font-bold text-white">{feedback.msg}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GamesMode;
