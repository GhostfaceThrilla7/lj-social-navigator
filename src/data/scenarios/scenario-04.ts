import type { Scenario } from '@/types'
export const scenario04: Scenario = {
  id: 'scenario-04', number: 4, level: 1, title: 'The Drawing',
  category: 'honesty', environment: 'classroom', characters: ['lj', 'riley', 'aj'],
  sceneSetup: 'Riley has just finished a drawing and slides it in front of LJ, beaming. "What do you think? Be honest." LJ looks at it. It\'s not very good. But Riley is so proud. AJ leans over from the next desk, takes one look, and raises both eyebrows at LJ.',
  pauseMoment: 'Riley is waiting. Her smile is wide. AJ is watching to see what LJ says.',
  investigationClues: [
    { id: 's04-clue-01', type: 'face', characterId: 'riley', description: 'Riley\'s expression', hint: 'She really means "be honest" — but her eyes are hopeful, not braced.' },
    { id: 's04-clue-02', type: 'thought-bubble', characterId: 'lj', description: 'LJ\'s thought', hint: 'LJ thinks: "There has to be something true I can say that\'s also kind."' },
    { id: 's04-clue-03', type: 'face', characterId: 'aj', description: 'AJ\'s expression', hint: 'AJ is trying very hard not to laugh. LJ gives him a look.' },
  ],
  emotionCheckin: { prompt: 'How is LJ feeling right now?', options: ['nervous', 'confused', 'happy', 'frustrated'] },
  choices: [
    { id: 's04-choice-a', text: 'Find something specific and true to say — "I love how much energy this has"', quality: 'best', outcomeId: 's04-outcome-a' },
    { id: 's04-choice-b', text: 'Just say "It\'s great!" and leave it at that', quality: 'okay', outcomeId: 's04-outcome-b' },
    { id: 's04-choice-c', text: 'Tell her exactly what\'s wrong with it — she did say be honest', quality: 'poor', outcomeId: 's04-outcome-c' },
  ],
  outcomes: [
    { id: 's04-outcome-a', choiceId: 's04-choice-a', narratorText: '"I love how much energy this has — like everything is moving." Riley looks at her drawing again, then back at LJ. "Yeah! That\'s exactly what I was going for." AJ nods slowly like he\'s impressed.', ljEmotion: 'confident', insightStarAwarded: true },
    { id: 's04-outcome-b', choiceId: 's04-choice-b', narratorText: '"It\'s great!" Riley smiles, but only for a second. "You really think so?" She can tell it wasn\'t quite real.', ljEmotion: 'nervous', insightStarAwarded: false },
    { id: 's04-outcome-c', choiceId: 's04-choice-c', narratorText: 'LJ points out the wonky proportions. Riley\'s smile disappears. She takes the drawing back quietly. AJ stares at LJ. Being honest and being kind aren\'t the same thing.', ljEmotion: 'sad', insightStarAwarded: false },
  ],
  reflection: { text: 'Honesty means finding something true and kind to say at the same time. Both matter.', insightLabel: 'True and kind can coexist' },
  safespaceCheckEligible: false,
  caregiverDashboardNote: 'LJ navigated the tension between honesty and kindness. Ask: "What do you think Riley actually needed to hear?"',
}
