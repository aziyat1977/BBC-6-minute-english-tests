
import React, { useState, useEffect, useRef } from 'react';
import NexusScene from './components/NexusScene';
import { NEXUS_CONTENT } from './constants';
import AITutor from './components/AITutor';
import VoiceFeedback from './components/VoiceFeedback';
import { analyzeAnswer } from './services/geminiService';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(-1); // -1 = Home, 0, 1, 2 = Tests
  const [subPageIndex, setSubPageIndex] = useState(0); // 0=Intro, 1=Vocab, 2=Grammar, 3=Questions
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<Record<string, string>>({});
  const viewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (viewRef.current) {
      (window as any).gsap.fromTo(viewRef.current, 
        { opacity: 0, scale: 0.9, filter: 'blur(20px)' }, 
        { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.7, ease: 'back.out(1.2)' }
      );
    }
  }, [currentPage, subPageIndex]);

  const handleAnswerSubmit = async (qId: number, userVal: string, correctVal: string, qText: string) => {
    if (!userVal) return;
    setAnswers(prev => ({ ...prev, [qId]: userVal }));
    const analysis = await analyzeAnswer(qText, userVal, correctVal);
    setFeedback(prev => ({ ...prev, [qId]: analysis }));
  };

  const navTo = (page: number, sub: number = 0) => {
    if (viewRef.current) {
      (window as any).gsap.to(viewRef.current, { 
        opacity: 0, scale: 1.1, filter: 'blur(10px)', duration: 0.3, 
        onComplete: () => {
          setCurrentPage(page);
          setSubPageIndex(sub);
        }
      });
    } else {
      setCurrentPage(page);
      setSubPageIndex(sub);
    }
  };

  const renderHome = () => (
    <div className="nexus-container">
      <div className="text-center max-w-4xl px-8 floating-ui">
        <div className="mb-6 inline-block px-4 py-1.5 border border-indigo-500/40 bg-indigo-500/10 rounded-full font-mono text-xs tracking-[0.5em] text-indigo-400 uppercase animate-pulse">
          Linguistic Reconstruction OS v9.0
        </div>
        <h1 className="text-7xl md:text-[10rem] font-black font-montserrat tracking-tighter leading-none mb-10">
          NEXUS<br/>
          <span className="text-gradient">MASTERY.</span>
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {NEXUS_CONTENT.map((test, i) => (
            <button
              key={test.id}
              onClick={() => navTo(i, 0)}
              className="glass-card p-8 rounded-[2rem] text-left hover:scale-105 transition-all duration-500 hover:border-indigo-500 group"
            >
              <span className="font-mono text-[10px] text-indigo-400 block mb-2 opacity-50">{test.subtitle}</span>
              <h3 className="text-2xl font-black mb-3 font-montserrat tracking-tight">{test.title}</h3>
              <div className="w-12 h-1 bg-white/20 group-hover:w-full transition-all duration-700" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSubPage = (section: any) => {
    switch (subPageIndex) {
      case 0: // Concept Intro
        return (
          <div className="text-center space-y-8 floating-ui">
            <span className="font-mono text-indigo-400 tracking-[0.4em] text-xs uppercase">{section.subtitle}</span>
            <h2 className="text-8xl font-black font-montserrat tracking-tighter" style={{ color: section.color }}>{section.title}</h2>
            <p className="text-2xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
              Initialize deep linguistic analysis of the {section.title.toLowerCase()} protocol. 
              Objective: 100% Comprehension Stability.
            </p>
            <button 
              onClick={() => setSubPageIndex(1)}
              className="mt-12 px-12 py-5 bg-white text-slate-950 font-black rounded-full hover:bg-indigo-400 transition-all uppercase tracking-widest text-sm"
            >
              Begin Phase 1: Vocabulary →
            </button>
          </div>
        );
      case 1: // Vocabulary
        return (
          <div className="w-full max-w-6xl floating-ui">
            <h3 className="text-5xl font-black mb-12 font-montserrat tracking-tighter">PHASE 01: <span style={{ color: section.color }}>VOCABULARY</span></h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {section.vocab.map((v: any, i: number) => (
                <div key={i} className="glass-card p-8 rounded-3xl border-l-8" style={{ borderLeftColor: section.color }}>
                  <div className="text-2xl font-black mb-2">{v.word}</div>
                  <div className="text-slate-400 font-light leading-relaxed">{v.definition}</div>
                </div>
              ))}
            </div>
            <div className="flex justify-end mt-12">
              <button onClick={() => setSubPageIndex(2)} className="px-10 py-4 border border-white/20 rounded-full hover:bg-white/10 font-bold uppercase tracking-widest text-xs transition-all">Next: Grammar Protocol →</button>
            </div>
          </div>
        );
      case 2: // Grammar Logic
        return (
          <div className="w-full max-w-5xl floating-ui">
            <h3 className="text-5xl font-black mb-12 font-montserrat tracking-tighter">PHASE 02: <span style={{ color: section.color }}>GRAMMAR PROTOCOL</span></h3>
            <div className="glass-card p-12 rounded-[3rem] space-y-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                 <svg width="200" height="200" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
              </div>
              <div className="space-y-4">
                <div className="text-xs font-mono text-indigo-400 tracking-widest uppercase opacity-60">Logic Module: {section.grammarFocus.topic}</div>
                <p className="text-3xl font-light text-slate-100">{section.grammarFocus.description}</p>
              </div>
              <div className="bg-slate-900/60 p-8 rounded-3xl border border-white/5 font-mono text-base text-indigo-300 leading-loose">
                <span className="text-white/40 block mb-4 uppercase text-xs tracking-[0.3em] font-bold">Deep Logic Analysis:</span>
                {section.grammarFocus.logic}
              </div>
              <div className="flex items-center justify-between gap-6">
                <AITutor topic={section.grammarFocus.topic} context={section.title} color={section.color} />
                <button onClick={() => setSubPageIndex(3)} className="px-12 py-5 bg-indigo-600 font-black rounded-full hover:bg-indigo-500 transition-all uppercase tracking-widest text-xs">Execute Test Reconstruction →</button>
              </div>
            </div>
          </div>
        );
      case 3: // Questions
        return (
          <div className="w-full max-w-5xl h-[80vh] flex flex-col justify-center floating-ui">
             <h3 className="text-4xl font-black mb-10 font-montserrat tracking-tighter">PHASE 03: <span style={{ color: section.color }}>RECONSTRUCTION TERMINAL</span></h3>
             <div className="bg-slate-50 text-slate-950 p-12 md:p-16 rounded shadow-2xl font-mono text-lg relative transform rotate-1">
                <div className="absolute top-4 right-8 text-[10px] opacity-30 font-bold uppercase tracking-widest">Linguistic Node 77-A</div>
                <div className="space-y-12 max-h-[50vh] overflow-y-auto pr-6">
                  {section.questions.map((q: any) => (
                    <div key={q.id} className="border-b border-slate-200 pb-8">
                      <p className="mb-4">
                        {q.id}. {q.text.split('____')[0]}
                        <input 
                          type="text"
                          className="mx-3 bg-transparent border-b-4 border-slate-300 focus:border-indigo-600 focus:text-indigo-600 outline-none w-56 font-black transition-all"
                          placeholder="..."
                          onBlur={(e) => handleAnswerSubmit(q.id, e.target.value, q.answer, q.text)}
                        />
                        {q.text.split('____')[1]}
                      </p>
                      {answers[q.id] && (
                        <div className="mt-6 bg-slate-900 text-white p-6 rounded-2xl animate-in zoom-in-95 duration-500">
                           <div className="flex items-center gap-3 mb-4 text-xs font-black uppercase tracking-widest">
                             <div className={`w-3 h-3 rounded-full ${answers[q.id].toLowerCase() === q.answer.toLowerCase() ? 'bg-green-500' : 'bg-red-500'}`} />
                             {answers[q.id].toLowerCase() === q.answer.toLowerCase() ? 'Node Synchronized' : 'Anomaly Detected'}
                           </div>
                           <VoiceFeedback expectedText={q.text.replace('____', q.answer)} color={section.color} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <button onClick={() => navTo(-1)} className="mt-12 text-xs font-black opacity-30 hover:opacity-100 uppercase tracking-widest transition-opacity underline decoration-4">Terminating Session // Return to Core</button>
             </div>
          </div>
        );
    }
  };

  return (
    <div className="nexus-container overflow-hidden">
      <NexusScene pageIndex={currentPage} subIndex={subPageIndex} />
      
      {/* UI Overlay */}
      <nav className="fixed top-0 w-full p-10 flex justify-between items-start z-[500] pointer-events-none">
        <div className="pointer-events-auto cursor-pointer" onClick={() => navTo(-1)}>
          <div className="text-3xl font-black tracking-tighter uppercase font-montserrat flex items-center gap-2">
            <span className="w-4 h-4 bg-indigo-500 rounded-sm animate-spin" /> Cullen <span className="text-indigo-400">Nexus</span>
          </div>
          <div className="text-[10px] font-mono text-white/40 tracking-[0.5em] mt-2">BAND 9.0 LINGUISTIC OS</div>
        </div>

        <div className="pointer-events-auto flex flex-col items-end gap-3">
          {currentPage !== -1 && (
            <div className="flex items-center gap-4 bg-white/5 p-3 rounded-full border border-white/10 backdrop-blur-xl">
               {[0,1,2,3].map(i => (
                 <button 
                  key={i} 
                  onClick={() => setSubPageIndex(i)}
                  className={`w-3 h-3 rounded-full transition-all duration-500 ${subPageIndex === i ? 'bg-indigo-400 scale-150' : 'bg-white/10'}`}
                 />
               ))}
            </div>
          )}
        </div>
      </nav>

      <div ref={viewRef} className="w-full flex items-center justify-center p-6 h-full">
        {currentPage === -1 ? renderHome() : renderSubPage(NEXUS_CONTENT[currentPage])}
      </div>

      {/* Persistent Data Stream */}
      <div className="fixed bottom-10 left-10 text-[9px] font-mono opacity-20 uppercase tracking-[0.4em] pointer-events-none space-y-1">
        <div>System Energy: 100%</div>
        <div>Linguistic Sync: Stable</div>
        <div>Cullen Protocol: Active</div>
      </div>
    </div>
  );
};

export default App;
