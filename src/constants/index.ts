// =============================================================================
// LJ Social Navigator — Constants
// =============================================================================

// Safe Space Check thresholds
export const SAFE_SPACE_CONSECUTIVE_NEGATIVE_CHOICES = 3
export const SAFE_SPACE_BULLY_REPLAYS_PER_SESSION = 3
export const SAFE_SPACE_SAD_CHECKINS_ACROSS_SESSIONS = 3

// Push Forward — scenarios to complete before next level nudge
export const SCENARIOS_PER_LEVEL_BEFORE_PUSH = 5

// Levels
export const LEVEL_RANGES = {
  1: { start: 1, end: 7, title: 'Finding Your Footing' },
  2: { start: 8, end: 14, title: 'Getting Complicated' },
  3: { start: 15, end: 20, title: 'Real World Hard' },
} as const

// Categories eligible for safe space check scenarios
export const SAFE_SPACE_CATEGORIES = ['bullying', 'manipulation'] as const

// Emotion check-in appears on even-numbered scenarios
export const EMOTION_CHECKIN_SCENARIO_NUMBERS = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20] as const

// Audio
export const AUDIO_BASE_PATH = '/audio'
export const AUDIO_ENABLED_BY_DEFAULT = true

// App
export const APP_NAME = 'LJ Social Navigator'
export const MAX_ADVENTURE_NAME_LENGTH = 20
