
import React, { useState, useEffect } from 'react';
import { ALPHABET } from '../constants';
import { speakVietnamese } from '../audioUtils';

interface LearnModeProps {
  onBack: () => void;
}

const LearnMode: React.FC<LearnModeProps> = ({ onBack }) => {
  const [index, setIndex] = useState(0);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const current = ALPHABET[index];

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % ALPHABET.length);
    setIsLoadingAudio(false);
    setIsSpeaking(false);
  };
  
  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + ALPHABET.length) % ALPHABET.length);
    setIsLoadingAudio(false);
    setIsSpeaking(false);
  };

  const playSound = async (text: string) => {
    if (isLoadingAudio || isSpeaking) return;
    setIsLoadingAudio(true);
    setIsSpeaking(true);
    await speakVietnamese(text);
    setIsLoadingAudio(false);
    // Giả lập thời gian nói để giữ hiệu ứng animation
    setTimeout(() => setIsSpeaking(false), 1500);
  };

  // Tự động đọc khi chuyển chữ cái mới
  useEffect(() => {
    playSound(current.letter);
  }, [index]);

  return (
    <div className="flex flex-col min-h-[500px]">
      <div className="p-4 bg-orange-400 flex items-center justify-between text-white shadow-md">
        <button onClick={onBack} className="text-xl font-bold hover:bg-orange-500 px-4 py-1 rounded-full transition-colors">← Quay lại</button>
        <h2 className="text-2xl font-bold tracking-wide">Cô Giáo Dạy Chữ</h2>
        <div className="w-24"></div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-8 pop-in bg-white">
        <div className="relative">
          <div 
            onClick={() => playSound(current.letter)}
            className={`${current.color} w-64 h-64 rounded-full flex items-center justify-center text-[120px] font-bold text-white shadow-2xl cursor-pointer transform transition-all 
            ${isSpeaking ? 'scale-110 ring-8 ring-orange-200 animate-pulse' : 'hover:scale-105'}
            relative z-10`}
          >
            {current.letter}
          </div>
          
          {/* Hiệu ứng sóng âm khi đang nói */}
          {isSpeaking && (
            <div className="absolute inset-0 rounded-full bg-orange-200 animate-ping opacity-75 -z-0"></div>
          )}
          
          {isLoadingAudio && (
             <div className="absolute -top-4 -right-4 bg-white rounded-full p-3 shadow-xl z-20 animate-bounce border-2 border-orange-400">
                <span className="text-2xl">👩‍🏫</span>
             </div>
          )}
        </div>
        
        <div className="flex flex-col items-center space-y-4">
            <div 
              className={`text-[120px] mb-2 cursor-pointer transition-transform duration-300 ${isSpeaking ? 'rotate-6 scale-110' : 'hover:scale-110'}`} 
              onClick={() => playSound(current.word)}
            >
                {current.illustration}
            </div>
            <div className="text-6xl font-black text-gray-800 uppercase tracking-widest drop-shadow-sm">{current.word}</div>
            
            <button 
                disabled={isLoadingAudio || isSpeaking}
                onClick={() => playSound(current.word)}
                className={`mt-4 flex items-center space-x-3 px-8 py-3 rounded-full shadow-lg transition-all transform active:scale-95
                  ${isSpeaking ? 'bg-gray-200 text-gray-400' : 'bg-gradient-to-r from-orange-400 to-red-400 text-white hover:from-orange-500 hover:to-red-500'}`}
            >
                <span className="text-2xl">{isSpeaking ? '👂' : '🔊'}</span>
                <span className="font-bold text-xl">{isSpeaking ? 'Đang lắng nghe...' : 'Nghe giọng cô giáo'}</span>
            </button>
        </div>
      </div>

      <div className="p-6 bg-orange-50 flex justify-between items-center border-t-4 border-orange-100">
        <button 
          onClick={handlePrev}
          className="bg-white border-4 border-orange-400 text-orange-400 px-10 py-4 rounded-2xl font-black text-2xl hover:bg-orange-400 hover:text-white transition-all shadow-xl active:translate-y-1"
        >
          Trước
        </button>
        <div className="text-2xl font-black text-orange-300 bg-white px-6 py-2 rounded-full border-2 border-orange-100">
          {index + 1} / {ALPHABET.length}
        </div>
        <button 
          onClick={handleNext}
          className="bg-orange-400 text-white px-10 py-4 rounded-2xl font-black text-2xl hover:bg-orange-500 transition-all shadow-xl active:translate-y-1 border-b-8 border-orange-600"
        >
          Tiếp theo
        </button>
      </div>
    </div>
  );
};

export default LearnMode;
