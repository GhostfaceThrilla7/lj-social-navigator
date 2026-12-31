// =============================================================================
// Insight Stars — pure functions for awarding, milestones, unlock messaging
// =============================================================================
import type { Scenario } from '@/types'
import { UNLOCK_MILESTONES } from '@/types'
import { getOutcomeForChoice } from '@/data/scenarios'

export function shouldAwardInsightStar(scenario: Scenario, choiceId: string): boolean {
  const outcome = getOutcomeForChoice(scenario, choiceId)
  return outcome?.insightStarAwarded ?? false
}

export function getStarValue(scenario: Scenario, choiceId: string): number {
  if (!shouldAwardInsightStar(scenario, choiceId)) return 0
  return scenario.doubleInsightStar ? 2 : 1
}

export interface MilestoneReached {
  starsRequired: number
  reward: string
  rewardType: string
}

export function getMilestonesReached(previousTotal: number, newTotal: number): MilestoneReached[] {
  return UNLOCK_MILESTONES.filter(
    (m) => m.starsRequired > previousTotal && m.starsRequired <= newTotal
  )
}

export const MILESTONE_MESSAGES: Record<number, string> = {
  5: 'You unlocked a character profile card!',
  10: 'LJ has new adventures waiting — Level 2 is ready!',
  15: 'You unlocked a bonus reflection!',
  20: 'LJ has even bigger adventures waiting — Level 3 is ready!',
  25: 'You can now customize how LJ looks!',
  30: 'Welcome to the Hall of Insight!',
}

export function getMilestoneMessage(starsRequired: number): string {
  return MILESTONE_MESSAGES[starsRequired] ?? 'You earned a new Insight Star!'
}
