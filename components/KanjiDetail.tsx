
import React, { useState, useEffect } from 'react';
import { KanjiData } from '../types';
import { speakText } from '../services/geminiService';

interface KanjiDetailProps {
  kanji: KanjiData;
}

const KanjiDetail: React.FC<KanjiDetailProps> = ({ kanji }) => {
  const [loading, setLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  const getUnicodeHex = (char: string) => {
    const codePoint = char.codePointAt(0);
    return codePoint ? codePoint.toString(16).toLowerCase().padStart(4, '0') : '';
  };

  const unicodeHex = getUnicodeHex(kanji.kanji);
  // Reliable source for static stroke order diagrams
  const diagramUrl = `https://media.kanjialive.com/kanji_animations/postscript_svg/${unicodeHex}.svg`;

  useEffect(() => {
    setLoading(true);
    setImageError(false);
  }, [kanji]);

  const handleSpeak = (text: string) => {
    speakText(text);
  };

  return (
    <div className="w-full space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 xl:grid-cols-[1.2fr_1.8fr] gap-8">
        
        {/* Profile Card */}
        <div className="bg-white/[0.03] p-8 rounded-3xl border border-white/10 flex flex-col items-center">
          <div className="flex flex-col items-center justify-center bg-black/40 rounded-2xl p-6 w-full relative overflow-hidden group mb-6">
            <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="text-9xl font-kanji font-black mb-4 text-white drop-shadow-2xl select-none">
              {kanji.kanji}
            </div>
            <button 
              onClick={() => handleSpeak(kanji.kanji)}
              className="p-4 bg-white/10 rounded-full hover:bg-blue-600 transition-all shadow-lg active:scale-90"
              title="Listen to pronunciation"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              </svg>
            </button>
          </div>

          <div className="w-full space-y-4 text-center">
            <div>
              <h2 className="text-4xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent mb-1">
                {kanji.meaning}
              </h2>
              <div className="flex gap-3 justify-center items-center">
                <span className="px-3 py-1 bg-blue-600 text-[10px] font-black tracking-widest uppercase rounded-full">
                  {kanji.jlpt_level}
                </span>
                <span className="text-white/40 text-sm">
                  Radical: <span className="text-white font-kanji">{kanji.radical}</span>
                </span>
                <span className="text-white/40 text-sm">
                  Strokes: <span className="text-white">{kanji.stroke_count}</span>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 text-left">
              <div className="bg-white/5 p-4 rounded-xl border border-white/5 group hover:border-blue-500/30 transition-colors">
                <div className="text-[10px] text-blue-400 font-black uppercase tracking-[0.15em] mb-2">Onyomi</div>
                <div className="flex flex-wrap gap-2">
                  {kanji.onyomi.map((read, idx) => (
                    <span key={idx} className="px-3 py-1 bg-white/10 rounded-lg text-sm font-medium hover:bg-blue-500/30 transition-colors cursor-pointer" onClick={() => handleSpeak(read)}>
                      {read}
                    </span>
                  ))}
                </div>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/5 group hover:border-emerald-500/30 transition-colors">
                <div className="text-[10px] text-emerald-400 font-black uppercase tracking-[0.15em] mb-2">Kunyomi</div>
                <div className="flex flex-wrap gap-2">
                  {kanji.kunyomi.map((read, idx) => (
                    <span key={idx} className="px-3 py-1 bg-white/10 rounded-lg text-sm font-medium hover:bg-emerald-500/30 transition-colors cursor-pointer" onClick={() => handleSpeak(read)}>
                      {read}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stroke Diagram Section */}
        <div className="bg-white/[0.03] p-8 rounded-3xl border border-white/10 flex flex-col relative overflow-hidden group/lab">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none group-hover/lab:bg-blue-600/20 transition-all duration-1000" />
          
          <div className="flex items-center justify-between mb-6 relative z-10">
            <div className="flex flex-col">
              <h3 className="text-xl font-bold flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                Stroke Path Diagram
              </h3>
              <span className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-mono mt-1">Architecture & Order</span>
            </div>
            
            <div className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[10px] font-mono text-white/60">
              STATIC_REF
            </div>
          </div>

          <div className="flex-1 bg-[#0a0a0a] rounded-2xl border border-white/10 overflow-hidden relative flex items-center justify-center min-h-[400px]">
            {/* Blueprint grid effect */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ 
              backgroundImage: 'linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)', 
              backgroundSize: '40px 40px' 
            }} />
            
            {loading && !imageError && (
              <div className="absolute inset-0 flex items-center justify-center z-20 bg-black">
                <div className="w-12 h-12 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
              </div>
            )}

            {!imageError ? (
              <img 
                src={diagramUrl} 
                alt={`Stroke order diagram for ${kanji.kanji}`}
                className="w-full h-full object-contain scale-90 transition-all duration-700"
                style={{ 
                  filter: 'invert(0.9) brightness(1.5) contrast(1.1)', // Convert black ink to white glow
                  opacity: loading ? 0 : 1,
                  padding: '2rem'
                }}
                onLoad={() => setLoading(false)}
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-white/20 p-10 text-center italic">
                 <svg className="w-16 h-16 mb-4 opacity-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                 </svg>
                 <p className="max-w-xs text-sm">Diagram for "{kanji.kanji}" is currently processing or unavailable in this region.</p>
              </div>
            )}

            {/* Hint Overlay */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[9px] text-white/20 uppercase tracking-[0.3em] font-bold">
              Postscript Path Reference
            </div>
          </div>
          
          <div className="mt-6 flex items-center justify-between text-[10px] font-bold text-white/40 uppercase tracking-widest relative z-10">
             <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                Geometry Check
             </div>
             <div className="font-mono">UNICODE: U+{unicodeHex.toUpperCase()}</div>
          </div>
        </div>
      </div>

      {/* Lexical Context */}
      <div className="space-y-6 pt-4 border-t border-white/5">
        <h3 className="text-xl font-bold flex items-center gap-3">
          <div className="w-1.5 h-6 bg-blue-600 rounded-full" />
          Lexical Context
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {kanji.example_words.map((ex, idx) => (
            <div 
              key={idx} 
              className="p-5 bg-white/[0.02] border border-white/5 rounded-2xl hover:bg-white/[0.06] transition-all hover:-translate-y-1 group relative overflow-hidden cursor-default"
            >
              <div className="text-2xl font-kanji font-bold mb-1 text-white group-hover:text-blue-400 transition-colors">
                {ex.word}
              </div>
              <div className="text-xs text-white/50 mb-3 font-mono">{ex.reading}</div>
              <div className="text-sm text-white/70 line-clamp-2 leading-tight">
                {ex.meaning}
              </div>
              <button 
                onClick={() => handleSpeak(ex.word)}
                className="absolute top-4 right-4 text-white/10 group-hover:text-blue-400 transition-colors hover:scale-110 active:scale-90"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default KanjiDetail;
