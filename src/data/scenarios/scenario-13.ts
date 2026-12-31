import type { Scenario } from '@/types'
export const scenario13: Scenario = {
  id: 'scenario-13', number: 13, level: 2, title: 'Just Friends',
  category: 'boy-girl-relationships', environment: 'classroom', characters: ['lj', 'ava', 'sam'],
  sceneSetup: 'LJ told Ava he likes her. She listened, didn\'t laugh, and then said, clearly and kindly, "I think you\'re really cool, LJ. But I just want to be friends." They\'re both still in the classroom. Sam is in the hallway, absolutely not listening through the door.',
  pauseMoment: 'Ava is looking at LJ waiting to see how he takes it. This is the moment.',
  investigationClues: [
    { id: 's13-clue-01', type: 'face', characterId: 'ava', description: 'Ava\'s expression', hint: 'She said it clearly but she\'s not cold. She\'s watching LJ with something like respect.' },
    { id: 's13-clue-02', type: 'thought-bubble', characterId: 'lj', description: 'LJ\'s thought', hint: 'LJ thinks: "She was honest with me. She was kind about it. She deserves the same back."' },
    { id: 's13-clue-03', type: 'environment', description: 'The hallway', hint: 'Sam is definitely out there. LJ knows it. Ava probably does too.' },
  ],
  choices: [
    { id: 's13-choice-a', text: 'Say "That\'s okay — I\'m glad I said something" and mean it', quality: 'best', outcomeId: 's13-outcome-a' },
    { id: 's13-choice-b', text: 'Shrug and say "Whatever, it\'s fine" — don\'t give her the satisfaction', quality: 'poor', outcomeId: 's13-outcome-b' },
    { id: 's13-choice-c', text: 'Get quiet and leave without saying much', quality: 'okay', outcomeId: 's13-outcome-c' },
  ],
  outcomes: [
    { id: 's13-outcome-a', choiceId: 's13-choice-a', narratorText: '"That\'s okay. I\'m glad I said something." Ava\'s expression shifts — relief and respect at the same time. "Me too. You\'re easy to talk to." They walk out together. Sam pretends to be looking at his phone.', ljEmotion: 'confident', insightStarAwarded: true },
    { id: 's13-outcome-b', choiceId: 's13-choice-b', narratorText: '"Whatever, it\'s fine." It doesn\'t sound fine. Ava nods quietly and they both know the easy thing between them just got harder. The word "whatever" cost more than it gave.', ljEmotion: 'frustrated', insightStarAwarded: false },
    { id: 's13-outcome-c', choiceId: 's13-choice-c', narratorText: 'LJ nods and leaves. It wasn\'t rude — but the silence left something unfinished. The friendship is still there but it has a question mark on it now.', ljEmotion: 'sad', insightStarAwarded: false },
  ],
  reflection: { text: 'Accepting no with dignity is one of the most mature things a person can do. It keeps the door open for something real.', insightLabel: 'Dignity keeps doors open' },
  safespaceCheckEligible: false,
  caregiverDashboardNote: 'LJ practiced handling rejection with grace. Ask: "What do you think was the hardest part of that moment for LJ?"',
}
