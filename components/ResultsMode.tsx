
import React from 'react';
import { GameResult } from '../types';

interface ResultsModeProps {
  result: GameResult | null;
  onHome: () => void;
  onRetry: () => void;
}

const ResultsMode: React.FC<ResultsModeProps> = ({ result, onHome, onRetry }) => {
  if (!result) return null;

  const getMessage = () => {
    if (result.score === result.total) return 'Tuyệt vời! Con là thiên tài chữ cái!';
    if (result.score >= result.total / 2) return 'Rất tốt! Cố gắng thêm chút nữa nhé!';
    return 'Cố gắng lên nào, bé yêu sẽ làm được!';
  };

  return (
    <div className="p-12 text-center flex flex-col items-center space-y-8 pop-in">
      <h2 className="text-5xl font-bold text-pink-500">Kết Quả Của Bé</h2>
      
      <div className="flex space-x-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className={`text-7xl transition-opacity duration-1000 ${i < result.stars ? 'opacity-100' : 'opacity-20'}`}>
            ⭐
          </div>
        ))}
      </div>

      <div className="bg-pink-50 p-10 rounded-3xl border-4 border-dashed border-pink-200">
        <div className="text-8xl font-black text-pink-600 mb-4">{result.score} / {result.total}</div>
        <div className="text-2xl font-bold text-gray-600">{getMessage()}</div>
      </div>

      <div className="flex space-x-6 w-full max-w-md">
        <button
          onClick={onRetry}
          className="flex-1 bg-white border-4 border-pink-400 text-pink-500 py-4 rounded-2xl text-2xl font-bold hover:bg-pink-50 transition-colors shadow-lg"
        >
          Làm lại 🔄
        </button>
        <button
          onClick={onHome}
          className="flex-1 bg-pink-400 text-white py-4 rounded-2xl text-2xl font-bold hover:bg-pink-500 transition-colors shadow-lg"
        >
          Về trang chủ 🏠
        </button>
      </div>

      <div className="pt-8 text-6xl">
        🎉 🎈 🎊
      </div>
    </div>
  );
};

export default ResultsMode;
