import type { Scenario } from '@/types'
export const scenario10: Scenario = {
  id: 'scenario-10', number: 10, level: 2, title: 'That\'s Not What I Said',
  category: 'emotional-regulation', environment: 'classroom', characters: ['lj', 'riley', 'ms-brookes', 'aj'],
  sceneSetup: 'Ms. Brookes asks the class to share ideas. Riley\'s hand shoots up. "LJ said people bully because they\'re jealous." LJ\'s jaw drops. That is not what he said. He said people bully because they want control. The class is looking at him. AJ is already shaking his head.',
  pauseMoment: 'Riley is smiling, proud of herself. Ms. Brookes is looking at LJ to confirm. AJ has a very specific expression.',
  investigationClues: [
    { id: 's10-clue-01', type: 'face', characterId: 'riley', description: 'Riley\'s expression', hint: 'She genuinely believes this is what LJ said. She just misremembered.' },
    { id: 's10-clue-02', type: 'face', characterId: 'ms-brookes', description: 'Ms. Brookes\'s expression', hint: 'She\'s waiting. She looks interested — not like she\'s judging.' },
    { id: 's10-clue-03', type: 'thought-bubble', characterId: 'lj', description: 'LJ\'s thought', hint: 'LJ thinks: "I can correct this without making Riley feel bad. If I stay calm, this is easy."' },
    { id: 's10-clue-04', type: 'face', characterId: 'aj', description: 'AJ\'s expression', hint: 'AJ is doing the face that means: don\'t blow up, you\'ve got this.' },
  ],
  emotionCheckin: { prompt: 'How is LJ feeling right now?', options: ['frustrated', 'nervous', 'confused', 'confident'] },
  choices: [
    { id: 's10-choice-a', text: 'Calmly say "Actually what I said was a little different — I think it\'s more about wanting control"', quality: 'best', outcomeId: 's10-outcome-a' },
    { id: 's10-choice-b', text: 'Say "That\'s not what I said at all" — the class should know', quality: 'okay', outcomeId: 's10-outcome-b' },
    { id: 's10-choice-c', text: 'Let it go — correcting her will just make things awkward', quality: 'poor', outcomeId: 's10-outcome-c' },
  ],
  outcomes: [
    { id: 's10-outcome-a', choiceId: 's10-choice-a', narratorText: '"Actually I think what I said was a little different — it\'s more about wanting control than jealousy." Riley blinks. "Oh — yeah that does make more sense." Ms. Brookes nods. Riley doesn\'t feel bad. The record is set straight.', ljEmotion: 'confident', insightStarAwarded: true },
    { id: 's10-outcome-b', choiceId: 's10-choice-b', narratorText: '"That\'s not what I said at all." The sharpness lands harder than LJ meant. Riley goes red. The correction was right — the delivery made it harder than it needed to be.', ljEmotion: 'frustrated', insightStarAwarded: false },
    { id: 's10-outcome-c', choiceId: 's10-choice-c', narratorText: 'LJ says nothing. For the rest of class, LJ\'s wrong idea is on the whiteboard. It bothers him more than the correction would have.', ljEmotion: 'sad', insightStarAwarded: false },
  ],
  reflection: { text: 'Staying calm while correcting is what gets the truth heard. Anger turns a simple correction into a confrontation.', insightLabel: 'Calm corrections land better' },
  safespaceCheckEligible: false,
  caregiverDashboardNote: 'LJ practiced correcting a misquote calmly. Ask: "Why was it important to correct Riley? What was the easy way out?"',
}
