
export interface VocabItem {
  word: string;
  definition: string;
  example?: string;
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
  };
  questions: Question[];
}

export enum NexusColor {
  Gold = '#FFD700',
  Cyan = '#00FFFF',
  Green = '#00FF7F',
  Purple = '#BD00FF',
}
