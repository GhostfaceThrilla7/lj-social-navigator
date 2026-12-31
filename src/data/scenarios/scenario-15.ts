import type { Scenario } from '@/types'
export const scenario15: Scenario = {
  id: 'scenario-15', number: 15, level: 3, title: 'The Popular Table',
  category: 'manipulation', environment: 'lunchroom', characters: ['lj', 'blake', 'sam'],
  sceneSetup: 'Blake slides into the seat next to LJ with a big smile. "Hey. You know that table by the window? The good one? I can get you a seat there every day." He pauses. "All you have to do is share your dessert with me. Every day." He says it like he\'s doing LJ a favor. Sam is at the other end and can\'t hear.',
  pauseMoment: 'Blake is still smiling, relaxed, waiting. Like this is the most natural offer in the world.',
  investigationClues: [
    { id: 's15-clue-01', type: 'face', characterId: 'blake', description: 'Blake\'s expression', hint: 'He looks friendly. Confident. Like he\'s already sure LJ will say yes. That certainty is worth noticing.' },
    { id: 's15-clue-02', type: 'thought-bubble', characterId: 'lj', description: 'LJ\'s first thought', hint: 'LJ thinks: "That table does look good." Then: "Wait — why does he need my dessert every day?"' },
    { id: 's15-clue-03', type: 'thought-bubble', characterId: 'lj', description: 'LJ\'s second thought', hint: 'LJ thinks: "If I say yes today, what does he ask for next week?"' },
    { id: 's15-clue-04', type: 'body-language', characterId: 'sam', description: 'Sam from across the table', hint: 'Sam has noticed Blake is talking to LJ. He can\'t hear but he\'s watching.' },
  ],
  choices: [
    { id: 's15-choice-a', text: 'Say no — "I\'m good where I am, thanks though"', quality: 'best', outcomeId: 's15-outcome-a' },
    { id: 's15-choice-b', text: 'Say yes — a good seat every day is worth one dessert', quality: 'poor', outcomeId: 's15-outcome-b' },
    { id: 's15-choice-c', text: 'Ask why Blake needs the dessert — understand the deal first', quality: 'okay', outcomeId: 's15-outcome-c' },
  ],
  outcomes: [
    { id: 's15-outcome-a', choiceId: 's15-choice-a', narratorText: '"I\'m good where I am — but thanks." Blake\'s smile stays but something behind it shifts. "Cool." He moves on. Sam comes over. "What was that about?" LJ shrugs. "Nothing." And it really was nothing.', ljEmotion: 'confident', insightStarAwarded: true, patternLabel: 'False trade' },
    { id: 's15-outcome-b', choiceId: 's15-choice-b', narratorText: 'LJ says yes. Day one, good table. Day two, good table — and Blake asks for the drink too. Day three Blake mentions he could lose LJ\'s seat if he doesn\'t bring a snack from home. The cost keeps rising.', ljEmotion: 'frustrated', insightStarAwarded: false },
    { id: 's15-outcome-c', choiceId: 's15-choice-c', narratorText: '"Why do you need my dessert?" Blake laughs. "Does it matter?" LJ sits with the fact that Blake won\'t answer the question — and that tells him everything.', ljEmotion: 'nervous', insightStarAwarded: false },
  ],
  reflection: { text: 'Real friendship is never a transaction. When someone offers you something in exchange for something else — every day, on their terms — that\'s not friendship.', insightLabel: 'Real friendship has no price tag' },
  safespaceCheckEligible: true,
  patternRecognition: 'False trade — the offer looks good but the cost keeps growing',
  caregiverDashboardNote: 'LJ encountered a manipulation pattern involving a social trade. Ask: "What was Blake actually getting out of that deal?"',
}
