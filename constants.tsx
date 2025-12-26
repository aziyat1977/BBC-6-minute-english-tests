
import { TestSection, NexusColor } from './types';

export const NEXUS_CONTENT: TestSection[] = [
  {
    id: 'test-1',
    title: 'Following Your Dreams',
    subtitle: 'TEST 1: NOTES COMPLETION',
    color: NexusColor.Gold,
    vocab: [
      { word: 'Palliative Care', definition: 'Medical care for serious illness (Nurse).', example: 'The nurse specialized in palliative care.' },
      { word: 'Regret', definition: 'Sadness about past actions ("I wish I hadn\'t...").', example: 'I regret not traveling more when I was younger.' },
      { word: 'Utopia', definition: 'An imagined perfect society.', example: 'The community tried to build a small-scale utopia.' },
      { word: 'Outlandish', definition: 'Bizarre, strange, unfamiliar.', example: 'His ideas were initially seen as outlandish.' },
      { word: 'Sustainable', definition: 'Able to be maintained.', example: 'We need to create a sustainable way of living.' },
    ],
    grammarFocus: {
      topic: 'The Logic of Regret',
      description: 'Using "I wish I hadn\'t + past participle" to express dissatisfaction with the past.',
      logic: 'Analysis: Did they work hard? YES. Are they happy? NO. The structure reverses the reality.'
    },
    questions: [
      { id: 1, type: 'gap', text: 'Former Profession: ____', answer: 'NURSE', audioHint: 'Audio: "Palliative care"' },
      { id: 2, type: 'gap', text: 'Year of Publication: ____', answer: '2012' },
      { id: 3, type: 'gap', text: 'Most common regret: Wishing they hadn\'t ____ so hard.', answer: 'WORKED' },
      { id: 4, type: 'gap', text: 'Location: Riverside community in ____', answer: 'NEW ZEALAND' },
      { id: 5, type: 'gap', text: 'Members share all ____ and money.', answer: 'RESOURCES' },
    ]
  },
  {
    id: 'test-2',
    title: 'The 4-Day Work Week',
    subtitle: 'TEST 2: NOTES COMPLETION',
    color: NexusColor.Cyan,
    vocab: [
      { word: '100% Salary', definition: 'Pay stays the same.' },
      { word: '80% Time', definition: 'Hours reduce (4 days).' },
      { word: '100% Output', definition: 'Productivity must be maintained.' },
      { word: 'Burnout', definition: 'Physical/mental collapse caused by overwork.' },
    ],
    grammarFocus: {
      topic: 'Passive Voice in Policy',
      description: 'Focusing on the action rather than the actor.',
      logic: '"Productivity must be maintained." Focus is on the RESULT, not the workers.'
    },
    questions: [
      { id: 11, type: 'gap', text: 'Introduced 5-day week: ____', answer: 'HENRY FORD' },
      { id: 14, type: 'gap', text: 'Lead researcher: Professor ____', answer: 'JULIET SCHOR' },
      { id: 15, type: 'gap', text: 'Workers receive ____ percent of salary.', answer: '100' },
      { id: 20, type: 'gap', text: 'Staff vote was ____ (Everyone agreed).', answer: 'UNANIMOUS' },
    ]
  },
  {
    id: 'test-3',
    title: 'Active Buildings',
    subtitle: 'TEST 3: MULTIPLE CHOICE',
    color: NexusColor.Green,
    vocab: [
      { word: 'Integrated', definition: 'Built INTO the material.' },
      { word: 'Decarbonise', definition: 'Remove carbon/pollution.' },
      { word: 'The Grid', definition: 'National power network.' },
    ],
    grammarFocus: {
      topic: 'Strategy: Active vs Passive',
      description: 'Distinguishing between states of performance.',
      logic: 'Passive Building: Saves heat. Active Building: Creates energy. Keywords: "Generate" vs "Retain".'
    },
    questions: [
      { id: 21, type: 'mcq', text: 'Characteristic of Active Building?', answer: 'B', options: ['A: Uses thick insulation', 'B: Generates more than consumes', 'C: Located in cities'] },
      { id: 22, type: 'mcq', text: 'Where are panels?', answer: 'C', options: ['A: In the basement', 'B: Near the windows', 'C: Into fabric of walls/roofs'] },
      { id: 26, type: 'gap', text: 'Solves energy ____ during peak times.', answer: 'DEMAND' },
    ]
  }
];
