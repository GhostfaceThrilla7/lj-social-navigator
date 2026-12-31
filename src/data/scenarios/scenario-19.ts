import type { Scenario } from '@/types'
export const scenario19: Scenario = {
  id: 'scenario-19', number: 19, level: 3, title: 'Real Friends',
  category: 'manipulation', environment: 'lunchroom', characters: ['lj', 'blake', 'sam'],
  sceneSetup: 'Blake leans in close, voice low. "Look — I didn\'t do the homework. I just need to copy yours real quick. We\'re friends, right?" He waits. Then adds: "A real friend would help me out." Sam is at the next table, back turned, not hearing this.',
  pauseMoment: 'Blake is watching LJ. He\'s used the word "real friend" like it\'s a key.',
  investigationClues: [
    { id: 's19-clue-01', type: 'face', characterId: 'blake', description: 'Blake\'s expression', hint: 'He looks casual but his eyes are focused. This is calculated, not desperate.' },
    { id: 's19-clue-02', type: 'thought-bubble', characterId: 'lj', description: 'LJ\'s first thought', hint: 'LJ thinks: "He just used our friendship as a reason to do something that could get me in trouble."' },
    { id: 's19-clue-03', type: 'thought-bubble', characterId: 'lj', description: 'LJ\'s second thought', hint: 'LJ thinks: "A real friend wouldn\'t ask me to risk myself for their problem."' },
    { id: 's19-clue-04', type: 'body-language', characterId: 'sam', description: 'Sam nearby', hint: 'Sam has shifted slightly. He might be listening now.' },
  ],
  choices: [
    { id: 's19-choice-a', text: 'Say "Real friends don\'t ask each other to cheat — I can help you study though"', quality: 'best', outcomeId: 's19-outcome-a' },
    { id: 's19-choice-b', text: 'Say no but don\'t say why — just "I can\'t"', quality: 'okay', outcomeId: 's19-outcome-b' },
    { id: 's19-choice-c', text: 'Let him copy — it\'s just homework and he\'s a friend', quality: 'poor', outcomeId: 's19-outcome-c' },
  ],
  outcomes: [
    { id: 's19-outcome-a', choiceId: 's19-choice-a', narratorText: '"Real friends don\'t ask each other to cheat. I can help you study before next time though." Blake is quiet. Then: "Yeah, okay." Not a warm moment — but an honest one. Sam turns around. He definitely heard.', ljEmotion: 'confident', insightStarAwarded: true, patternLabel: 'Friendship test' },
    { id: 's19-outcome-b', choiceId: 's19-choice-b', narratorText: '"I can\'t." Blake pushes. "Why not? It\'s just this once." Without a reason, LJ\'s no becomes a negotiation. Blake keeps asking.', ljEmotion: 'nervous', insightStarAwarded: false },
    { id: 's19-outcome-c', choiceId: 's19-choice-c', narratorText: 'LJ slides his homework over. Blake copies quickly. "Thanks, you\'re a real one." A week later Blake asks again. Then again. The word "friend" is doing a lot of work it wasn\'t meant to do.', ljEmotion: 'sad', insightStarAwarded: false },
  ],
  reflection: { text: 'Real friends never use the friendship itself as the reason to pressure you. When someone says "a real friend would..." — that\'s the signal, not the reason.', insightLabel: 'Real friendship doesn\'t pressure' },
  safespaceCheckEligible: true,
  patternRecognition: 'Friendship test — using the relationship as leverage',
  caregiverDashboardNote: 'LJ recognized a friendship test manipulation pattern. Ask: "What\'s the difference between a friend asking for help and pressuring you?"',
}
