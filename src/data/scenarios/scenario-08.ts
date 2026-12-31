import type { Scenario } from '@/types'
export const scenario08: Scenario = {
  id: 'scenario-08', number: 8, level: 2, title: 'The Dare',
  category: 'peer-pressure', environment: 'playground', characters: ['lj', 'leo', 'sam', 'aj'],
  sceneSetup: 'Leo is on top of the monkey bars, grinning. "LJ — I dare you to jump from here. It\'s not even that high." Sam is watching. AJ is on the ground below, looking up with enormous eyes. The other kids nearby have stopped to watch.',
  pauseMoment: 'Leo is still grinning. The other kids are waiting. AJ looks nervous.',
  investigationClues: [
    { id: 's08-clue-01', type: 'face', characterId: 'leo', description: 'Leo\'s expression', hint: 'Leo is laughing — he genuinely thinks this is fun. He just hasn\'t thought it through.' },
    { id: 's08-clue-02', type: 'body-language', characterId: 'sam', description: 'Sam\'s posture', hint: 'Sam is very still. He\'s not cheering. He\'s waiting to see what LJ does.' },
    { id: 's08-clue-03', type: 'face', characterId: 'aj', description: 'AJ\'s expression', hint: 'AJ is looking at the ground below the bars. Then at LJ. He shakes his head very slightly.' },
    { id: 's08-clue-04', type: 'thought-bubble', characterId: 'lj', description: 'LJ\'s thought', hint: 'LJ thinks: "Do I actually want to do this — or do I just not want to look like I won\'t?"' },
  ],
  emotionCheckin: { prompt: 'How is LJ feeling right now?', options: ['nervous', 'frustrated', 'confused', 'confident'] },
  choices: [
    { id: 's08-choice-a', text: 'Say "Nah, I\'m good" and walk away without explaining', quality: 'best', outcomeId: 's08-outcome-a' },
    { id: 's08-choice-b', text: 'Jump — LJ doesn\'t want to seem scared', quality: 'poor', outcomeId: 's08-outcome-b' },
    { id: 's08-choice-c', text: 'Tell Leo it\'s a bad idea and explain why', quality: 'okay', outcomeId: 's08-outcome-c' },
  ],
  outcomes: [
    { id: 's08-outcome-a', choiceId: 's08-choice-a', narratorText: '"Nah, I\'m good." LJ walks away. Leo shrugs and jumps himself, lands fine. Sam falls in beside LJ. "Good call." AJ runs over and bumps LJ\'s fist. Not doing the dare didn\'t cost LJ anything.', ljEmotion: 'confident', insightStarAwarded: true },
    { id: 's08-outcome-b', choiceId: 's08-choice-b', narratorText: 'LJ climbs up and jumps. He lands hard, ankle twisting slightly. Enough to sting for the rest of the day. Leo winces. "Yo, you good?" The dare is forgotten. The ankle isn\'t.', ljEmotion: 'frustrated', insightStarAwarded: false },
    { id: 's08-outcome-c', choiceId: 's08-choice-c', narratorText: 'LJ explains why it\'s risky. Leo listens, sort of. "You\'re overthinking it." The other kids drift away. Right reasoning — but explaining himself to a dare wasn\'t necessary.', ljEmotion: 'nervous', insightStarAwarded: false },
  ],
  reflection: { text: 'Saying no to a dare means knowing the difference between what you want and what someone else wants you to want.', insightLabel: 'Your choice doesn\'t need a reason' },
  safespaceCheckEligible: false,
  caregiverDashboardNote: 'LJ practiced resisting peer pressure without over-explaining. Ask: "Why do you think LJ almost did it even though he didn\'t really want to?"',
}
