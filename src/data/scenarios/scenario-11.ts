import type { Scenario } from '@/types'
export const scenario11: Scenario = {
  id: 'scenario-11', number: 11, level: 2, title: 'The Look Away',
  category: 'friendship', environment: 'playground', characters: ['lj', 'kelly', 'sam'],
  sceneSetup: 'Kelly is hanging out with a group of older kids LJ doesn\'t know. She spots LJ and something shifts in her face — not unfriendly, but uncertain. She gives him a small wave but doesn\'t call him over. Sam is watching the whole thing.',
  pauseMoment: 'LJ caught the glance. The small wave was real. The not-calling-him-over was also real. Sam says quietly: "Did she just..."',
  investigationClues: [
    { id: 's11-clue-01', type: 'face', characterId: 'kelly', description: 'Kelly\'s expression', hint: 'She\'s not embarrassed of LJ — she looks like she\'s trying to manage two worlds at once.' },
    { id: 's11-clue-02', type: 'body-language', characterId: 'kelly', description: 'Kelly\'s posture', hint: 'Her body is angled toward the older kids but her face keeps coming back to LJ.' },
    { id: 's11-clue-03', type: 'thought-bubble', characterId: 'lj', description: 'LJ\'s thought', hint: 'LJ thinks: "She\'s not ignoring me. She\'s just navigating something. I know that feeling."' },
    { id: 's11-clue-04', type: 'body-language', characterId: 'sam', description: 'Sam\'s posture', hint: 'Sam is reading this differently — he looks mildly offended on LJ\'s behalf.' },
  ],
  choices: [
    { id: 's11-choice-a', text: 'Wave back, keep walking — catch up with Kelly later when she\'s free', quality: 'best', outcomeId: 's11-outcome-a' },
    { id: 's11-choice-b', text: 'Walk over and join the group anyway — she waved, that\'s an invitation', quality: 'okay', outcomeId: 's11-outcome-b' },
    { id: 's11-choice-c', text: 'Ignore the wave — if she wanted LJ there she would have called him over', quality: 'poor', outcomeId: 's11-outcome-c' },
  ],
  outcomes: [
    { id: 's11-outcome-a', choiceId: 's11-choice-a', narratorText: 'LJ waves back and keeps walking. After school Kelly finds him. "Hey — sorry about earlier, those kids are in my art class and it\'s complicated." LJ nods. "No worries." Reading the situation kept the friendship easy.', ljEmotion: 'confident', insightStarAwarded: true },
    { id: 's11-outcome-b', choiceId: 's11-choice-b', narratorText: 'LJ walks over. The older kids go quiet. Kelly smiles but it\'s tight. LJ stays too long trying to make it work. He leaves feeling worse than if he hadn\'t gone.', ljEmotion: 'nervous', insightStarAwarded: false },
    { id: 's11-outcome-c', choiceId: 's11-choice-c', narratorText: 'LJ doesn\'t wave back. Kelly sees it. Later she asks Sam if LJ is upset with her. Now there\'s a thing to fix that didn\'t need to exist.', ljEmotion: 'frustrated', insightStarAwarded: false },
  ],
  reflection: { text: 'Reading a situation before reacting keeps friendships strong. Not every moment needs to be pushed — some just need patience.', insightLabel: 'Patience protects friendships' },
  safespaceCheckEligible: false,
  caregiverDashboardNote: 'LJ practiced reading a social situation and not overreacting. Ask: "Have you ever been in Kelly\'s position?"',
}
