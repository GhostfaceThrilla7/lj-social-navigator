import type { Scenario } from '@/types'
export const scenario16: Scenario = {
  id: 'scenario-16', number: 16, level: 3, title: 'The Blocked Goal',
  category: 'bullying', environment: 'playground', characters: ['lj', 'trevor', 'sam'],
  sceneSetup: 'LJ and Sam are playing soccer. Trevor walks over, plants himself in front of the goal, and says "You\'re not allowed to play here." He crosses his arms and stares at LJ. Some other kids are watching.',
  pauseMoment: 'Trevor isn\'t moving. The other kids are watching. LJ\'s heart is beating faster.',
  investigationClues: [
    { id: 's16-clue-01', type: 'face', characterId: 'trevor', description: 'Trevor\'s expression', hint: 'Trevor is watching the kids nearby — he wants an audience.' },
    { id: 's16-clue-02', type: 'body-language', characterId: 'sam', description: 'Sam\'s posture', hint: 'Sam has gone quiet and is looking at LJ, waiting to see what happens.' },
    { id: 's16-clue-03', type: 'thought-bubble', characterId: 'lj', description: 'LJ\'s thought', hint: 'LJ thinks: "He wants me to get angry or run away. Both would make him feel like he won."' },
    { id: 's16-clue-04', type: 'environment', description: 'The watching kids', hint: 'The other kids are looking. Trevor needs an audience. Without a reaction, there\'s no show.' },
  ],
  emotionCheckin: { prompt: 'How is LJ feeling right now?', options: ['nervous', 'frustrated', 'confused', 'sad'] },
  choices: [
    { id: 's16-choice-a', text: 'Stay calm, say "We were here first," and keep playing around him', quality: 'best', outcomeId: 's16-outcome-a' },
    { id: 's16-choice-b', text: 'Get angry and yell at Trevor to move', quality: 'poor', outcomeId: 's16-outcome-b' },
    { id: 's16-choice-c', text: 'Walk away and find somewhere else to play', quality: 'okay', outcomeId: 's16-outcome-c' },
  ],
  outcomes: [
    { id: 's16-outcome-a', choiceId: 's16-choice-a', narratorText: 'LJ says it calmly and keeps playing. Trevor expected a reaction — he didn\'t get one. After a minute, without an audience, he walks away. Sam grins at LJ.', ljEmotion: 'confident', insightStarAwarded: true, patternLabel: 'Needs an audience' },
    { id: 's16-outcome-b', choiceId: 's16-choice-b', narratorText: 'LJ yells. Trevor smiles — this is exactly what he wanted. The other kids look over. Trevor has his audience now and isn\'t going anywhere.', ljEmotion: 'frustrated', insightStarAwarded: false },
    { id: 's16-outcome-c', choiceId: 's16-choice-c', narratorText: 'LJ and Sam leave. It\'s the safe choice, and sometimes that\'s right. But Trevor got what he wanted — he controlled the space. LJ feels it.', ljEmotion: 'sad', insightStarAwarded: false },
  ],
  reflection: { text: 'Staying calm and refusing to react is one of the most powerful responses to a bully. They need your reaction. Don\'t give it.', insightLabel: 'Don\'t give bullies the reaction they need' },
  safespaceCheckEligible: true,
  patternRecognition: 'Needs an audience — bullying stops when the audience disappears',
  caregiverDashboardNote: 'LJ encountered direct bullying behavior. Ask: "What do you think Trevor was hoping would happen?"',
}
