
export interface VocabItem {
  word: string;
  definition: string;
  example: string;
  timeline?: string; // e.g. "Originated in the 14th century..."
  quizQuestion: string;
  quizOptions: string[];
  quizAnswer: string;
}

export interface Question {
  id: number;
  type: 'gap' | 'mcq';
  text: string;
  answer: string;
  options?: string[];
  audioHint?: string;
}

export interface TestSection {
  id: string;
  title: string;
  subtitle: string;
  color: string;
  vocab: VocabItem[];
  grammarFocus: {
    topic: string;
    description: string;
    logic: string;
    kahootQuestion: string;
    kahootAnswer: string;
    quizQuestion: string;
    quizAnswer: string;
  };
  questions: Question[];
}

export enum NexusColor {
  Gold = '#FFD700',
  Cyan = '#00FFFF',
  Green = '#00FF7F',
  Purple = '#BD00FF',
}

export type PageType = 'INTRO' | 'VOCAB_DEF' | 'VOCAB_PRACTICE' | 'VOCAB_QUIZ' | 'GRAMMAR_THEORY' | 'GRAMMAR_KAHOOT' | 'GRAMMAR_QUIZ' | 'FINAL_TEST';

export interface FlatPage {
  sectionId: string;
  sectionTitle: string;
  sectionColor: string;
  type: PageType;
  content: any;
}
