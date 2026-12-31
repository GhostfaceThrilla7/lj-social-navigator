import type { Scenario } from '@/types'
export const scenario03: Scenario = {
  id: 'scenario-03', number: 3, level: 1, title: 'The Basketball',
  category: 'friendship', environment: 'playground', characters: ['lj', 'sam', 'aj'],
  sceneSetup: "Sam has the only basketball on the playground and is shooting around by himself. LJ wants to play. AJ is sitting on the bench nearby, feet swinging, watching them both.",
  pauseMoment: "Sam hasn't offered. LJ hasn't asked. AJ is watching to see what LJ does.",
  investigationClues: [
    { id: 's03-clue-01', type: 'body-language', characterId: 'sam', description: "Sam's body language", hint: "Sam keeps glancing at LJ between shots. He hasn't said anything, but he's noticed LJ standing there." },
    { id: 's03-clue-02', type: 'face', characterId: 'sam', description: "Sam's expression", hint: "Sam looks neutral — not unfriendly, just focused on what he's doing." },
    { id: 's03-clue-03', type: 'thought-bubble', characterId: 'lj', description: "LJ's thought", hint: 'LJ thinks: "I could just ask. The worst he can say is no."' },
    { id: 's03-clue-04', type: 'body-language', characterId: 'aj', description: "AJ's body language", hint: "AJ's feet have stopped swinging. He's leaning forward a little, waiting." },
  ],
  choices: [
    { id: 's03-choice-a', text: 'Walk over and ask Sam if he wants to play together', quality: 'best', outcomeId: 's03-outcome-a' },
    { id: 's03-choice-b', text: 'Wait nearby and hope Sam invites LJ in', quality: 'okay', outcomeId: 's03-outcome-b' },
    { id: 's03-choice-c', text: 'Just grab the ball next time it bounces near LJ', quality: 'poor', outcomeId: 's03-outcome-c' },
  ],
  outcomes: [
    { id: 's03-outcome-a', choiceId: 's03-choice-a', narratorText: 'LJ walks over. "Hey — want to run some plays?" Sam looks up and grins. "Yeah, actually." AJ slides off the bench immediately. "Me too!" Sam laughs and passes him the ball first.', ljEmotion: 'confident', insightStarAwarded: true },
    { id: 's03-outcome-b', choiceId: 's03-choice-b', narratorText: "LJ waits. Sam keeps shooting. The recess bell rings before either of them says a word. LJ heads back inside wondering what would have happened if he'd just asked.", ljEmotion: 'nervous', insightStarAwarded: false },
    { id: 's03-outcome-c', choiceId: 's03-choice-c', narratorText: 'LJ grabs the ball on the bounce. Sam stops and stares at him. The easy moment that was almost there disappears. AJ looks between them and slowly slides back on the bench.', ljEmotion: 'frustrated', insightStarAwarded: false },
  ],
  reflection: { text: 'Asking is always better than taking — and most of the time, the answer is yes.', insightLabel: 'Asking opens doors' },
  safespaceCheckEligible: false,
  caregiverDashboardNote: 'LJ practiced initiating play through asking rather than taking or waiting. Ask: "Why do you think LJ hesitated before asking? What would have been hard about it?"',
}
