
import { TestSection, NexusColor } from './types';

export const NEXUS_CONTENT: TestSection[] = [
  {
    id: 'test-1',
    title: 'Dreams & Regret',
    subtitle: 'TEST 1: PSYCHOLOGY',
    color: NexusColor.Gold,
    vocab: [
      { 
        word: 'Palliative Care', 
        definition: 'Specialized medical care for people living with a serious illness.', 
        example: 'Palliative care focuses on providing relief from the symptoms and stress of the illness.',
        timeline: 'Term coined by Dr. Balfour Mount in 1974 to describe specialized care systems.',
        quizQuestion: 'What is the primary goal of Palliative Care?',
        quizOptions: ['Curing the disease', 'Symptom relief and quality of life', 'Surgery', 'Standard physical therapy'],
        quizAnswer: 'Symptom relief and quality of life'
      },
      { 
        word: 'Outlandish', 
        definition: 'Looking or sounding bizarre or unfamiliar.', 
        example: 'The designer presented several outlandish outfits on the runway.',
        timeline: 'Derived from Old English "utlendisc" meaning from another land.',
        quizQuestion: 'Which word is a synonym for Outlandish?',
        quizOptions: ['Ordinary', 'Eccentric', 'Sustainable', 'Efficient'],
        // Added missing opening quote to 'Eccentric'
        quizAnswer: 'Eccentric'
      }
    ],
    grammarFocus: {
      topic: 'The Logic of Regret',
      description: 'The construction "I wish I had(n\'t)" creates a counter-factual reality.',
      logic: 'It reverses the past. "I wish I had worked less" = "I worked too much".',
      kahootQuestion: 'True or False: "I wish I hadn\'t eaten" means I am hungry right now.',
      kahootAnswer: 'False',
      quizQuestion: 'Correct this: "I wish I didnt worked so hard."',
      quizAnswer: 'I wish I hadn\'t worked so hard.'
    },
    questions: [
      { id: 1, type: 'gap', text: 'Former Profession: ____', answer: 'NURSE' },
      { id: 2, type: 'gap', text: 'Most common regret: Wishing they hadn\'t ____ so hard.', answer: 'WORKED' }
    ]
  },
  {
    id: 'test-2',
    title: 'Work Culture',
    subtitle: 'TEST 2: SOCIOLOGY',
    color: NexusColor.Cyan,
    vocab: [
      { 
        word: 'Burnout', 
        definition: 'Physical or mental collapse caused by overwork or stress.', 
        example: 'The high-pressure environment led many employees to experience burnout.',
        timeline: 'First characterized as a psychological phenomenon by Herbert Freudenberger in 1974.',
        quizQuestion: 'Burnout is primarily caused by which of the following?',
        quizOptions: ['Lack of food', 'Prolonged stress and overwork', 'Exercise', 'Sleeping too much'],
        quizAnswer: 'Prolonged stress and overwork'
      }
    ],
    grammarFocus: {
      topic: 'Passive Voice in Corporate Policy',
      description: 'Used to emphasize the action rather than the person performing it.',
      logic: '"Productivity must be maintained" distances the speaker from the demand.',
      kahootQuestion: 'Identify the Passive Voice: A) They maintain it. B) It is maintained.',
      kahootAnswer: 'B',
      quizQuestion: 'Rewrite "We must finish the project" in passive voice.',
      quizAnswer: 'The project must be finished.'
    },
    questions: [
      { id: 11, type: 'gap', text: 'Introduced 5-day week: ____', answer: 'HENRY FORD' },
      { id: 20, type: 'gap', text: 'Staff vote was ____ (Everyone agreed).', answer: 'UNANIMOUS' }
    ]
  }
];