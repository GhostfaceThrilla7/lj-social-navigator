import type { Scenario } from '@/types'
export const scenario09: Scenario = {
  id: 'scenario-09', number: 9, level: 2, title: 'Talking to Ava',
  category: 'boy-girl-relationships', environment: 'lunchroom', characters: ['lj', 'ava', 'sam', 'aj'],
  sceneSetup: 'Ava is sitting at a table with an empty seat next to her, reading. LJ has wanted to talk to her for a week but keeps finding reasons not to. Sam has noticed. AJ has been nudging LJ\'s arm for the last two minutes.',
  pauseMoment: 'Ava turns a page. The seat is still empty. Sam looks at LJ. AJ is practically vibrating.',
  investigationClues: [
    { id: 's09-clue-01', type: 'body-language', characterId: 'ava', description: 'Ava\'s posture', hint: 'She\'s relaxed, not closed off. She\'s not unfriendly.' },
    { id: 's09-clue-02', type: 'thought-bubble', characterId: 'lj', description: 'LJ\'s thought', hint: 'LJ is cycling through things to say and finding problems with all of them.' },
    { id: 's09-clue-03', type: 'body-language', characterId: 'sam', description: 'Sam\'s body language', hint: 'Sam takes one step toward the table. Like a suggestion.' },
    { id: 's09-clue-04', type: 'face', characterId: 'aj', description: 'AJ\'s expression', hint: 'AJ mouths the words "just go" at LJ.' },
  ],
  choices: [
    { id: 's09-choice-a', text: 'Walk over and ask a simple question — "Is this seat taken?"', quality: 'best', outcomeId: 's09-outcome-a' },
    { id: 's09-choice-b', text: 'Wait until a better moment — lunch is almost over anyway', quality: 'poor', outcomeId: 's09-outcome-b' },
    { id: 's09-choice-c', text: 'Ask Sam to go over first and see if Ava wants company', quality: 'okay', outcomeId: 's09-outcome-c' },
  ],
  outcomes: [
    { id: 's09-outcome-a', choiceId: 's09-choice-a', narratorText: '"Is this seat taken?" Ava looks up. "Nope." LJ sits. They talk for the rest of lunch — turns out they both like the same games. AJ sits on the other side and immediately starts telling Ava his opinions. Sam covers his face.', ljEmotion: 'happy', insightStarAwarded: true },
    { id: 's09-outcome-b', choiceId: 's09-choice-b', narratorText: 'LJ waits. The bell rings. Ava packs up her book. Another week goes by before LJ gets this close again.', ljEmotion: 'nervous', insightStarAwarded: false },
    { id: 's09-outcome-c', choiceId: 's09-choice-c', narratorText: 'Sam goes over. Ava glances at LJ across the lunchroom. "Is he going to come over or what?" LJ finally walks over. It worked — but it was a longer way around than it needed to be.', ljEmotion: 'nervous', insightStarAwarded: false },
  ],
  reflection: { text: 'A simple question is always enough to open a door. You don\'t need a perfect line — just a real one.', insightLabel: 'Simple is enough' },
  safespaceCheckEligible: false,
  caregiverDashboardNote: 'LJ practiced initiating connection in a healthy, age-appropriate way. Ask: "What do you think made LJ nervous?"',
}
