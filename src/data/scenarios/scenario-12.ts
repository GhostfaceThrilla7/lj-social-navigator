import type { Scenario } from '@/types'
export const scenario12: Scenario = {
  id: 'scenario-12', number: 12, level: 2, title: 'Sam\'s Lunch',
  category: 'peer-pressure', environment: 'lunchroom', characters: ['lj', 'leo', 'sam', 'aj'],
  sceneSetup: 'Leo keeps grabbing food off Sam\'s tray — not asking, just taking. "You weren\'t eating that." Sam hasn\'t said anything. AJ is watching from the end of the table, his own tray pulled close to his chest.',
  pauseMoment: 'Sam\'s lunch is half gone. He still hasn\'t said anything. Leo reaches for something else. AJ looks at LJ.',
  investigationClues: [
    { id: 's12-clue-01', type: 'face', characterId: 'sam', description: 'Sam\'s expression', hint: 'Sam looks tired, not angry. Like this has happened before and he doesn\'t know how to stop it.' },
    { id: 's12-clue-02', type: 'face', characterId: 'leo', description: 'Leo\'s expression', hint: 'Leo is laughing and talking. He genuinely might not realize how much he\'s taken.' },
    { id: 's12-clue-03', type: 'face', characterId: 'aj', description: 'AJ\'s expression', hint: 'AJ has his tray gripped with both hands. He knows exactly what\'s happening.' },
    { id: 's12-clue-04', type: 'thought-bubble', characterId: 'lj', description: 'LJ\'s thought', hint: 'LJ thinks: "Sam isn\'t going to say anything. Someone else has to."' },
  ],
  emotionCheckin: { prompt: 'How is LJ feeling right now?', options: ['nervous', 'frustrated', 'confident', 'sad'] },
  choices: [
    { id: 's12-choice-a', text: 'Say something light but clear — "Yo Leo, let him eat"', quality: 'best', outcomeId: 's12-outcome-a' },
    { id: 's12-choice-b', text: 'Tell Sam quietly to just say something himself', quality: 'okay', outcomeId: 's12-outcome-b' },
    { id: 's12-choice-c', text: 'Stay out of it — it\'s between Leo and Sam', quality: 'poor', outcomeId: 's12-outcome-c' },
  ],
  outcomes: [
    { id: 's12-outcome-a', choiceId: 's12-choice-a', narratorText: '"Yo Leo — let him eat." Said easy, no anger. Leo looks up, looks at Sam\'s tray, and seems surprised. "Oh — my bad, Sam." Sam relaxes. AJ slides his own tray back toward the center. Small words. Big shift.', ljEmotion: 'confident', insightStarAwarded: true },
    { id: 's12-outcome-b', choiceId: 's12-choice-b', narratorText: 'LJ leans to Sam. "Just tell him." Sam shakes his head slightly. He can\'t. Passing the problem back to Sam doesn\'t solve it.', ljEmotion: 'nervous', insightStarAwarded: false },
    { id: 's12-outcome-c', choiceId: 's12-choice-c', narratorText: 'LJ doesn\'t get involved. Leo takes one more thing. Sam quietly pushes the rest of his lunch to the middle like an offering. LJ finishes his meal without tasting it.', ljEmotion: 'sad', insightStarAwarded: false },
  ],
  reflection: { text: 'Speaking up for a friend doesn\'t have to be loud to be powerful. Sometimes a few calm words are all it takes.', insightLabel: 'Small words, big shift' },
  safespaceCheckEligible: false,
  caregiverDashboardNote: 'LJ practiced intervening to support a friend. Ask: "Why do you think Sam didn\'t say anything himself?"',
}
