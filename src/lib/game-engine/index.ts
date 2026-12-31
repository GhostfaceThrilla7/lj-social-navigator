// =============================================================================
// Game Engine — Barrel Export
// =============================================================================
export * from './state-machine'
export * from './insight-stars'
export * from './progress'
export {
  createGameSession,
  saveSessionStep,
  incrementReplayCount,
  recordChoice,
  recordEmotionCheckin as persistEmotionCheckin,
  awardInsightStar,
  logSafeSpaceCheck,
  getChildProgressFromDb,
  updateChildProgress,
  markScenarioCompleted,
  getActiveSession,
} from './session'
