// =============================================================================
// Progress Logic — pure functions for levels, push-forward, resume
// =============================================================================
import type { ChildProgress, ScenarioLevel } from '@/types'
import { LEVEL_RANGES, SCENARIOS_PER_LEVEL_BEFORE_PUSH } from '@/constants'
import { getScenariosByLevel } from '@/data/scenarios'

export function isLevelUnlocked(progress: ChildProgress, level: ScenarioLevel): boolean {
  if (level === 1) return true
  const starThreshold = level === 2 ? 10 : 20
  return progress.insightStarsTotal >= starThreshold
}

export function getCurrentLevel(progress: ChildProgress): ScenarioLevel {
  if (isLevelUnlocked(progress, 3)) return 3
  if (isLevelUnlocked(progress, 2)) return 2
  return 1
}

export function shouldNudgeToNextLevel(progress: ChildProgress, currentLevel: ScenarioLevel): boolean {
  if (currentLevel === 3) return false
  if (!isLevelUnlocked(progress, (currentLevel + 1) as ScenarioLevel)) return false
  const scenariosInLevel = getScenariosByLevel(currentLevel)
  const completedInLevel = scenariosInLevel.filter((s) =>
    progress.scenariosCompleted.includes(s.id)
  ).length
  return completedInLevel >= SCENARIOS_PER_LEVEL_BEFORE_PUSH
}

export function getNextLevelNudgeMessage(nextLevel: ScenarioLevel): string {
  const range = LEVEL_RANGES[nextLevel]
  return `LJ has new adventures waiting — ${range.title} is ready when you are.`
}

export interface ResumePosition {
  scenarioId: string
  step: ChildProgress['lastStep']
}

export function getResumePosition(progress: ChildProgress): ResumePosition | null {
  if (!progress.lastScenarioId || !progress.lastStep) return null
  if (progress.lastStep === 'complete') return null
  return { scenarioId: progress.lastScenarioId, step: progress.lastStep }
}

export function getNextUncompletedScenario(progress: ChildProgress, level: ScenarioLevel) {
  const scenariosInLevel = getScenariosByLevel(level)
  return scenariosInLevel.find((s) => !progress.scenariosCompleted.includes(s.id))
}

export function isLevelComplete(progress: ChildProgress, level: ScenarioLevel): boolean {
  const scenarios = getScenariosByLevel(level)
  return scenarios.every((s) => progress.scenariosCompleted.includes(s.id))
}

export function isGameComplete(progress: ChildProgress): boolean {
  return isLevelComplete(progress, 1) && isLevelComplete(progress, 2) && isLevelComplete(progress, 3)
}
