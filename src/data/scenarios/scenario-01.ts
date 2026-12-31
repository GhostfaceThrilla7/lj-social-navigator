import type { Scenario } from '@/types'
export const scenario01: Scenario = {
  id: 'scenario-01', number: 1, level: 1, title: 'The New Kid',
  category: 'friendship', environment: 'classroom', characters: ['lj', 'kelly'],
  sceneSetup: "It's the first week of school. LJ notices Kelly sitting alone at a desk near the window, looking down at a notebook and not talking to anyone. Everyone else is already grouped up.",
  pauseMoment: "LJ looks over at Kelly. Kelly hasn't looked up yet. LJ wonders what to do.",
  investigationClues: [
    { id: 's01-clue-01', type: 'face', characterId: 'kelly', description: "Kelly's expression", hint: "Kelly looks a little uncomfortable — not sad, just uncertain." },
    { id: 's01-clue-02', type: 'body-language', characterId: 'kelly', description: "Kelly's posture", hint: "Kelly's shoulders are slightly hunched, like she's trying to take up less space." },
    { id: 's01-clue-03', type: 'thought-bubble', characterId: 'lj', description: "LJ's thought", hint: 'LJ thinks: "I remember what it felt like to not know anyone."' },
  ],
  choices: [
    { id: 's01-choice-a', text: 'Walk over and say hi', quality: 'best', outcomeId: 's01-outcome-a' },
    { id: 's01-choice-b', text: 'Wait and see if Kelly talks to someone first', quality: 'okay', outcomeId: 's01-outcome-b' },
    { id: 's01-choice-c', text: "Stay with LJ's own group — it's not LJ's job to say hi", quality: 'poor', outcomeId: 's01-outcome-c' },
  ],
  outcomes: [
    { id: 's01-outcome-a', choiceId: 's01-choice-a', narratorText: 'LJ walks over. "Hey, I\'m LJ." Kelly looks up, surprised — then smiles. "I\'m Kelly. I just moved here." It\'s a small moment, but it matters.', ljEmotion: 'confident', insightStarAwarded: true },
    { id: 's01-outcome-b', choiceId: 's01-choice-b', narratorText: "LJ waits. Kelly doesn't talk to anyone. By the end of class, Kelly is still alone. Sometimes waiting means it never happens.", ljEmotion: 'nervous', insightStarAwarded: false },
    { id: 's01-outcome-c', choiceId: 's01-choice-c', narratorText: 'LJ stays put. Kelly sits alone the whole class. LJ feels a small tug of something — like a moment that passed.', ljEmotion: 'sad', insightStarAwarded: false },
  ],
  reflection: { text: "Starting a friendship can feel scary — but a simple hello can mean everything to someone who doesn't know anyone yet.", insightLabel: "A hello can change someone's whole day" },
  safespaceCheckEligible: false,
  caregiverDashboardNote: 'LJ practiced initiating connection with a new peer. Ask: "What do you think Kelly was feeling? What would have helped you if you were Kelly?"',
}
