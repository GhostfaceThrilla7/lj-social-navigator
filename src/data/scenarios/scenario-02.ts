import type { Scenario } from '@/types'
export const scenario02: Scenario = {
  id: 'scenario-02', number: 2, level: 1, title: 'Lunch Alone',
  category: 'kindness', environment: 'lunchroom', characters: ['lj', 'mia', 'aj'],
  sceneSetup: "The lunchroom is loud and crowded. LJ has his tray and is looking for a seat. He spots Mia sitting completely alone at the end of a long table, looking down at her food. AJ is nearby, watching too, holding his little tray with both hands.",
  pauseMoment: "Mia hasn't looked up. Everyone else is in groups. LJ has a full tray and a choice to make.",
  investigationClues: [
    { id: 's02-clue-01', type: 'face', characterId: 'mia', description: "Mia's expression", hint: "She's not crying — she's just very still. Like she's trying not to be noticed." },
    { id: 's02-clue-02', type: 'body-language', characterId: 'mia', description: 'How Mia is sitting', hint: "Shoulders pulled in, food barely touched. She's been there a while." },
    { id: 's02-clue-03', type: 'body-language', characterId: 'aj', description: 'What AJ is doing', hint: "AJ is looking between LJ and Mia like he's waiting to see what happens next." },
    { id: 's02-clue-04', type: 'thought-bubble', characterId: 'lj', description: "LJ's thought", hint: 'LJ thinks: "She looks like she\'s hoping nobody notices her — and also hoping somebody does."' },
  ],
  emotionCheckin: { prompt: 'How is LJ feeling right now?', options: ['nervous', 'confused', 'sad', 'happy'] },
  choices: [
    { id: 's02-choice-a', text: 'Walk over and sit with Mia without making a big deal of it', quality: 'best', outcomeId: 's02-outcome-a' },
    { id: 's02-choice-b', text: 'Sit nearby but not right next to her — close enough to be friendly', quality: 'okay', outcomeId: 's02-outcome-b' },
    { id: 's02-choice-c', text: 'Find another seat — it might make her uncomfortable if LJ sits down', quality: 'poor', outcomeId: 's02-outcome-c' },
  ],
  outcomes: [
    { id: 's02-outcome-a', choiceId: 's02-choice-a', narratorText: 'LJ sets his tray down quietly. "Is this seat okay?" Mia looks up, surprised. Then: "Yeah." Small word. Big moment. AJ follows right behind and plops down next to LJ like it\'s the most natural thing in the world.', ljEmotion: 'happy', insightStarAwarded: true },
    { id: 's02-outcome-b', choiceId: 's02-choice-b', narratorText: "LJ sits one seat away. It's a kind gesture, but Mia doesn't quite register it as being for her. She stays still. The distance stayed.", ljEmotion: 'nervous', insightStarAwarded: false },
    { id: 's02-outcome-c', choiceId: 's02-choice-c', narratorText: 'LJ finds another table. He keeps glancing over. Mia finishes lunch alone. AJ watches LJ sit down somewhere else and goes quiet.', ljEmotion: 'sad', insightStarAwarded: false },
  ],
  reflection: { text: "Kindness doesn't always need big words. Sometimes sitting down next to someone is the whole thing.", insightLabel: 'Showing up is enough' },
  safespaceCheckEligible: false,
  caregiverDashboardNote: 'LJ practiced noticing someone isolated and choosing kindness. Ask: "What do you think Mia was hoping would happen at lunch? Has there ever been a time you felt like she did?"',
}
