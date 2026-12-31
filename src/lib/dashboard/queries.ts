// =============================================================================
// Caregiver Dashboard Queries
// =============================================================================
import { createClient } from '@/lib/supabase/server'
import type { ChildProgress, LJEmotion, ConversationGuide } from '@/types'
import { getScenarioById } from '@/data/scenarios'

export interface DashboardSession {
  sessionDate: string
  scenariosPlayed: string[]
  insightStarsEarned: number
  safeSpaceCheckTriggered: boolean
}

export interface DashboardEmotion {
  scenarioId: string
  emotion: LJEmotion
  respondedAt: string
}

export interface DashboardSafeSpaceEntry {
  triggerReason: string
  triggeredAt: string
}

export interface DashboardData {
  progress: ChildProgress | null
  recentSessions: DashboardSession[]
  recentEmotions: DashboardEmotion[]
  safeSpaceLog: DashboardSafeSpaceEntry[]
  conversationGuides: ConversationGuide[]
}

export async function getDashboardData(childProfileId: string): Promise<DashboardData> {
  const supabase = await createClient()

  const { data: progressRow } = await supabase
    .from('child_progress').select('*').eq('child_profile_id', childProfileId).single()

  const { data: sessionRows } = await supabase
    .from('caregiver_sessions').select('*')
    .eq('child_profile_id', childProfileId)
    .order('session_date', { ascending: false }).limit(10)

  const { data: emotionRows } = await supabase
    .from('emotion_checkin_responses').select('scenario_id, emotion, responded_at')
    .eq('child_profile_id', childProfileId)
    .order('responded_at', { ascending: false }).limit(20)

  const { data: safeSpaceRows } = await supabase
    .from('safe_space_log').select('trigger_reason, triggered_at')
    .eq('child_profile_id', childProfileId)
    .order('triggered_at', { ascending: false })

  const progress: ChildProgress | null = progressRow ? {
    childProfileId: progressRow.child_profile_id,
    scenariosCompleted: progressRow.scenarios_completed,
    insightStarsTotal: progressRow.insight_stars_total,
    currentLevel: parseInt(progressRow.current_level) as 1 | 2 | 3,
    lastScenarioId: progressRow.last_scenario_id ?? undefined,
    lastStep: progressRow.last_step ?? undefined,
    consecutiveNegativeChoices: progressRow.consecutive_negative_choices,
    consecutiveSadCheckins: progressRow.consecutive_sad_checkins,
    bullyScenariosReplayedThisSession: progressRow.bully_scenarios_replayed_session,
  } : null

  const recentSessions: DashboardSession[] = (sessionRows ?? []).map((s) => ({
    sessionDate: s.session_date,
    scenariosPlayed: s.scenarios_played,
    insightStarsEarned: s.insight_stars_earned,
    safeSpaceCheckTriggered: s.safe_space_check_triggered,
  }))

  const recentEmotions: DashboardEmotion[] = (emotionRows ?? []).map((e) => ({
    scenarioId: e.scenario_id, emotion: e.emotion, respondedAt: e.responded_at,
  }))

  const safeSpaceLog: DashboardSafeSpaceEntry[] = (safeSpaceRows ?? []).map((s) => ({
    triggerReason: s.trigger_reason, triggeredAt: s.triggered_at,
  }))

  const completedScenarioIds = progress?.scenariosCompleted ?? []
  const conversationGuides = buildConversationGuides(completedScenarioIds)

  return { progress, recentSessions, recentEmotions, safeSpaceLog, conversationGuides }
}

export function buildConversationGuides(completedScenarioIds: string[]): ConversationGuide[] {
  const recent = completedScenarioIds.slice(-5).reverse()
  const guides: ConversationGuide[] = []
  for (const id of recent) {
    const scenario = getScenarioById(id)
    if (!scenario) continue
    const [talkingPoint, followUpQuestion] = splitDashboardNote(scenario.caregiverDashboardNote)
    guides.push({
      scenarioId: scenario.id,
      scenarioTitle: scenario.title,
      talkingPoint,
      followUpQuestion,
    })
  }
  return guides
}

function splitDashboardNote(note: string): [string, string] {
  const askIndex = note.indexOf('Ask:')
  if (askIndex === -1) return [note, '']
  const talkingPoint = note.slice(0, askIndex).trim()
  const followUp = note.slice(askIndex + 4).trim().replace(/^["']|["']$/g, '')
  return [talkingPoint, followUp]
}
