
import React from 'react';
import { KanjiData } from '../types';

interface KanjiCardProps {
  kanji: KanjiData;
  onSelect: (kanji: KanjiData) => void;
  isActive: boolean;
}

const KanjiCard: React.FC<KanjiCardProps> = ({ kanji, onSelect, isActive }) => {
  return (
    <button
      onClick={() => onSelect(kanji)}
      className={`relative p-6 rounded-2xl transition-all duration-300 text-left border flex flex-col items-center gap-3 w-40 h-52 shrink-0 ${
        isActive 
          ? 'bg-blue-600/20 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.3)]' 
          : 'bg-white/5 border-white/10 hover:bg-white/10'
      }`}
    >
      <div className="text-5xl font-kanji font-bold text-white mb-1">
        {kanji.kanji}
      </div>
      <div className="text-center">
        <div className="text-sm font-semibold text-blue-400 mb-0.5 truncate w-full">
          {kanji.meaning}
        </div>
        <div className="text-[10px] text-white/60 uppercase tracking-widest font-bold">
          {kanji.jlpt_level}
        </div>
      </div>
      
      <div className="mt-auto flex gap-1">
        <div className="w-1 h-1 rounded-full bg-blue-500"></div>
        <div className="w-1 h-1 rounded-full bg-blue-500/50"></div>
        <div className="w-1 h-1 rounded-full bg-blue-500/20"></div>
      </div>
    </button>
  );
};

export default KanjiCard;
