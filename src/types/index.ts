// =============================================================================
// LJ Social Navigator — Core Types
// Single source of truth for all data shapes
// =============================================================================

// --- Enums ---

export type AgeRange = '5-8' | '9-11' | '12-13'

export type ScenarioLevel = 1 | 2 | 3

export type ScenarioCategory =
  | 'friendship'
  | 'compliments'
  | 'bullying'
  | 'peer-pressure'
  | 'manipulation'
  | 'honesty'
  | 'kindness'
  | 'emotional-regulation'
  | 'personal-space'
  | 'boy-girl-relationships'

export type ScenarioEnvironment = 'classroom' | 'lunchroom' | 'playground'

export type LJEmotion = 'happy' | 'nervous' | 'confused' | 'sad' | 'frustrated' | 'confident'

export type GameLoopStep =
  | 'scene-intro'
  | 'pause-moment'
  | 'investigation'
  | 'decision'
  | 'outcome'
  | 'reflection'
  | 'replay-prompt'
  | 'emotion-checkin'
  | 'complete'

export type ChoiceQuality = 'best' | 'okay' | 'poor'

export type ReplayType = 'immediate' | 'voluntary'

// --- Characters ---

export type CharacterId =
  | 'lj'
  | 'aj'
  | 'kelly'
  | 'mia'
  | 'leo'
  | 'ava'
  | 'blake'
  | 'trevor'
  | 'sam'
  | 'riley'
  | 'ms-brookes'
  | 'narrator'

export type EmotionType = 'happy' | 'nervous' | 'confused' | 'sad' | 'frustrated' | 'confident'

export interface CharacterImages {
  neutralFull: string               // full-body neutral pose
  emotions: Record<EmotionType, string> // waist-up emotion variants
}

export interface Character {
  id: CharacterId
  name: string
  description: string
  role: 'protagonist' | 'friendly' | 'neutral' | 'antagonist' | 'adult' | 'narrator'
  // Profile card data — shown on unlock at 5 stars
  emoji: string                     // fallback when images not loaded
  colorScheme: string               // Tailwind bg class for card background
  personality: string               // 1 sentence for profile card
  teaches: string                   // what encounters with this character teach
  appearsInLevels: ScenarioLevel[]  // which levels they appear in
  profileUnlockNote: string         // brief warm note shown on unlock
  gender?: 'boy' | 'girl' | 'nonbinary' | 'woman' | 'man'  // optional — informs pronoun usage
  images?: CharacterImages          // character art — undefined for narrator
}

// --- Investigation Mode ---

export interface InvestigationClue {
  id: string
  type: 'face' | 'body-language' | 'thought-bubble' | 'environment'
  characterId?: CharacterId
  description: string
  hint: string
}

// --- Scenario Data ---

export interface Choice {
  id: string
  text: string
  quality: ChoiceQuality
  outcomeId: string
}

export interface Outcome {
  id: string
  choiceId: string
  narratorText: string
  ljEmotion: LJEmotion
  insightStarAwarded: boolean
  patternLabel?: string // e.g. "False trade" — shown only on manipulation scenarios
}

export interface Reflection {
  text: string
  insightLabel: string // short label for the insight star tooltip
}

export interface EmotionCheckin {
  prompt: string // always about LJ, never the child
  options: LJEmotion[]
}

export interface Scenario {
  id: string
  number: number // 1–20
  level: ScenarioLevel
  title: string
  category: ScenarioCategory
  environment: ScenarioEnvironment
  characters: CharacterId[]
  sceneSetup: string
  pauseMoment: string
  investigationClues: InvestigationClue[]
  emotionCheckin?: EmotionCheckin // appears every other scenario
  choices: Choice[]
  outcomes: Outcome[]
  reflection: Reflection
  doubleInsightStar?: boolean // Scenario 20 only
  safespaceCheckEligible: boolean // true for bullying/manipulation scenarios
  caregiverDashboardNote: string
  patternRecognition?: string // manipulation/bullying pattern label
}

// --- Game State ---

export interface GameState {
  scenarioId: string
  currentStep: GameLoopStep
  selectedChoiceId?: string
  investigationCluesViewed: string[]
  emotionCheckinResponse?: LJEmotion
  startedAt: string
  completedAt?: string
}

// --- Progress & Stars ---

export interface ChildProgress {
  childProfileId: string
  scenariosCompleted: string[] // scenario ids
  insightStarsTotal: number
  currentLevel: ScenarioLevel
  lastScenarioId?: string
  lastStep?: GameLoopStep
  consecutiveNegativeChoices: number // for safe space check
  consecutiveSadCheckins: number // for safe space check
  bullyScenariosReplayedThisSession: number // for safe space check
}

export interface InsightStar {
  id: string
  childProfileId: string
  scenarioId: string
  choiceId: string
  earnedAt: string
  label: string
}

// --- User & Auth ---

export interface CaregiverProfile {
  id: string
  email: string
  createdAt: string
}

export interface ChildProfile {
  id: string
  caregiverId: string
  adventureName: string // NOT real name
  ageRange: AgeRange
  createdAt: string
}

// --- Caregiver Dashboard ---

export interface SessionSummary {
  childProfileId: string
  sessionDate: string
  scenariosPlayed: string[]
  insightStarsEarned: number
  emotionCheckinResponses: { scenarioId: string; emotion: LJEmotion }[]
  safespaceCheckTriggered: boolean
  conversationGuide: ConversationGuide[]
}

export interface ConversationGuide {
  scenarioId: string
  scenarioTitle: string
  talkingPoint: string // starts with character, not child
  followUpQuestion: string
}

// --- Unlock Milestones ---

export interface UnlockMilestone {
  starsRequired: number
  reward: string
  rewardType: 'character-card' | 'level-unlock' | 'bonus-reflection' | 'lj-customization' | 'hall-of-insight'
}

export const UNLOCK_MILESTONES: UnlockMilestone[] = [
  { starsRequired: 5, reward: 'Character Profile Card', rewardType: 'character-card' },
  { starsRequired: 10, reward: 'Level 2 Unlocked', rewardType: 'level-unlock' },
  { starsRequired: 15, reward: 'Bonus Reflection', rewardType: 'bonus-reflection' },
  { starsRequired: 20, reward: 'Level 3 Unlocked', rewardType: 'level-unlock' },
  { starsRequired: 25, reward: 'Customize LJ', rewardType: 'lj-customization' },
  { starsRequired: 30, reward: 'Hall of Insight', rewardType: 'hall-of-insight' },
]
