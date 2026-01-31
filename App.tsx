
import React, { useState, useEffect, useCallback } from 'react';
import CameraView from './components/CameraView';
import KanjiCard from './components/KanjiCard';
import KanjiDetail from './components/KanjiDetail';
import { recognizeKanji } from './services/geminiService';
import { RecognitionResult, KanjiData } from './types';

const App: React.FC = () => {
  const [history, setHistory] = useState<RecognitionResult[]>([]);
  const [activeResult, setActiveResult] = useState<RecognitionResult | null>(null);
  const [selectedKanji, setSelectedKanji] = useState<KanjiData | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showHistory, setShowHistory] = useState(false);

  // Load history on mount
  useEffect(() => {
    const stored = localStorage.getItem('kanji_history');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setHistory(parsed);
      } catch (e) {
        console.error("Failed to parse history");
      }
    }
  }, []);

  const handleCapture = useCallback(async (image: string) => {
    setIsScanning(true);
    setError(null);
    try {
      const result = await recognizeKanji(image);
      
      if (result.detected_kanji.length > 0) {
        setActiveResult(result);
        setSelectedKanji(result.detected_kanji[0]);
        
        // Update history
        setHistory(prev => {
          const newHistory = [result, ...prev].slice(0, 20);
          localStorage.setItem('kanji_history', JSON.stringify(newHistory));
          return newHistory;
        });
      } else {
        setError("No Kanji detected in this frame. Try centering the character.");
      }
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsScanning(false);
    }
  }, []);

  const handleClear = () => {
    setActiveResult(null);
    setSelectedKanji(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col font-sans selection:bg-blue-600/30">
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-xl border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-900/20">
            <span className="font-kanji text-xl font-bold">漢</span>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Kanjivision <span className="text-blue-500">AI</span></h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Neural Optical Recognition</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setShowHistory(!showHistory)}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white/60 hover:text-white"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
          <div className="h-8 w-px bg-white/10 mx-2" />
          <div className="w-8 h-8 rounded-full bg-blue-600/20 flex items-center justify-center border border-blue-500/40">
             <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          </div>
        </div>
      </header>

      <main className="flex-1 mt-24 px-6 pb-20 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Main Workspace */}
          <div className={`${activeResult ? 'lg:col-span-12' : 'lg:col-span-8 lg:col-start-3'} space-y-10 transition-all duration-500`}>
            
            {/* Camera / Result Switcher */}
            {!activeResult ? (
              <div className="space-y-6">
                <div className="text-center space-y-3 py-6">
                   <h2 className="text-3xl md:text-5xl font-black tracking-tight">Focus on a <span className="italic text-blue-500">character.</span></h2>
                   <p className="text-white/40 max-w-md mx-auto">Point your camera at any Japanese text, handwritten or printed, for instant recognition and deep analysis.</p>
                </div>
                <CameraView onCapture={handleCapture} isScanning={isScanning} />
                {error && (
                  <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-center animate-bounce">
                    {error}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-10 animate-in fade-in zoom-in-95 duration-500">
                <div className="flex items-center justify-between">
                   <div className="flex items-center gap-4">
                     <button 
                        onClick={handleClear}
                        className="p-3 bg-white/5 hover:bg-white/10 rounded-full transition-all text-white/60 hover:text-white"
                      >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                      </button>
                      <h2 className="text-2xl font-bold">Analysis Result</h2>
                   </div>
                   <div className="text-sm text-white/40">
                      Detected {activeResult.detected_kanji.length} Kanji
                   </div>
                </div>

                {/* Horizontal Kanji List */}
                <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar -mx-2 px-2">
                  {activeResult.detected_kanji.map((k, i) => (
                    <KanjiCard 
                      key={i} 
                      kanji={k} 
                      onSelect={setSelectedKanji} 
                      isActive={selectedKanji?.kanji === k.kanji} 
                    />
                  ))}
                </div>

                {/* Active Detail View */}
                {selectedKanji && <KanjiDetail kanji={selectedKanji} />}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* History Sidebar/Panel Overlay */}
      {showHistory && (
        <>
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]" onClick={() => setShowHistory(false)} />
          <div className="fixed top-0 right-0 h-full w-full max-w-md bg-[#0a0a0a] border-l border-white/10 z-[70] p-8 shadow-2xl overflow-y-auto animate-in slide-in-from-right duration-300">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold">Recognition History</h3>
              <button onClick={() => setShowHistory(false)} className="text-white/40 hover:text-white">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="space-y-6">
              {history.length === 0 ? (
                <div className="text-center py-20 text-white/20">
                  <svg className="w-16 h-16 mx-auto mb-4 opacity-10" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  <p>Your scan history will appear here.</p>
                </div>
              ) : history.map((h, i) => (
                <div 
                  key={i} 
                  className="p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-blue-500/50 transition-all cursor-pointer group"
                  onClick={() => {
                    setActiveResult(h);
                    setSelectedKanji(h.detected_kanji[0]);
                    setShowHistory(false);
                  }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex gap-1">
                      {h.detected_kanji.slice(0, 4).map((k, j) => (
                        <span key={j} className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center font-kanji font-bold">
                          {k.kanji}
                        </span>
                      ))}
                      {h.detected_kanji.length > 4 && <span className="text-white/40 text-xs flex items-center">+ {h.detected_kanji.length - 4}</span>}
                    </div>
                    <span className="text-[10px] text-white/30 font-mono">
                      {new Date(h.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div className="text-xs text-white/50 group-hover:text-blue-400 transition-colors">
                    {h.detected_kanji[0].meaning} and others...
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Persistent Call to Action */}
      {!activeResult && (
         <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40">
           <div className="bg-black/60 backdrop-blur-xl border border-white/10 px-6 py-3 rounded-full shadow-2xl flex items-center gap-6">
              <div className="flex -space-x-3">
                 {[1,2,3].map(i => (
                   <div key={i} className="w-8 h-8 rounded-full border-2 border-[#050505] bg-gray-800 flex items-center justify-center overflow-hidden">
                      <img src={`https://picsum.photos/seed/${i + 10}/32/32`} alt="user" />
                   </div>
                 ))}
              </div>
              <div className="text-xs font-medium text-white/80">
                 <span className="text-blue-400 font-bold">12k+</span> learners recognizing characters today
              </div>
           </div>
         </div>
      )}
    </div>
  );
};

export default App;
