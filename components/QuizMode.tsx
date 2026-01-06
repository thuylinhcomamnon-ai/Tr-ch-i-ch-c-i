
import React, { useState, useEffect } from 'react';
import { ALPHABET } from '../constants';
import { GameResult, QuizQuestion } from '../types';

interface QuizModeProps {
  onFinish: (result: GameResult) => void;
  onBack: () => void;
}

const QuizMode: React.FC<QuizModeProps> = ({ onFinish, onBack }) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  useEffect(() => {
    const newQuestions: QuizQuestion[] = [];
    const shuffled = [...ALPHABET].sort(() => Math.random() - 0.5);
    
    for (let i = 0; i < 5; i++) {
      const item = shuffled[i];
      const type = Math.random() > 0.5 ? 'identify' : 'match';
      const options = [item.letter];
      while (options.length < 3) {
        const rand = ALPHABET[Math.floor(Math.random() * ALPHABET.length)].letter;
        if (!options.includes(rand)) options.push(rand);
      }
      
      newQuestions.push({
        id: i,
        type,
        question: type === 'identify' ? `Đâu là chữ "${item.letter}"?` : `Hình này bắt đầu bằng chữ nào?`,
        correctAnswer: item.letter,
        options: options.sort(() => Math.random() - 0.5),
        illustration: item.illustration
      });
    }
    setQuestions(newQuestions);
  }, []);

  const handleSelect = (option: string) => {
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      let correctCount = 0;
      newAnswers.forEach((ans, idx) => {
        if (ans === questions[idx].correctAnswer) correctCount++;
      });
      onFinish({
        score: correctCount,
        total: questions.length,
        stars: Math.round((correctCount / questions.length) * 3)
      });
    }
  };

  if (questions.length === 0) return null;

  const currentQ = questions[currentIndex];

  return (
    <div className="flex flex-col min-h-[500px]">
      <div className="p-4 bg-lime-400 flex items-center justify-between text-white">
        <button onClick={onBack} className="text-xl font-bold hover:underline">← Thoát</button>
        <h2 className="text-2xl font-bold">Thử Thách Thông Thái</h2>
        <div className="text-xl font-bold">{currentIndex + 1} / {questions.length}</div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-10">
        <div className="text-center">
            <div className="h-4 w-64 bg-gray-200 rounded-full mb-8 overflow-hidden">
                <div 
                    className="h-full bg-lime-400 transition-all duration-300" 
                    style={{ width: `${((currentIndex) / questions.length) * 100}%` }}
                ></div>
            </div>
            <h3 className="text-3xl font-bold text-gray-700 mb-8">{currentQ.question}</h3>
            {currentQ.type === 'match' && (
                <div className="text-9xl mb-8 p-6 bg-lime-50 rounded-3xl inline-block">{currentQ.illustration}</div>
            )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-2xl">
          {currentQ.options.map((opt) => (
            <button
              key={opt}
              onClick={() => handleSelect(opt)}
              className="bg-white border-4 border-lime-400 p-8 rounded-2xl text-5xl font-bold text-lime-600 shadow-lg hover:bg-lime-400 hover:text-white transition-all transform hover:-translate-y-2 active:scale-95"
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuizMode;
