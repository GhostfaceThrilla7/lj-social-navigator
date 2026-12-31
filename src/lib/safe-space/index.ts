// =============================================================================
// Safe Space Check — pure detection logic
// =============================================================================
import type { ChildProgress, Scenario } from '@/types'
import {
  SAFE_SPACE_CONSECUTIVE_NEGATIVE_CHOICES,
  SAFE_SPACE_BULLY_REPLAYS_PER_SESSION,
  SAFE_SPACE_SAD_CHECKINS_ACROSS_SESSIONS,
  SAFE_SPACE_CATEGORIES,
} from '@/constants'

export type SafeSpaceTriggerReason =
  | 'consecutive_negative_choices'
  | 'bully_scenario_replays'
  | 'sad_checkins_pattern'

export interface SafeSpaceCheckResult {
  shouldTrigger: boolean
  reason?: SafeSpaceTriggerReason
}

export function checkSafeSpace(progress: ChildProgress, scenario: Scenario): SafeSpaceCheckResult {
  if (!scenario.safespaceCheckEligible) return { shouldTrigger: false }
  if (progress.consecutiveNegativeChoices >= SAFE_SPACE_CONSECUTIVE_NEGATIVE_CHOICES)
    return { shouldTrigger: true, reason: 'consecutive_negative_choices' }
  if (progress.bullyScenariosReplayedThisSession >= SAFE_SPACE_BULLY_REPLAYS_PER_SESSION)
    return { shouldTrigger: true, reason: 'bully_scenario_replays' }
  if (progress.consecutiveSadCheckins >= SAFE_SPACE_SAD_CHECKINS_ACROSS_SESSIONS)
    return { shouldTrigger: true, reason: 'sad_checkins_pattern' }
  return { shouldTrigger: false }
}

export function updateNegativeChoiceCounter(
  progress: ChildProgress,
  scenario: Scenario,
  choiceQuality: 'best' | 'okay' | 'poor'
): Pick<ChildProgress, 'consecutiveNegativeChoices'> {
  const isEligibleCategory = (SAFE_SPACE_CATEGORIES as readonly string[]).includes(scenario.category)
  if (!isEligibleCategory) return { consecutiveNegativeChoices: progress.consecutiveNegativeChoices }
  if (choiceQuality === 'poor')
    return { consecutiveNegativeChoices: progress.consecutiveNegativeChoices + 1 }
  return { consecutiveNegativeChoices: 0 }
}

export function updateSadCheckinCounter(
  progress: ChildProgress,
  emotion: string
): Pick<ChildProgress, 'consecutiveSadCheckins'> {
  const sadEmotions = ['sad', 'nervous', 'frustrated']
  if (sadEmotions.includes(emotion))
    return { consecutiveSadCheckins: progress.consecutiveSadCheckins + 1 }
  return { consecutiveSadCheckins: 0 }
}

export function updateBullyReplayCounter(
  progress: ChildProgress,
  scenario: Scenario
): Pick<ChildProgress, 'bullyScenariosReplayedThisSession'> {
  if (!scenario.safespaceCheckEligible)
    return { bullyScenariosReplayedThisSession: progress.bullyScenariosReplayedThisSession }
  return { bullyScenariosReplayedThisSession: progress.bullyScenariosReplayedThisSession + 1 }
}

export const SAFE_SPACE_MESSAGE =
  "It's okay if some of this feels familiar in real life. Talking to a grown-up you trust is always a good idea — they want to help."

export const SAFE_SPACE_NARRATOR_PROMPT =
  "Hey — real life can have moments like this too. If it does, it always helps to talk to a grown-up you trust."
