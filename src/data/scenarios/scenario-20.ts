import type { Scenario } from '@/types'
export const scenario20: Scenario = {
  id: 'scenario-20', number: 20, level: 3, title: 'The Moment That Matters',
  category: 'bullying', environment: 'playground', characters: ['lj', 'trevor', 'sam', 'kelly'],
  sceneSetup: 'Trevor is making fun of Kelly in front of a group of kids. Kelly looks like she wants to disappear. Sam is nearby but frozen, unsure what to do. LJ is watching from a few feet away. This is the moment.',
  pauseMoment: 'Kelly\'s eyes find LJ\'s. Not asking for anything. Just — there. Sam is looking at LJ too.',
  investigationClues: [
    { id: 's20-clue-01', type: 'face', characterId: 'kelly', description: 'Kelly\'s expression', hint: 'Kelly is trying to hold it together. There\'s a small flicker of hope when she sees LJ.' },
    { id: 's20-clue-02', type: 'face', characterId: 'trevor', description: 'Trevor\'s expression', hint: 'Trevor is watching the crowd. He\'s performing — he needs everyone to watch.' },
    { id: 's20-clue-03', type: 'body-language', characterId: 'sam', description: 'Sam\'s posture', hint: 'Sam is frozen but looking at LJ. Sam will follow LJ\'s lead.' },
    { id: 's20-clue-04', type: 'thought-bubble', characterId: 'lj', description: 'LJ\'s thought', hint: 'LJ thinks: "Trevor needs the crowd. If we don\'t give him one, there\'s no show."' },
    { id: 's20-clue-05', type: 'environment', description: 'The watching kids', hint: 'The other kids look uncertain — they\'re not enjoying this, they just don\'t know what to do.' },
  ],
  emotionCheckin: { prompt: 'How is LJ feeling right now?', options: ['nervous', 'confident', 'frustrated', 'sad'] },
  choices: [
    { id: 's20-choice-a', text: 'Walk over to Kelly calmly, say "Hey Kelly, want to come play with us?" and signal Sam to follow', quality: 'best', outcomeId: 's20-outcome-a' },
    { id: 's20-choice-b', text: 'Confront Trevor directly and tell him to stop', quality: 'okay', outcomeId: 's20-outcome-b' },
    { id: 's20-choice-c', text: 'Stay out of it — getting involved might make things worse', quality: 'poor', outcomeId: 's20-outcome-c' },
  ],
  outcomes: [
    { id: 's20-outcome-a', choiceId: 's20-choice-a', narratorText: 'LJ walks over, calm and steady. "Hey Kelly, want to come play?" Sam follows. One by one, the other kids drift away. Without an audience, Trevor has nothing. Kelly walks with LJ. That was everything.', ljEmotion: 'confident', insightStarAwarded: true, patternLabel: 'Remove the audience' },
    { id: 's20-outcome-b', choiceId: 's20-choice-b', narratorText: 'LJ confronts Trevor. Trevor leans into it — now he has a fight to perform. It takes longer to resolve, and Kelly is still in the middle of it. It was brave. It just gave Trevor more stage.', ljEmotion: 'frustrated', insightStarAwarded: false },
    { id: 's20-outcome-c', choiceId: 's20-choice-c', narratorText: 'LJ stays back. Trevor keeps going. Kelly stands alone in it. Later, LJ sees Kelly walking home by herself. The feeling stays with LJ for a long time.', ljEmotion: 'sad', insightStarAwarded: false },
  ],
  reflection: { text: 'Trevor needed an audience. When LJ and Sam refused to give him one — and gave Kelly somewhere to go instead — they took away the one thing Trevor needed most.', insightLabel: 'The bravest move is a quiet one' },
  doubleInsightStar: true,
  safespaceCheckEligible: true,
  patternRecognition: 'Remove the audience — bystanders have more power than they think',
  caregiverDashboardNote: 'LJ used everything learned across all 20 scenarios in one moment. Ask: "What do you think Kelly felt when LJ walked over?"',
}
