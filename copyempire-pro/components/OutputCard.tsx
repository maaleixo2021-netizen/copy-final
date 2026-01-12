
import React, { useState } from 'react';
import { CopyMode, CopyOutput } from '../types';

interface OutputCardProps {
  mode: CopyMode;
  output: CopyOutput;
  onSave?: (output: CopyOutput) => void;
}

export const OutputCard: React.FC<OutputCardProps> = ({ mode, output, onSave }) => {
  const isAdult = mode === CopyMode.ADULT;
  const [copied, setCopied] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const hasHeadline = output.headline && output.headline.trim().length > 0;

  const copyToClipboard = () => {
    const text = hasHeadline 
      ? `${output.headline}\n\n${output.body}\n\n${output.cta}`
      : `${output.body}\n\n${output.cta}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = () => {
    if (onSave) {
      onSave(output);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2000);
    }
  };

  return (
    <div className={`relative p-8 md:p-16 rounded-[3rem] transition-all duration-1000 float-anim overflow-hidden ${
      isAdult ? 'glass-pro text-red-50 adult-glow' : 'glass-standard text-slate-900 shadow-2xl'
    }`}>
      <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
        <div className={`text-9xl font-black ${isAdult ? 'text-red-600' : 'text-indigo-600'}`}>PRO</div>
      </div>

      <div className="max-w-3xl mx-auto space-y-16 relative z-10">
        <div className="flex flex-wrap justify-between items-center gap-4">
           <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${isAdult ? 'bg-red-600/20 text-red-500' : 'bg-indigo-50 text-indigo-600'}`}>
             Neural Output v4.0 {!hasHeadline && '• Direct Hit'}
           </span>
           <div className="flex items-center gap-3">
             <button 
               onClick={handleSave}
               className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest transition-all ${
                 isAdult ? 'bg-red-600/10 text-red-400 hover:bg-red-600 hover:text-white' : 'bg-slate-100 text-slate-600 hover:bg-indigo-600 hover:text-white'
               }`}
             >
               {isSaved ? 'Salvo!' : 'Salvar na Biblioteca'}
             </button>
             <button 
               onClick={copyToClipboard}
               className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest transition-all ${
                 isAdult ? 'hover:bg-red-600/20 text-zinc-500 hover:text-red-400' : 'hover:bg-indigo-50 text-slate-400 hover:text-indigo-600'
               }`}
             >
               {copied ? 'Copiado!' : 'Copiar Copy'}
             </button>
           </div>
        </div>

        {hasHeadline && (
          <section className="animate-in fade-in slide-in-from-top duration-700">
            <label className={`block text-[9px] font-black uppercase tracking-[0.3em] mb-6 ${isAdult ? 'text-red-600' : 'text-indigo-600 opacity-60'}`}>
              Headline Matadora
            </label>
            <h2 className={`text-3xl md:text-5xl font-headline font-black leading-tight ${isAdult ? 'glitch-text text-white' : 'text-slate-900'}`}>
              {output.headline}
            </h2>
          </section>
        )}

        <section className={`animate-in fade-in slide-in-from-bottom duration-1000 ${hasHeadline ? 'delay-200' : ''}`}>
          <label className={`block text-[9px] font-black uppercase tracking-[0.3em] mb-6 ${isAdult ? 'text-red-600' : 'text-indigo-600 opacity-60'}`}>
            Corpo Persuasivo
          </label>
          <div className={`text-base md:text-lg leading-relaxed whitespace-pre-wrap ${isAdult ? 'text-zinc-300 font-medium' : 'text-slate-600 font-medium'}`}>
            {output.body}
          </div>
        </section>

        <section className="pt-4 animate-in fade-in slide-in-from-bottom duration-1000 delay-300">
          <button className={`w-full py-6 rounded-3xl font-black text-xl md:text-2xl uppercase tracking-[0.4em] transition-all transform hover:scale-[1.02] active:scale-95 ${
            isAdult 
              ? 'bg-red-600 text-white hover:bg-red-700 shadow-[0_15px_50px_rgba(220,38,38,0.5)]' 
              : 'bg-slate-900 text-white hover:bg-black shadow-2xl'
          }`}>
            {output.cta}
          </button>
        </section>

        <section className={`p-10 rounded-[3rem] animate-in fade-in slide-in-from-bottom duration-1000 delay-500 ${isAdult ? 'bg-black/40' : 'bg-indigo-50/50'}`}>
          <label className={`block text-[9px] font-black uppercase tracking-[0.3em] mb-4 ${isAdult ? 'text-red-500' : 'text-indigo-600'}`}>
            Análise Psicológica
          </label>
          <p className={`text-xs md:text-sm italic leading-relaxed opacity-80 ${isAdult ? 'text-zinc-400' : 'text-slate-500 font-medium'}`}>
            {output.analysis}
          </p>
        </section>
      </div>
    </div>
  );
};
