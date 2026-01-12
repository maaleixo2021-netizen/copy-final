
import React from 'react';
import { CopyMode } from '../types';

interface LoaderProps {
  mode: CopyMode;
}

export const Loader: React.FC<LoaderProps> = ({ mode }) => {
  const isAdult = mode === CopyMode.ADULT;

  if (isAdult) {
    return (
      <div className="flex flex-col items-center justify-center p-12 space-y-6">
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 border-4 border-red-600/30 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-t-red-600 rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 bg-red-600 rounded-sm animate-ping"></div>
          </div>
        </div>
        <p className="text-red-500 font-bold glitch-text uppercase tracking-widest text-sm">
          Acessando instintos...
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center p-12 space-y-6">
      <div className="flex space-x-2">
        <div className="w-4 h-4 bg-indigo-600 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
        <div className="w-4 h-4 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
        <div className="w-4 h-4 bg-indigo-400 rounded-full animate-bounce"></div>
      </div>
      <p className="text-slate-600 font-medium italic">
        Refinando a persuasão...
      </p>
    </div>
  );
};
