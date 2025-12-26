
import React, { useState, useEffect, useMemo, useRef } from 'react';
import NexusScene from './components/NexusScene';
import { NEXUS_CONTENT } from './constants';
import AITutor from './components/AITutor';
import VoiceFeedback from './components/VoiceFeedback';
import { analyzeAnswer } from './services/geminiService';
import { FlatPage, PageType } from './types';

const App: React.FC = () => {
  const [currentFlatIndex, setCurrentFlatIndex] = useState(-1); // -1 = Home
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const viewRef = useRef<HTMLDivElement>(null);

  // Flatten the complex nested content into a linear array of discrete pages
  const flatPages = useMemo(() => {
    const pages: FlatPage[] = [];
    NEXUS_CONTENT.forEach(section => {
      // 1. Intro
      pages.push({ sectionId: section.id, sectionTitle: section.title, sectionColor: section.color, type: 'INTRO', content: section });
      
      // 2. Vocab Pieces
      section.vocab.forEach(v => {
        pages.push({ sectionId: section.id, sectionTitle: section.title, sectionColor: section.color, type: 'VOCAB_DEF', content: v });
        pages.push({ sectionId: section.id, sectionTitle: section.title, sectionColor: section.color, type: 'VOCAB_PRACTICE', content: v });
        pages.push({ sectionId: section.id, sectionTitle: section.title, sectionColor: section.color, type: 'VOCAB_QUIZ', content: v });
      });

      // 3. Grammar Pieces
      pages.push({ sectionId: section.id, sectionTitle: section.title, sectionColor: section.color, type: 'GRAMMAR_THEORY', content: section.grammarFocus });
      pages.push({ sectionId: section.id, sectionTitle: section.title, sectionColor: section.color, type: 'GRAMMAR_KAHOOT', content: section.grammarFocus });
      pages.push({ sectionId: section.id, sectionTitle: section.title, sectionColor: section.color, type: 'GRAMMAR_QUIZ', content: section.grammarFocus });

      // 4. Final Section Test
      pages.push({ sectionId: section.id, sectionTitle: section.title, sectionColor: section.color, type: 'FINAL_TEST', content: section.questions });
    });
    return pages;
  }, []);

  useEffect(() => {
    if (viewRef.current) {
      const gsap = (window as any).gsap;
      gsap.fromTo(viewRef.current, 
        { opacity: 0, scale: 0.8, rotateX: 20, filter: 'blur(20px)' }, 
        { opacity: 1, scale: 1, rotateX: 0, filter: 'blur(0px)', duration: 0.8, ease: 'expo.out' }
      );
    }
  }, [currentFlatIndex]);

  const navNext = () => {
    if (currentFlatIndex < flatPages.length - 1) {
      setCurrentFlatIndex(prev => prev + 1);
    } else {
      setCurrentFlatIndex(-1); // Loop back home
    }
  };

  const navPrev = () => {
    if (currentFlatIndex > 0) setCurrentFlatIndex(prev => prev - 1);
    else setCurrentFlatIndex(-1);
  };

  const renderHome = () => (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <h1 className="text-[8rem] font-black font-montserrat tracking-tighter leading-none mb-10">
        NEXUS<br/><span className="text-gradient">INFINITE.</span>
      </h1>
      <p className="text-xl text-indigo-300 opacity-60 mb-12 tracking-widest uppercase font-mono">Linguistic Reconstruction Terminal</p>
      <button 
        onClick={() => setCurrentFlatIndex(0)}
        className="px-16 py-6 bg-indigo-600 font-black rounded-full hover:bg-white hover:text-black transition-all text-xl shadow-[0_0_50px_rgba(79,70,229,0.4)]"
      >
        INITIALIZE SEQUENCE
      </button>
    </div>
  );

  const renderPageContent = () => {
    const page = flatPages[currentFlatIndex];
    const { type, content, sectionColor } = page;

    switch (type) {
      case 'INTRO':
        return (
          <div className="text-center space-y-8">
            <h2 className="text-[6rem] font-black font-montserrat" style={{ color: sectionColor }}>{content.title}</h2>
            <p className="text-3xl font-light text-slate-400 max-w-2xl mx-auto">Objective: Total mastery of the {content.title} protocol.</p>
            <div className="h-1 w-64 bg-white/20 mx-auto mt-12 overflow-hidden">
               <div className="h-full bg-indigo-500 animate-progress-fast" style={{ width: '100%' }} />
            </div>
          </div>
        );
      case 'VOCAB_DEF':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center w-full max-w-6xl">
            <div className="space-y-6">
              <span className="font-mono text-indigo-400 tracking-[0.5em] text-xs uppercase">Vocab Protocol // Phase 1</span>
              <h3 className="text-8xl font-black font-montserrat tracking-tighter" style={{ color: sectionColor }}>{content.word}</h3>
              <p className="text-3xl text-slate-300 font-light leading-relaxed">{content.definition}</p>
            </div>
            <div className="glass-card p-12 rounded-[3rem] border-2 border-white/5 space-y-6 transform rotate-3">
              <div className="text-xs font-mono opacity-30 uppercase tracking-widest">Context Reconstruction</div>
              <p className="text-xl italic text-indigo-200">"{content.example}"</p>
              <div className="mt-8 border-t border-white/10 pt-8">
                 <VoiceFeedback expectedText={content.word} color={sectionColor} />
              </div>
            </div>
          </div>
        );
      case 'VOCAB_PRACTICE':
        return (
          <div className="text-center space-y-12">
            <h3 className="text-4xl font-black font-montserrat uppercase tracking-widest">Chronicle: <span style={{ color: sectionColor }}>{content.word}</span></h3>
            <div className="glass-card p-16 rounded-[4rem] max-w-4xl mx-auto relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />
              <div className="text-xs font-mono text-indigo-400 mb-6 uppercase tracking-[0.5em]">Timeline Analysis</div>
              <p className="text-3xl font-light leading-relaxed">{content.timeline || "Historical data stream synchronized with current linguistic standards."}</p>
              <div className="mt-10 p-6 bg-white/5 rounded-2xl border border-white/10 font-mono text-sm opacity-60">
                Linguistic Significance: High // Examiner Priority: Level 1
              </div>
            </div>
          </div>
        );
      case 'VOCAB_QUIZ':
        return (
          <div className="w-full max-w-4xl text-center space-y-10">
            <h3 className="text-2xl font-mono text-indigo-400 uppercase tracking-[0.5em]">Phase 1 Validation</h3>
            <div className="glass-card p-16 rounded-[3rem]">
              <p className="text-4xl font-black mb-12 font-montserrat leading-tight">{content.quizQuestion}</p>
              <div className="grid grid-cols-2 gap-6">
                {(content.quizOptions || ['Option A', 'Option B', 'Option C', 'Option D']).map((opt: string, i: number) => (
                  <button 
                    key={i}
                    onClick={() => alert(opt === content.quizAnswer ? "CORE SYNCHRONIZED" : "DEVIATION DETECTED")}
                    className="p-8 border-2 border-white/10 rounded-2xl hover:bg-white/10 hover:border-white/50 transition-all font-bold text-xl"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
      case 'GRAMMAR_THEORY':
        return (
          <div className="w-full max-w-5xl">
             <div className="flex items-center gap-10 mb-16">
               <div className="h-32 w-32 border-8 border-indigo-500 rounded-full flex items-center justify-center font-black text-4xl" style={{ borderColor: sectionColor }}>G</div>
               <div>
                  <h3 className="text-6xl font-black font-montserrat uppercase tracking-tighter">Grammar Protocol</h3>
                  <p className="text-2xl text-indigo-400 font-mono uppercase tracking-widest">{content.topic}</p>
               </div>
             </div>
             <div className="glass-card p-16 rounded-[4rem] border border-white/10">
                <p className="text-3xl font-light leading-relaxed text-slate-200">{content.description}</p>
                <div className="mt-12">
                   <AITutor topic={content.topic} context={page.sectionTitle} color={sectionColor} />
                </div>
             </div>
          </div>
        );
      case 'GRAMMAR_KAHOOT':
        return (
          <div className="text-center space-y-12">
             <div className="text-6xl font-black font-montserrat uppercase tracking-tighter" style={{ color: sectionColor }}>Kahoot! Insight</div>
             <div className="glass-card p-20 rounded-[5rem] border-4 border-indigo-600/20 shadow-[0_0_80px_rgba(79,70,229,0.2)]">
                <p className="text-4xl font-light mb-10 text-indigo-200 italic">"{content.kahootQuestion}"</p>
                <div className="text-7xl font-black text-gradient uppercase">{content.kahootAnswer}</div>
                <p className="mt-8 text-xs font-mono opacity-30 uppercase tracking-widest">Examiner Logical Constant</p>
             </div>
          </div>
        );
      case 'GRAMMAR_QUIZ':
        return (
          <div className="w-full max-w-3xl space-y-10">
             <h3 className="text-center text-xs font-mono text-indigo-400 uppercase tracking-[0.6em]">Grammar Validation Terminal</h3>
             <div className="glass-card p-16 rounded-[3rem] border-2 border-indigo-500/20">
                <p className="text-3xl font-bold mb-10 leading-relaxed">{content.quizQuestion}</p>
                <input 
                  type="text" 
                  className="w-full bg-white/5 border-b-8 border-indigo-500 p-8 text-4xl font-black outline-none focus:bg-white/10 transition-all text-indigo-300"
                  placeholder="INPUT PROTOCOL..."
                  onBlur={(e) => {
                    if(e.target.value.toLowerCase() === content.quizAnswer.toLowerCase()) alert("PROTOCOL ACCEPTED");
                  }}
                />
                <div className="mt-10 text-center opacity-30 text-xs font-mono">Status: Awaiting Verification</div>
             </div>
          </div>
        );
      case 'FINAL_TEST':
        return (
          <div className="w-full max-w-5xl floating-ui">
             <h3 className="text-5xl font-black mb-12 font-montserrat tracking-tighter">FINAL <span style={{ color: sectionColor }}>RECONSTRUCTION</span></h3>
             <div className="bg-slate-50 text-slate-950 p-16 rounded shadow-2xl font-mono text-xl relative">
                <div className="space-y-12 h-full">
                  {content.map((q: any) => (
                    <div key={q.id} className="border-b-2 border-slate-200 pb-8">
                      <p className="mb-4">
                        {q.id}. {q.text.split('____')[0]}
                        <input 
                          type="text"
                          className="mx-3 bg-transparent border-b-4 border-slate-300 focus:border-indigo-600 focus:text-indigo-600 outline-none w-56 font-black transition-all"
                          placeholder="..."
                        />
                        {q.text.split('____')[1]}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-12 text-xs font-black opacity-30 uppercase tracking-widest">End of Section Protocol // System Ready for Next Node</div>
             </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="nexus-container overflow-hidden perspective-1000">
      <NexusScene pageIndex={currentFlatIndex} />
      
      {/* Dynamic HUD Navigation */}
      <nav className="fixed top-0 w-full p-12 flex justify-between items-start z-[500] pointer-events-none">
        <div className="pointer-events-auto cursor-pointer flex flex-col items-start" onClick={() => setCurrentFlatIndex(-1)}>
          <div className="text-4xl font-black tracking-tighter uppercase font-montserrat flex items-center gap-3">
            <span className="w-6 h-6 bg-indigo-500 rounded-lg animate-pulse shadow-[0_0_20px_rgba(79,70,229,0.8)]" /> Cullen <span className="text-indigo-400">Nexus</span>
          </div>
          <div className="text-[12px] font-mono text-white/30 tracking-[0.6em] mt-3">BAND 9.0 LINGUISTIC RECONSTRUCTOR</div>
        </div>

        <div className="pointer-events-auto flex flex-col items-end gap-3 h-full justify-center fixed right-12 top-0 bottom-0 py-20">
          {flatPages.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrentFlatIndex(i)}
              className={`w-1 rounded-full transition-all duration-700 ${currentFlatIndex === i ? 'bg-indigo-400 h-16 shadow-[0_0_20px_rgba(79,70,229,1)]' : 'bg-white/10 hover:bg-white/30 h-3'}`}
            />
          ))}
        </div>
      </nav>

      {/* Main Viewport Container */}
      <div 
        ref={viewRef} 
        className="w-full flex items-center justify-center p-12 h-screen select-none"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {currentFlatIndex === -1 ? renderHome() : renderPageContent()}
      </div>

      {/* Persistent HUD Footer */}
      <div className="fixed bottom-12 left-12 right-12 flex justify-between items-end pointer-events-none z-[500]">
        <div className="text-[10px] font-mono opacity-20 uppercase tracking-[0.5em] space-y-2">
          <div>Memory: 16.4TB / 32TB</div>
          <div>Neural Link: Optimized</div>
          <div>Cullen Logic: 100% Sync</div>
        </div>

        <div className="pointer-events-auto flex gap-6">
           {currentFlatIndex !== -1 && (
             <>
                <button 
                  onClick={navPrev}
                  className="px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-white/20 font-bold uppercase tracking-widest text-xs backdrop-blur-md transition-all"
                >
                  ← Previous Node
                </button>
                <button 
                  onClick={navNext}
                  className="px-10 py-4 bg-indigo-600/80 border border-indigo-400/50 rounded-full hover:bg-indigo-500 font-black uppercase tracking-widest text-xs backdrop-blur-md transition-all shadow-[0_0_30px_rgba(79,70,229,0.3)]"
                >
                  Next Node →
                </button>
             </>
           )}
        </div>
      </div>

      <style>{`
        @keyframes progress-fast {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(0%); }
          100% { transform: translateX(100%); }
        }
        .animate-progress-fast {
          animation: progress-fast 2s infinite ease-in-out;
        }
        .perspective-1000 { perspective: 1000px; }
      `}</style>
    </div>
  );
};

export default App;
