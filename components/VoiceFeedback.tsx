
import React, { useState, useRef } from 'react';
import { AudioRecorder } from '../services/audioService';
import { analyzePronunciation } from '../services/geminiService';

interface VoiceFeedbackProps {
  expectedText: string;
  color: string;
}

const VoiceFeedback: React.FC<VoiceFeedbackProps> = ({ expectedText, color }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const recorderRef = useRef<AudioRecorder>(new AudioRecorder());

  const handleStart = async () => {
    try {
      await recorderRef.current.start();
      setIsRecording(true);
      setFeedback(null);
    } catch (err) {
      console.error("Microphone access denied", err);
    }
  };

  const handleStop = async () => {
    setIsRecording(false);
    setIsAnalyzing(true);
    const { base64, mimeType } = await recorderRef.current.stop();
    
    if (base64) {
      const result = await analyzePronunciation(base64, mimeType, expectedText);
      setFeedback(result);
    }
    setIsAnalyzing(false);
  };

  return (
    <div className="mt-4 p-4 border border-white/10 rounded-2xl bg-black/20">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] font-mono opacity-50 uppercase tracking-widest">Acoustic Analysis</span>
        {isRecording && (
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            <span className="text-[10px] text-red-400 font-bold uppercase">Recording...</span>
          </div>
        )}
      </div>

      <div className="flex gap-4 items-center">
        {!isRecording ? (
          <button
            onClick={handleStart}
            disabled={isAnalyzing}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/20 rounded-full text-xs font-bold transition-all disabled:opacity-50"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/>
              <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/>
            </svg>
            Record Pronunciation
          </button>
        ) : (
          <button
            onClick={handleStop}
            className="flex items-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 rounded-full text-xs font-bold text-red-200 transition-all"
          >
            <div className="w-2 h-2 bg-red-500 rounded-sm"></div>
            Stop & Analyze
          </button>
        )}
        
        {isAnalyzing && (
          <div className="flex items-center gap-2 text-xs text-blue-400 font-mono italic animate-pulse">
            Nexus decoding acoustic data...
          </div>
        )}
      </div>

      {feedback && (
        <div className="mt-4 p-4 bg-white/5 rounded-xl border border-white/5 text-xs leading-relaxed text-blue-100 whitespace-pre-wrap animate-in fade-in slide-in-from-bottom-2">
          <div className="font-bold mb-2 uppercase tracking-tighter opacity-50">Pauline's Feedback:</div>
          {feedback}
        </div>
      )}
    </div>
  );
};

export default VoiceFeedback;
