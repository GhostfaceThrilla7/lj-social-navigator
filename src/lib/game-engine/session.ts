// =============================================================================
// Game Session Persistence — all Supabase reads/writes for the game loop
// =============================================================================
import { createClient } from '@/lib/supabase/server'
import type { GameState, ChildProgress, LJEmotion } from '@/types'
import type { GameLoopStepEnum } from '@/types/database'

export async function createGameSession(childProfileId: string, scenarioId: string): Promise<string | null> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('game_sessions')
    .insert({ child_profile_id: childProfileId, scenario_id: scenarioId })
    .select('id')
    .single()
  if (error) { console.error('createGameSession error:', error); return null }
  return data.id
}

export async function saveSessionStep(
  sessionId: string,
  step: GameLoopStepEnum,
  extras?: {
    selectedChoiceId?: string
    investigationCluesViewed?: string[]
    safeSpaceCheckTriggered?: boolean
    completedAt?: string
  }
): Promise<boolean> {
  const supabase = await createClient()
  const { error } = await supabase
    .from('game_sessions')
    .update({
      current_step: step,
      ...(extras?.selectedChoiceId !== undefined && { selected_choice_id: extras.selectedChoiceId }),
      ...(extras?.investigationCluesViewed !== undefined && { investigation_clues_viewed: extras.investigationCluesViewed }),
      ...(extras?.safeSpaceCheckTriggered !== undefined && { safe_space_check_triggered: extras.safeSpaceCheckTriggered }),
      ...(extras?.completedAt !== undefined && { completed_at: extras.completedAt }),
    })
    .eq('id', sessionId)
  if (error) { console.error('saveSessionStep error:', error); return false }
  return true
}

export async function incrementReplayCount(sessionId: string, replayType: 'immediate' | 'voluntary'): Promise<boolean> {
  const supabase = await createClient()
  const { data: session } = await supabase.from('game_sessions').select('replay_count').eq('id', sessionId).single()
  if (!session) return false
  const { error } = await supabase
    .from('game_sessions')
    .update({ replay_count: session.replay_count + 1, replay_type: replayType })
    .eq('id', sessionId)
  return !error
}

export async function recordChoice(params: {
  childProfileId: string; sessionId: string; scenarioId: string; choiceId: string
  choiceQuality: 'best' | 'okay' | 'poor'; insightStarEarned: boolean; patternLabel?: string
}): Promise<boolean> {
  const supabase = await createClient()
  const { error } = await supabase.from('choices_made').insert({
    child_profile_id: params.childProfileId,
    game_session_id: params.sessionId,
    scenario_id: params.scenarioId,
    choice_id: params.choiceId,
    choice_quality: params.choiceQuality,
    insight_star_earned: params.insightStarEarned,
    pattern_label: params.patternLabel ?? null,
  })
  if (error) { console.error('recordChoice error:', error); return false }
  return true
}

export async function recordEmotionCheckin(params: {
  childProfileId: string; sessionId: string; scenarioId: string; emotion: LJEmotion
}): Promise<boolean> {
  const supabase = await createClient()
  const { error } = await supabase.from('emotion_checkin_responses').insert({
    child_profile_id: params.childProfileId,
    game_session_id: params.sessionId,
    scenario_id: params.scenarioId,
    emotion: params.emotion,
  })
  if (error) { console.error('recordEmotionCheckin error:', error); return false }
  return true
}

export async function awardInsightStar(params: {
  childProfileId: string; sessionId: string; scenarioId: string; choiceId: string; label: string; isDouble: boolean
}): Promise<boolean> {
  const supabase = await createClient()
  const { error } = await supabase.from('insight_stars').insert({
    child_profile_id: params.childProfileId,
    game_session_id: params.sessionId,
    scenario_id: params.scenarioId,
    choice_id: params.choiceId,
    label: params.label,
    is_double: params.isDouble,
  })
  if (error) { console.error('awardInsightStar error:', error); return false }
  return true
}

export async function logSafeSpaceCheck(params: {
  childProfileId: string; sessionId: string
  triggerReason: 'consecutive_negative_choices' | 'bully_scenario_replays' | 'sad_checkins_pattern'
}): Promise<boolean> {
  const supabase = await createClient()
  const { error } = await supabase.from('safe_space_log').insert({
    child_profile_id: params.childProfileId,
    game_session_id: params.sessionId,
    trigger_reason: params.triggerReason,
  })
  if (error) { console.error('logSafeSpaceCheck error:', error); return false }
  return true
}

export async function getChildProgressFromDb(childProfileId: string): Promise<ChildProgress | null> {
  const supabase = await createClient()
  const { data, error } = await supabase.from('child_progress').select('*').eq('child_profile_id', childProfileId).single()
  if (error || !data) return null
  return {
    childProfileId: data.child_profile_id,
    scenariosCompleted: data.scenarios_completed,
    insightStarsTotal: data.insight_stars_total,
    currentLevel: parseInt(data.current_level) as 1 | 2 | 3,
    lastScenarioId: data.last_scenario_id ?? undefined,
    lastStep: data.last_step ?? undefined,
    consecutiveNegativeChoices: data.consecutive_negative_choices,
    consecutiveSadCheckins: data.consecutive_sad_checkins,
    bullyScenariosReplayedThisSession: data.bully_scenarios_replayed_session,
  }
}

export async function updateChildProgress(
  childProfileId: string,
  updates: Partial<{
    lastScenarioId: string; lastStep: string; consecutiveNegativeChoices: number
    consecutiveSadCheckins: number; bullyScenariosReplayedThisSession: number
    scenariosCompleted: string[]; currentLevel: string
  }>
): Promise<boolean> {
  const supabase = await createClient()
  const { error } = await supabase
    .from('child_progress')
    .update({
      ...(updates.lastScenarioId !== undefined && { last_scenario_id: updates.lastScenarioId }),
      ...(updates.lastStep !== undefined && { last_step: updates.lastStep as GameLoopStepEnum }),
      ...(updates.consecutiveNegativeChoices !== undefined && { consecutive_negative_choices: updates.consecutiveNegativeChoices }),
      ...(updates.consecutiveSadCheckins !== undefined && { consecutive_sad_checkins: updates.consecutiveSadCheckins }),
      ...(updates.bullyScenariosReplayedThisSession !== undefined && { bully_scenarios_replayed_session: updates.bullyScenariosReplayedThisSession }),
      ...(updates.scenariosCompleted !== undefined && { scenarios_completed: updates.scenariosCompleted }),
      ...(updates.currentLevel !== undefined && { current_level: updates.currentLevel as '1' | '2' | '3' }),
    })
    .eq('child_profile_id', childProfileId)
  if (error) { console.error('updateChildProgress error:', error); return false }
  return true
}

export async function markScenarioCompleted(childProfileId: string, scenarioId: string, currentCompleted: string[]): Promise<boolean> {
  if (currentCompleted.includes(scenarioId)) return true
  return updateChildProgress(childProfileId, {
    scenariosCompleted: [...currentCompleted, scenarioId],
    lastStep: 'complete',
  })
}

export async function getActiveSession(childProfileId: string, scenarioId: string): Promise<{ sessionId: string; state: Partial<GameState> } | null> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('game_sessions')
    .select('*')
    .eq('child_profile_id', childProfileId)
    .eq('scenario_id', scenarioId)
    .is('completed_at', null)
    .order('started_at', { ascending: false })
    .limit(1)
    .single()
  if (error || !data) return null
  return {
    sessionId: data.id,
    state: {
      scenarioId: data.scenario_id,
      currentStep: data.current_step,
      selectedChoiceId: data.selected_choice_id ?? undefined,
      investigationCluesViewed: data.investigation_clues_viewed,
      startedAt: data.started_at,
    },
  }
}
