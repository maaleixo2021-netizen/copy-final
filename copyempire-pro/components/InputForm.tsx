
import React from 'react';
import { CopyMode, FormState, TRIGGER_OPTIONS, TONE_OPTIONS, CopyLength } from '../types';

interface InputFormProps {
  mode: CopyMode;
  state: FormState;
  setState: React.Dispatch<React.SetStateAction<FormState>>;
  onSubmit: () => void;
  isLoading: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({ mode, state, setState, onSubmit, isLoading }) => {
  const isAdult = mode === CopyMode.ADULT;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setState(prev => ({ ...prev, [name]: value }));
  };

  const setLength = (len: CopyLength) => {
    setState(prev => ({ ...prev, copyLength: len }));
  };

  const toggleEmoji = () => {
    setState(prev => ({ ...prev, useEmojis: !prev.useEmojis }));
  };

  const inputClasses = `w-full p-5 rounded-2xl border-2 transition-all duration-500 outline-none backdrop-blur-md ${
    isAdult 
      ? 'bg-black/60 border-zinc-800 text-red-50 focus:border-red-600 focus:shadow-[0_0_20px_rgba(220,38,38,0.2)] placeholder:text-zinc-600' 
      : 'bg-white border-slate-200 text-slate-900 focus:border-indigo-600 focus:shadow-xl placeholder:text-slate-300'
  }`;

  const labelClasses = `block text-[11px] font-black mb-3 uppercase tracking-[0.25em] ${
    isAdult ? 'text-red-600/90' : 'text-slate-400'
  }`;

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      {/* Extensão da Máquina */}
      <div>
        <label className={labelClasses}>Extensão da Copy</label>
        <div className={`grid grid-cols-2 gap-2 p-1.5 rounded-2xl border-2 transition-all duration-500 ${isAdult ? 'bg-zinc-900/50 border-zinc-800' : 'bg-slate-50 border-slate-100'}`}>
          <button
            onClick={() => setLength('short')}
            className={`py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
              state.copyLength === 'short'
                ? (isAdult ? 'bg-red-600 text-white shadow-[0_0_20px_rgba(220,38,38,0.4)]' : 'bg-indigo-600 text-white shadow-lg')
                : (isAdult ? 'text-zinc-600 hover:text-red-400' : 'text-slate-400 hover:text-indigo-600')
            }`}
          >
            Curta (Direct Hit)
          </button>
          <button
            onClick={() => setLength('long')}
            className={`py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
              state.copyLength === 'long'
                ? (isAdult ? 'bg-red-600 text-white shadow-[0_0_20px_rgba(220,38,38,0.4)]' : 'bg-indigo-600 text-white shadow-lg')
                : (isAdult ? 'text-zinc-600 hover:text-red-400' : 'text-slate-400 hover:text-indigo-600')
            }`}
          >
            Longa (Imersiva)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="group">
          <label className={labelClasses}>Persona da Modelo</label>
          <input
            name="persona"
            value={state.persona}
            onChange={handleChange}
            placeholder={isAdult ? "Ex: Dudinha Sua Priminha" : "Ex: Consultor Sênior"}
            className={inputClasses}
          />
        </div>
        <div className="group">
          <label className={labelClasses}>Objetivo</label>
          <input
            name="goal"
            value={state.goal}
            onChange={handleChange}
            placeholder={isAdult ? "Ex: Venda de VIP no WhatsApp" : "Ex: Venda de Mentoria"}
            className={inputClasses}
          />
        </div>
      </div>

      <div className="flex items-center justify-between p-4 rounded-2xl border-2 border-dashed border-opacity-30 transition-all duration-500 bg-opacity-5 hover:bg-opacity-10 group cursor-pointer" 
           onClick={toggleEmoji}>
        <div>
          <h4 className={`text-xs font-black uppercase tracking-widest ${isAdult ? 'text-red-400' : 'text-slate-600'}`}>Emojis de Alta Conversão</h4>
          <p className="text-[9px] text-zinc-500 uppercase">Aumente o engajamento visual com ícones dinâmicos</p>
        </div>
        <div className={`w-12 h-6 rounded-full p-1 transition-all duration-500 ${state.useEmojis ? (isAdult ? 'bg-red-600' : 'bg-indigo-600') : 'bg-zinc-700'}`}>
          <div className={`w-4 h-4 bg-white rounded-full transition-transform duration-500 transform ${state.useEmojis ? 'translate-x-6' : 'translate-x-0'}`}></div>
        </div>
      </div>

      <div className="relative">
        <label className={labelClasses}>Ideia Bruta (Dê o contexto)</label>
        <textarea
          name="rawCopy"
          value={state.rawCopy}
          onChange={handleChange}
          rows={6}
          placeholder={isAdult ? "Ex: Hoje minha amiga veio me visitar e lambeu meu czinho..." : "Escreva aqui os pontos principais do seu produto..."}
          className={`${inputClasses} resize-none`}
        />
      </div>

      <button
        onClick={onSubmit}
        disabled={isLoading || !state.rawCopy}
        className={`w-full py-6 rounded-3xl font-black text-xs uppercase tracking-[0.4em] transition-all duration-500 transform active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed relative overflow-hidden group ${
          isAdult 
            ? 'btn-black-heavy text-white' 
            : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-xl shadow-indigo-100'
        }`}
      >
        <span className="relative z-10">{isLoading ? 'Processando Neuro-Copy...' : 'Gerar Copy Destruidora'}</span>
        <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out"></div>
      </button>
    </div>
  );
};
