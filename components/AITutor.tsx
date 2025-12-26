
import React, { useState } from 'react';
import { getTutorExplanation } from '../services/geminiService';

interface AITutorProps {
  topic: string;
  context: string;
  color: string;
}

const AITutor: React.FC<AITutorProps> = ({ topic, context, color }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAskTutor = async () => {
    setIsOpen(true);
    if (!explanation) {
      setLoading(true);
      const text = await getTutorExplanation(topic, context);
      setExplanation(text);
      setLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={handleAskTutor}
        style={{ borderColor: color, color: color }}
        className="mt-4 px-4 py-2 border rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-colors"
      >
        Ask Examiner Pauline
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="glass-card w-full max-w-2xl rounded-3xl p-8 overflow-hidden relative">
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-white/50 hover:text-white"
            >
              ✕
            </button>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: color }}></span>
              Nexus AI Insights
            </h3>
            <div className="max-h-[60vh] overflow-y-auto font-light leading-relaxed text-blue-100 pr-2">
              {loading ? (
                <div className="space-y-4 animate-pulse">
                  <div className="h-4 bg-white/10 rounded w-3/4"></div>
                  <div className="h-4 bg-white/10 rounded w-full"></div>
                  <div className="h-4 bg-white/10 rounded w-5/6"></div>
                </div>
              ) : (
                <div className="whitespace-pre-wrap">{explanation}</div>
              )}
            </div>
            <div className="mt-6 text-xs text-white/30 border-t border-white/10 pt-4 italic">
              "Understanding the test is half the battle. Mastering the language is the victory." — Pauline Cullen
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AITutor;
