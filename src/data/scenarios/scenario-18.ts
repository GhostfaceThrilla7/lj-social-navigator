import type { Scenario } from '@/types'
export const scenario18: Scenario = {
  id: 'scenario-18', number: 18, level: 3, title: 'In Front of Everyone',
  category: 'boy-girl-relationships', environment: 'playground', characters: ['lj', 'ava', 'trevor', 'sam', 'aj'],
  sceneSetup: 'LJ asked Ava if she wanted to play basketball. Normal. Easy. But Trevor heard it and now he\'s doing a loud voice at the nearby kids: "Ooooh LJ asked Ava to play, LJ likes Ava—" He\'s drawing a crowd. Ava has gone still. Sam is watching LJ. AJ has his arms crossed and is staring Trevor down.',
  pauseMoment: 'Trevor is grinning, waiting for LJ to react. The kids nearby are watching. Ava is looking at LJ.',
  investigationClues: [
    { id: 's18-clue-01', type: 'face', characterId: 'trevor', description: 'Trevor\'s expression', hint: 'He wants a reaction. The louder LJ\'s reaction, the more Trevor gets what he came for.' },
    { id: 's18-clue-02', type: 'face', characterId: 'ava', description: 'Ava\'s expression', hint: 'Ava is watching LJ carefully. Not embarrassed — assessing. She wants to see how he handles this.' },
    { id: 's18-clue-03', type: 'body-language', characterId: 'aj', description: 'AJ\'s posture', hint: 'AJ is standing with his arms crossed, staring at Trevor with the energy of someone much larger.' },
    { id: 's18-clue-04', type: 'thought-bubble', characterId: 'lj', description: 'LJ\'s thought', hint: 'LJ thinks: "I asked a person to play basketball. That\'s it. I\'m not ashamed of that."' },
  ],
  emotionCheckin: { prompt: 'How is LJ feeling right now?', options: ['frustrated', 'confident', 'nervous', 'sad'] },
  choices: [
    { id: 's18-choice-a', text: 'Look at Ava and ask "So do you want to play?" — ignore Trevor completely', quality: 'best', outcomeId: 's18-outcome-a' },
    { id: 's18-choice-b', text: 'Tell Trevor to mind his own business', quality: 'okay', outcomeId: 's18-outcome-b' },
    { id: 's18-choice-c', text: 'Laugh it off and say "Whatever man" — defuse it', quality: 'okay', outcomeId: 's18-outcome-c' },
  ],
  outcomes: [
    { id: 's18-outcome-a', choiceId: 's18-choice-a', narratorText: 'LJ looks at Ava. "So — do you want to play?" Ava holds his gaze for one second. Then: "Yeah." They walk toward the court. Trevor\'s audience drifts away without the reaction they came for. AJ follows, still staring Trevor down.', ljEmotion: 'confident', insightStarAwarded: true },
    { id: 's18-outcome-b', choiceId: 's18-choice-b', narratorText: '"Mind your own business, Trevor." Trevor grins — he got a reaction. Now it\'s a back and forth in front of everyone. The moment with Ava is buried under it.', ljEmotion: 'frustrated', insightStarAwarded: false },
    { id: 's18-outcome-c', choiceId: 's18-choice-c', narratorText: '"Whatever man." It defuses but it also distances LJ from what he actually did — ask someone to play basketball. The laugh-off suggests there was something to be embarrassed about.', ljEmotion: 'nervous', insightStarAwarded: false },
  ],
  reflection: { text: 'Asking someone to spend time with you is never something to be ashamed of. The person who tries to make it weird is the one with the problem.', insightLabel: 'There\'s nothing to be ashamed of' },
  safespaceCheckEligible: true,
  patternRecognition: 'Public embarrassment of normal behavior — needs an audience',
  caregiverDashboardNote: 'LJ faced public teasing for normal behavior. Ask: "What gave LJ the confidence to just keep going?"',
}
