import type { Scenario } from '@/types'
export const scenario07: Scenario = {
  id: 'scenario-07', number: 7, level: 1, title: 'The Grade',
  category: 'emotional-regulation', environment: 'classroom', characters: ['lj', 'ms-brookes', 'aj'],
  sceneSetup: 'Ms. Brookes just handed back the science projects. LJ turns his over and sees a C-. He worked hard on that project. The grade feels unfair and he can feel frustration rising right now, in the middle of class. AJ is two seats away and has already seen the grade.',
  pauseMoment: 'LJ\'s jaw is tight. Ms. Brookes is moving on to the next thing. AJ is watching LJ carefully.',
  investigationClues: [
    { id: 's07-clue-01', type: 'thought-bubble', characterId: 'lj', description: 'LJ\'s first thought', hint: 'LJ thinks: "I want to say something right now." Then: "But if I do it now, in front of everyone, how will that go?"' },
    { id: 's07-clue-02', type: 'face', characterId: 'ms-brookes', description: 'Ms. Brookes\'s expression', hint: 'She\'s moved on to teaching but she\'s aware of the room. She notices things.' },
    { id: 's07-clue-03', type: 'body-language', characterId: 'aj', description: 'What AJ is doing', hint: 'AJ has slid a small piece of paper across to LJ. It says: "talk to her after."' },
  ],
  choices: [
    { id: 's07-choice-a', text: 'Take a breath and wait to talk to Ms. Brookes after class', quality: 'best', outcomeId: 's07-outcome-a' },
    { id: 's07-choice-b', text: 'Raise LJ\'s hand right now and ask why the grade is so low', quality: 'okay', outcomeId: 's07-outcome-b' },
    { id: 's07-choice-c', text: 'Flip the paper over and deal with it later', quality: 'poor', outcomeId: 's07-outcome-c' },
  ],
  outcomes: [
    { id: 's07-outcome-a', choiceId: 's07-choice-a', narratorText: 'LJ breathes. Turns the paper over. After class he stays behind. "Ms. Brookes — I worked really hard on this. Can you help me understand the grade?" She does. There were two criteria he missed. She offers him a chance to resubmit.', ljEmotion: 'confident', insightStarAwarded: true },
    { id: 's07-outcome-b', choiceId: 's07-choice-b', narratorText: '"Ms. Brookes, why is my grade so low?" The class goes quiet. "Let\'s talk after class, LJ." Now everyone knows, and LJ has to sit with that feeling for the rest of the lesson.', ljEmotion: 'frustrated', insightStarAwarded: false },
    { id: 's07-outcome-c', choiceId: 's07-choice-c', narratorText: 'LJ flips the paper. The feeling doesn\'t go anywhere — it just has nowhere to go. By the time he gets home the moment to fix it has passed.', ljEmotion: 'sad', insightStarAwarded: false },
  ],
  reflection: { text: 'Waiting for the right moment gives feelings the best chance of actually being heard.', insightLabel: 'Timing is part of honesty' },
  safespaceCheckEligible: false,
  caregiverDashboardNote: 'LJ practiced emotional regulation and choosing the right moment. Ask: "What was the hardest part of waiting?"',
}
