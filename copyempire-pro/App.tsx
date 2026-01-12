
import React, { useState, useCallback, useEffect } from 'react';
import { CopyMode, FormState, CopyOutput, SavedCopy } from './types';
import { ModeToggle } from './components/ModeToggle';
import { InputForm } from './components/InputForm';
import { OutputCard } from './components/OutputCard';
import { Loader } from './components/Loader';
import { generateCopy } from './services/geminiService';

const App: React.FC = () => {
  const [mode, setMode] = useState<CopyMode>(CopyMode.STANDARD);
  const [isFlashing, setIsFlashing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [output, setOutput] = useState<CopyOutput | null>(null);
  const [savedLibrary, setSavedLibrary] = useState<SavedCopy[]>([]);
  
  const [formState, setFormState] = useState<FormState>({
    persona: '',
    goal: '',
    tone: 'Autoritário',
    triggers: ['Curiosidade', 'Desejo Primário'],
    rawCopy: '',
    useEmojis: true,
    copyLength: 'long'
  });

  useEffect(() => {
    const stored = localStorage.getItem('copy_empire_v4_library');
    if (stored) setSavedLibrary(JSON.parse(stored));
  }, []);

  const handleSaveToLibrary = (copy: CopyOutput) => {
    const newEntry: SavedCopy = {
      ...copy,
      id: Math.random().toString(36).substring(2, 11),
      date: new Date().toLocaleString('pt-BR'),
      mode,
      length: formState.copyLength
    };
    const updated = [newEntry, ...savedLibrary].slice(0, 50); // Mantém as últimas 50
    setSavedLibrary(updated);
    localStorage.setItem('copy_empire_v4_library', JSON.stringify(updated));
  };

  const deleteFromLibrary = (id: string) => {
    const updated = savedLibrary.filter(item => item.id !== id);
    setSavedLibrary(updated);
    localStorage.setItem('copy_empire_v4_library', JSON.stringify(updated));
  };

  const handleModeChange = (newMode: CopyMode) => {
    if (newMode !== mode) {
      setIsFlashing(true);
      setTimeout(() => setMode(newMode), 300);
      setTimeout(() => setIsFlashing(false), 600);
    }
  };

  const handleSubmit = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await generateCopy(formState, mode);
      setOutput(result);
      setTimeout(() => {
        document.getElementById('result-area')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 200);
    } catch (err: any) {
      setError(err.message || 'Falha na conexão neural.');
    } finally {
      setIsLoading(false);
    }
  }, [formState, mode]);

  const isAdult = mode === CopyMode.ADULT;

  return (
    <div className={`min-h-screen mode-transition relative pb-40 ${
      isAdult ? 'pro-bg-animate text-red-50' : 'bg-[#fcfdfe] text-slate-900'
    }`}>
      <div className={`flash-overlay ${isFlashing ? 'flash-active' : ''}`}></div>

      {!isAdult && (
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-100/40 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-100/40 rounded-full blur-[120px]"></div>
        </div>
      )}

      <header className="pt-24 pb-16 px-6 text-center relative z-10">
        <div className="inline-block mb-4">
          <div className={`text-4xl md:text-8xl font-black font-headline tracking-tighter transition-all duration-700 ${
            isAdult ? 'glitch-text text-red-600' : 'text-slate-900'
          }`}>
            CopyEmpire<span className={isAdult ? 'text-white' : 'text-indigo-600'}>Pro</span>
          </div>
        </div>
        <p className={`text-[10px] md:text-xs uppercase tracking-[0.8em] font-black opacity-60 ${
          isAdult ? 'text-red-500' : 'text-slate-400'
        }`}>
          Elite Neural Marketing Engine v4.0
        </p>
      </header>

      <main className="max-w-7xl mx-auto px-6 relative z-10">
        <ModeToggle mode={mode} onToggle={handleModeChange} />

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 xl:gap-20 items-start mb-32">
          <div className="xl:col-span-5 space-y-12">
            <div className={`p-10 md:p-14 rounded-[3.5rem] transition-all duration-1000 ${
              isAdult 
                ? 'glass-pro shadow-[0_50px_100px_rgba(0,0,0,0.8)] border-red-900/40' 
                : 'glass-standard shadow-[0_40px_80px_rgba(0,0,0,0.03)]'
            }`}>
              <div className="flex items-center gap-4 mb-10">
                <div className={`w-3 h-3 rounded-full ${isAdult ? 'bg-red-600 animate-pulse' : 'bg-indigo-600'}`}></div>
                <h3 className={`text-[12px] font-black uppercase tracking-[0.3em] ${isAdult ? 'text-red-500' : 'text-slate-500'}`}>
                  {isAdult ? 'Priminha Engine Ativa' : 'Humanizador de Copy'}
                </h3>
              </div>
              
              <InputForm 
                mode={mode} 
                state={formState} 
                setState={setFormState} 
                onSubmit={handleSubmit}
                isLoading={isLoading}
              />
            </div>

            {error && (
              <div className="p-8 rounded-[2rem] bg-red-950/20 border border-red-600/30 text-red-400 text-[10px] font-black uppercase tracking-widest animate-in slide-in-from-top duration-500">
                ⚡ {error}
              </div>
            )}
          </div>

          <div id="result-area" className="xl:col-span-7">
            {isLoading ? (
              <div className="flex items-center justify-center min-h-[600px]">
                <Loader mode={mode} />
              </div>
            ) : output ? (
              <OutputCard mode={mode} output={output} onSave={handleSaveToLibrary} />
            ) : (
              <div className={`min-h-[650px] flex flex-col items-center justify-center p-20 text-center rounded-[4rem] border-2 border-dashed transition-all duration-1000 ${
                isAdult ? 'border-red-900/30 bg-black/40' : 'border-slate-200 bg-white/40 shadow-inner'
              }`}>
                <div className={`w-20 h-20 mb-10 rounded-full flex items-center justify-center ${isAdult ? 'bg-red-900/20' : 'bg-indigo-50'}`}>
                   <svg className={`w-10 h-10 ${isAdult ? 'text-red-600' : 'text-indigo-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" /></svg>
                </div>
                <h4 className={`text-3xl font-headline font-black mb-6 ${isAdult ? 'text-white' : 'text-slate-900'}`}>
                  {isAdult ? 'Invoque a Depravação' : 'Aguardando Comandos'}
                </h4>
                <p className="max-w-md text-sm opacity-40 leading-relaxed font-medium">Use "Direct Hit" para copys rápidas de anúncios ou "Imersiva" para páginas de vendas completas.</p>
              </div>
            )}
          </div>
        </div>

        {savedLibrary.length > 0 && (
          <div className="mt-40 animate-in fade-in duration-1000">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div>
                <h3 className={`text-3xl md:text-4xl font-headline font-black mb-4 uppercase tracking-widest ${isAdult ? 'text-red-500' : 'text-slate-900'}`}>
                  Meu Acervo Neural
                </h3>
                <p className={`text-[10px] uppercase tracking-widest opacity-40 ${isAdult ? 'text-red-300' : 'text-slate-500'}`}>Suas melhores armas de persuasão salvas localmente</p>
              </div>
              <div className={`h-[2px] flex-grow mx-10 opacity-10 hidden md:block ${isAdult ? 'bg-red-500' : 'bg-slate-900'}`}></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {savedLibrary.map(item => (
                <div key={item.id} className={`group p-10 rounded-[2.5rem] border-2 transition-all hover:scale-[1.03] active:scale-95 cursor-pointer flex flex-col justify-between h-[380px] ${
                  item.mode === CopyMode.ADULT 
                    ? 'bg-black/60 border-red-900/30 text-red-50 hover:border-red-600 shadow-xl' 
                    : 'bg-white border-slate-100 text-slate-900 shadow-xl shadow-slate-100 hover:border-indigo-200'
                }`}
                onClick={() => {
                  setOutput({ headline: item.headline, body: item.body, cta: item.cta, analysis: item.analysis });
                  setMode(item.mode);
                  setFormState(prev => ({ ...prev, copyLength: item.length }));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}>
                  <div>
                    <div className="flex justify-between items-start mb-8">
                      <div className="flex flex-col">
                        <span className="text-[9px] font-black uppercase tracking-widest opacity-30">{item.date}</span>
                        <div className="flex gap-2 mt-2">
                          <span className={`text-[8px] px-2 py-0.5 rounded-full font-black uppercase tracking-tighter ${item.mode === CopyMode.ADULT ? 'bg-red-600/20 text-red-500' : 'bg-indigo-50 text-indigo-600'}`}>
                            {item.mode}
                          </span>
                          <span className={`text-[8px] px-2 py-0.5 rounded-full font-black uppercase tracking-tighter bg-zinc-100 text-zinc-500`}>
                            {item.length}
                          </span>
                        </div>
                      </div>
                      <button 
                        onClick={(e) => { e.stopPropagation(); deleteFromLibrary(item.id); }}
                        className="text-zinc-300 hover:text-red-500 transition-colors p-2"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                    </div>
                    <h5 className="font-headline font-black text-sm mb-6 line-clamp-2 group-hover:text-indigo-600 transition-colors">
                      {item.headline || 'Copy Curta (Direct Hit)'}
                    </h5>
                    <p className="text-xs opacity-50 line-clamp-4 leading-relaxed font-medium">{item.body}</p>
                  </div>
                  <div className={`mt-8 pt-6 border-t border-opacity-10 font-black text-[9px] uppercase tracking-[0.3em] flex items-center gap-2 ${item.mode === CopyMode.ADULT ? 'border-red-500 text-red-500' : 'border-slate-900 text-indigo-600'}`}>
                    Carregar no Editor 
                    <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className={`py-20 text-center opacity-30 text-[10px] tracking-[0.8em] font-black uppercase ${isAdult ? 'text-red-500' : 'text-slate-900'}`}>
        Neural Intelligence &bull; CopyEmpire Pro &bull; {new Date().getFullYear()}
      </footer>
    </div>
  );
};

export default App;
