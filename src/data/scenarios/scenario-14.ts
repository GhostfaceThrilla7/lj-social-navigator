import type { Scenario } from '@/types'
export const scenario14: Scenario = {
  id: 'scenario-14', number: 14, level: 2, title: 'The Trip',
  category: 'kindness', environment: 'playground', characters: ['lj', 'mia', 'riley', 'aj'],
  sceneSetup: 'Mia tripped and went down hard — books everywhere, face red. Riley burst out laughing before she could stop herself. Not mean laughter — just surprised. But Mia heard it and is on the ground trying to collect her stuff, eyes down. AJ is already crouching to pick up a book.',
  pauseMoment: 'Mia hasn\'t looked up. Riley has stopped laughing and now looks mortified. AJ has one book and is looking at LJ.',
  investigationClues: [
    { id: 's14-clue-01', type: 'face', characterId: 'mia', description: 'Mia\'s expression', hint: 'Her jaw is tight. She\'s holding it together through sheer concentration on her books.' },
    { id: 's14-clue-02', type: 'face', characterId: 'riley', description: 'Riley\'s expression', hint: 'Riley genuinely feels terrible. Nothing is coming out when she opens her mouth.' },
    { id: 's14-clue-03', type: 'body-language', characterId: 'aj', description: 'What AJ is doing', hint: 'AJ has picked up one book and is holding it out to Mia. He\'s waiting for LJ to join him.' },
  ],
  emotionCheckin: { prompt: 'How is LJ feeling right now?', options: ['happy', 'nervous', 'confused', 'sad'] },
  choices: [
    { id: 's14-choice-a', text: 'Help pick up the books, act normal — give Mia a way out of the moment', quality: 'best', outcomeId: 's14-outcome-a' },
    { id: 's14-choice-b', text: 'Tell Riley she shouldn\'t have laughed', quality: 'okay', outcomeId: 's14-outcome-b' },
    { id: 's14-choice-c', text: 'Ask Mia if she\'s okay — make sure everyone knows LJ noticed', quality: 'okay', outcomeId: 's14-outcome-c' },
  ],
  outcomes: [
    { id: 's14-outcome-a', choiceId: 's14-choice-a', narratorText: 'LJ crouches, picks up two books, hands them over without comment. AJ does the same. Mia stands, brushes off. No speech. Just done. "Thanks." That was everything she needed.', ljEmotion: 'happy', insightStarAwarded: true },
    { id: 's14-outcome-b', choiceId: 's14-choice-b', narratorText: '"Riley, you shouldn\'t have laughed at her." Riley goes red. Mia looks up — now everyone is staring at her again. LJ meant well. But the spotlight is back on Mia when she needed it off.', ljEmotion: 'nervous', insightStarAwarded: false },
    { id: 's14-outcome-c', choiceId: 's14-choice-c', narratorText: '"Mia, are you okay?" Loud enough that nearby kids look over. Mia nods quickly. The checking-in was kind — the volume made it the opposite.', ljEmotion: 'confused', insightStarAwarded: false },
  ],
  reflection: { text: 'Sometimes the kindest thing is to help someone out of a bad moment without making it bigger.', insightLabel: 'Quiet kindness is the best kind' },
  safespaceCheckEligible: false,
  caregiverDashboardNote: 'LJ practiced quiet, effective kindness. Ask: "Why was the quiet version more helpful than the loud version?"',
}
