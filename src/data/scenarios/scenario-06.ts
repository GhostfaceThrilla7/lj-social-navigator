import type { Scenario } from '@/types'
export const scenario06: Scenario = {
  id: 'scenario-06', number: 6, level: 1, title: 'The Invisible Bubble',
  category: 'personal-space', environment: 'playground', characters: ['lj', 'mia', 'aj'],
  sceneSetup: 'LJ and Mia are talking near the swings. LJ keeps taking small steps forward as he talks — not on purpose, just habit. Each time he steps closer, Mia takes a small step back. AJ is nearby and has definitely noticed.',
  pauseMoment: 'Mia has stepped back three times now. Her back is almost at the fence. She still hasn\'t said anything but she\'s gone quiet.',
  investigationClues: [
    { id: 's06-clue-01', type: 'body-language', characterId: 'mia', description: 'Mia\'s movement pattern', hint: 'Every time LJ steps forward, Mia steps back the same amount.' },
    { id: 's06-clue-02', type: 'face', characterId: 'mia', description: 'Mia\'s expression', hint: 'She was talking easily a minute ago. Now she\'s giving shorter answers.' },
    { id: 's06-clue-03', type: 'body-language', characterId: 'aj', description: 'What AJ is doing', hint: 'AJ is watching with wide eyes and has subtly moved himself farther away to demonstrate something.' },
    { id: 's06-clue-04', type: 'thought-bubble', characterId: 'lj', description: 'LJ\'s thought', hint: 'LJ suddenly realizes: "Wait — how far have we moved from where we started?"' },
  ],
  emotionCheckin: { prompt: 'How is LJ feeling right now?', options: ['confused', 'nervous', 'happy', 'frustrated'] },
  choices: [
    { id: 's06-choice-a', text: 'Take two steps back and give Mia more room', quality: 'best', outcomeId: 's06-outcome-a' },
    { id: 's06-choice-b', text: 'Stay where LJ is — he didn\'t mean anything by it', quality: 'poor', outcomeId: 's06-outcome-b' },
    { id: 's06-choice-c', text: 'Ask Mia if she\'s okay — maybe something else is wrong', quality: 'okay', outcomeId: 's06-outcome-c' },
  ],
  outcomes: [
    { id: 's06-outcome-a', choiceId: 's06-choice-a', narratorText: 'LJ steps back. Mia\'s shoulders drop slightly — the tightness gone. She starts talking again, easier now. AJ gives LJ a small nod. Sometimes the fix is just moving your feet.', ljEmotion: 'confident', insightStarAwarded: true },
    { id: 's06-outcome-b', choiceId: 's06-choice-b', narratorText: 'LJ stays put. Mia runs out of fence. She makes an excuse and leaves. LJ watches her go, genuinely confused about what happened.', ljEmotion: 'confused', insightStarAwarded: false },
    { id: 's06-outcome-c', choiceId: 's06-choice-c', narratorText: '"Are you okay?" Mia blinks. "Yeah, I just... need a little more room I think." Now LJ understands. He steps back. It helps — but asking first meant she had to say it out loud.', ljEmotion: 'nervous', insightStarAwarded: false },
  ],
  reflection: { text: 'Everyone has an invisible bubble. Reading the signals before someone has to say it out loud is how you show you\'re paying attention.', insightLabel: 'Read the room before they speak' },
  safespaceCheckEligible: false,
  caregiverDashboardNote: 'LJ learned to read nonverbal signals about personal space. Ask: "How do you think Mia felt before LJ noticed?"',
}
