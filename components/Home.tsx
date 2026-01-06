
import React from 'react';
import { View } from '../types';

interface HomeProps {
  onNavigate: (view: View) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const menus = [
    { id: 'learn', title: 'Học chữ cái', icon: '📚', color: 'bg-orange-400', hover: 'hover:bg-orange-500' },
    { id: 'games', title: 'Trò chơi', icon: '🎮', color: 'bg-sky-400', hover: 'hover:bg-sky-500' },
    { id: 'quiz', title: 'Bài tập', icon: '📝', color: 'bg-lime-400', hover: 'hover:bg-lime-500' },
    { id: 'results', title: 'Thành tích', icon: '🏆', color: 'bg-pink-400', hover: 'hover:bg-pink-500' },
  ];

  return (
    <div className="p-8 text-center">
      <h1 className="text-5xl font-bold text-green-600 mb-2 bouncy">Bé Vui Học Chữ Cái</h1>
      <p className="text-xl text-gray-600 mb-10">Cùng bé khám phá thế giới chữ cái Việt Nam!</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {menus.map((menu) => (
          <button
            key={menu.id}
            onClick={() => onNavigate(menu.id as View)}
            className={`${menu.color} ${menu.hover} p-8 rounded-2xl shadow-lg transform transition-all hover:scale-105 active:scale-95 flex items-center justify-between group`}
          >
            <div className="text-6xl group-hover:rotate-12 transition-transform">{menu.icon}</div>
            <span className="text-3xl font-bold text-white">{menu.title}</span>
          </button>
        ))}
      </div>

      <div className="mt-12 flex justify-center space-x-4">
        <div className="w-16 h-16 bg-red-200 rounded-full flex items-center justify-center text-3xl">👧</div>
        <div className="w-16 h-16 bg-blue-200 rounded-full flex items-center justify-center text-3xl">👦</div>
        <div className="w-16 h-16 bg-yellow-200 rounded-full flex items-center justify-center text-3xl">🎈</div>
      </div>
    </div>
  );
};

export default Home;
