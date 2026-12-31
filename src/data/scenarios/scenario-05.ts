import type { Scenario } from '@/types'
export const scenario05: Scenario = {
  id: 'scenario-05', number: 5, level: 1, title: 'The Superhero',
  category: 'compliments', environment: 'lunchroom', characters: ['lj', 'kelly', 'aj'],
  sceneSetup: 'Kelly has her sketchbook open at the lunch table. LJ glances over and sees a superhero drawing — it\'s genuinely impressive. Kelly hasn\'t noticed LJ looking yet. AJ spots it too and tugs LJ\'s sleeve.',
  pauseMoment: 'Kelly closes her sketchbook. She\'s about to put it away. LJ has a few seconds.',
  investigationClues: [
    { id: 's05-clue-01', type: 'body-language', characterId: 'kelly', description: 'How Kelly holds her sketchbook', hint: 'She closes it carefully — like it matters to her.' },
    { id: 's05-clue-02', type: 'thought-bubble', characterId: 'lj', description: 'LJ\'s thought', hint: 'LJ thinks: "If I say something, I should say something real."' },
    { id: 's05-clue-03', type: 'face', characterId: 'aj', description: 'AJ\'s expression', hint: 'AJ is nodding hard at LJ like: say something, say something.' },
  ],
  choices: [
    { id: 's05-choice-a', text: 'Tell her specifically what caught LJ\'s eye — "That pose is incredible, how did you get the cape like that?"', quality: 'best', outcomeId: 's05-outcome-a' },
    { id: 's05-choice-b', text: 'Say "Hey nice drawing" before she puts it away', quality: 'okay', outcomeId: 's05-outcome-b' },
    { id: 's05-choice-c', text: 'Don\'t say anything — she might feel weird being watched', quality: 'poor', outcomeId: 's05-outcome-c' },
  ],
  outcomes: [
    { id: 's05-outcome-a', choiceId: 's05-choice-a', narratorText: '"That pose is incredible — how did you get the cape to look like it\'s actually moving?" Kelly stops. Opens the sketchbook back up. "I was trying layered lines — do you draw?" They talk for the rest of lunch. AJ watches like he\'s witnessing something historic.', ljEmotion: 'happy', insightStarAwarded: true },
    { id: 's05-outcome-b', choiceId: 's05-choice-b', narratorText: '"Nice drawing." Kelly smiles briefly. "Thanks." She puts it away. It was kind. It just didn\'t land anywhere.', ljEmotion: 'happy', insightStarAwarded: false },
    { id: 's05-outcome-c', choiceId: 's05-choice-c', narratorText: 'Kelly puts the sketchbook in her bag. LJ never says anything. AJ slumps a little. The moment closes.', ljEmotion: 'confused', insightStarAwarded: false },
  ],
  reflection: { text: 'A real compliment lands best when it\'s specific and direct. Anyone can say "nice." Almost nobody says what they actually noticed.', insightLabel: 'Specific compliments open doors' },
  safespaceCheckEligible: false,
  caregiverDashboardNote: 'LJ practiced giving a genuine specific compliment. Ask: "What\'s the difference between a real compliment and a polite one?"',
}
