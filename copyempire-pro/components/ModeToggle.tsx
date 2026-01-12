
import React from 'react';
import { CopyMode } from '../types';

interface ModeToggleProps {
  mode: CopyMode;
  onToggle: (mode: CopyMode) => void;
}

export const ModeToggle: React.FC<ModeToggleProps> = ({ mode, onToggle }) => {
  const isAdult = mode === CopyMode.ADULT;

  return (
    <div className="flex items-center justify-center space-x-6 mb-16 relative z-10">
      <button
        onClick={() => onToggle(CopyMode.STANDARD)}
        className={`group px-8 py-3 rounded-full transition-all duration-500 border-2 font-bold flex items-center gap-3 ${
          !isAdult 
            ? 'bg-indigo-600 border-indigo-600 text-white shadow-[0_10px_30px_rgba(79,70,229,0.4)] scale-110' 
            : 'bg-transparent border-slate-700/30 text-slate-500 hover:text-slate-300 hover:border-slate-500'
        }`}
      >
        <div className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ${!isAdult ? 'bg-white animate-pulse' : 'bg-slate-700'}`}></div>
        <span className="tracking-widest text-xs uppercase">STANDARD</span>
      </button>

      <div className={`w-16 h-[1px] transition-colors duration-700 ${isAdult ? 'bg-red-900/50' : 'bg-slate-300'}`}></div>

      <button
        onClick={() => onToggle(CopyMode.ADULT)}
        className={`group px-8 py-3 rounded-full transition-all duration-500 border-2 font-bold flex items-center gap-3 ${
          isAdult 
            ? 'bg-red-600 border-red-600 text-white shadow-[0_0_40px_rgba(220,38,38,0.7)] scale-110' 
            : 'bg-transparent border-slate-700/30 text-slate-500 hover:text-red-500 hover:border-red-900/50'
        }`}
      >
        <div className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ${isAdult ? 'bg-white animate-pulse' : 'bg-slate-700'}`}></div>
        <span className="tracking-widest text-xs uppercase">UNFILTERED PRO</span>
      </button>
    </div>
  );
};
