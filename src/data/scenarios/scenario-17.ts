import type { Scenario } from '@/types'
export const scenario17: Scenario = {
  id: 'scenario-17', number: 17, level: 3, title: 'The Test',
  category: 'honesty', environment: 'classroom', characters: ['lj', 'blake', 'ms-brookes'],
  sceneSetup: 'Ms. Brookes pulls LJ aside after class. "LJ — your test and Blake\'s have some identical answers, including the same unusual mistake on question 7. Can you help me understand that?" Blake is across the room, watching. He\'s the one who copied. LJ knows it.',
  pauseMoment: 'Ms. Brookes is waiting. Blake is watching from across the room. LJ knows the truth.',
  investigationClues: [
    { id: 's17-clue-01', type: 'face', characterId: 'ms-brookes', description: 'Ms. Brookes\'s expression', hint: 'She\'s not accusing LJ — she\'s asking. She wants to give LJ a chance to tell her what happened.' },
    { id: 's17-clue-02', type: 'face', characterId: 'blake', description: 'Blake\'s expression from across the room', hint: 'Blake looks neutral — relaxed even. He knows how to wait and see which way things go.' },
    { id: 's17-clue-03', type: 'thought-bubble', characterId: 'lj', description: 'LJ\'s thought', hint: 'LJ thinks: "If I say nothing, Blake gets away with it. If I say it wrong, it becomes bigger than it needs to be."' },
  ],
  choices: [
    { id: 's17-choice-a', text: 'Tell the truth clearly — "I didn\'t share my test. Blake sat next to me and I didn\'t realize he was copying."', quality: 'best', outcomeId: 's17-outcome-a' },
    { id: 's17-choice-b', text: 'Say "I don\'t know how that happened" — let Ms. Brookes figure it out', quality: 'okay', outcomeId: 's17-outcome-b' },
    { id: 's17-choice-c', text: 'Cover for Blake — it\'ll cause more problems to say something', quality: 'poor', outcomeId: 's17-outcome-c' },
  ],
  outcomes: [
    { id: 's17-outcome-a', choiceId: 's17-choice-a', narratorText: '"I didn\'t share my test. Blake was sitting next to me — I didn\'t realize he was looking." Ms. Brookes nods slowly. "Thank you, LJ." Blake leaves without looking at LJ. It was uncomfortable. It was also right.', ljEmotion: 'confident', insightStarAwarded: true },
    { id: 's17-outcome-b', choiceId: 's17-choice-b', narratorText: '"I don\'t know how that happened." Ms. Brookes studies LJ. "Okay." She doesn\'t push. But she also doesn\'t fully believe him — and LJ knows it.', ljEmotion: 'nervous', insightStarAwarded: false },
    { id: 's17-outcome-c', choiceId: 's17-choice-c', narratorText: '"We studied together." The lie is thin and they both know it. Blake gets away with it this time. LJ walks home with the weight of knowing he helped that happen.', ljEmotion: 'sad', insightStarAwarded: false },
  ],
  reflection: { text: 'The truth said clearly and without drama is almost always the right move. It protects you and it\'s fair.', insightLabel: 'Clear truth is the cleanest answer' },
  safespaceCheckEligible: true,
  patternRecognition: 'Letting someone else carry the consequences of their own choices',
  caregiverDashboardNote: 'LJ faced pressure to cover for someone. Ask: "What would have happened if Ms. Brookes decided LJ shared the test?"',
}
