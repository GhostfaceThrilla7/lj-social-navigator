import { NextRequest, NextResponse } from 'next/server'
import { getScenarioById, getOutcomeForChoice, getChoiceById } from '@/data/scenarios'
import {
  saveSessionStep, recordChoice, awardInsightStar, persistEmotionCheckin,
  logSafeSpaceCheck, getChildProgressFromDb, updateChildProgress,
} from '@/lib/game-engine'
import { checkSafeSpace, updateNegativeChoiceCounter, updateSadCheckinCounter } from '@/lib/safe-space'
import { createClient } from '@/lib/supabase/server'

const VALID_ACTIONS = ['choice', 'emotion-checkin', 'complete', 'save-step'] as const
const VALID_EMOTIONS = ['happy', 'nervous', 'confused', 'sad', 'frustrated', 'confident'] as const

export async function POST(req: NextRequest) {
  // Auth: only signed-in caregivers may write game data
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  const action = String(body.action ?? '')
  const childProfileId = String(body.childProfileId ?? '')
  const sessionId = String(body.sessionId ?? '')
  const scenarioId = String(body.scenarioId ?? '')

  if (!(VALID_ACTIONS as readonly string[]).includes(action)) {
    return NextResponse.json({ error: 'Unknown action' }, { status: 400 })
  }
  if (!childProfileId || !sessionId || !scenarioId) {
    return NextResponse.json({ error: 'Missing required identifiers' }, { status: 400 })
  }
  const scenario = getScenarioById(scenarioId)
  if (!scenario) return NextResponse.json({ error: 'Scenario not found' }, { status: 404 })

  // Ownership: RLS returns the session only if it belongs to the caller's child
  const { data: session } = await supabase
    .from('game_sessions').select('id, child_profile_id').eq('id', sessionId).single()
  if (!session || session.child_profile_id !== childProfileId) {
    return NextResponse.json({ error: 'Session not found' }, { status: 404 })
  }

  if (action === 'choice') {
    const choiceId = String(body.choiceId ?? '')
    const choice = getChoiceById(scenario, choiceId)
    const outcome = getOutcomeForChoice(scenario, choiceId)
    if (!choice || !outcome) return NextResponse.json({ error: 'Invalid choice' }, { status: 400 })

    await recordChoice({
      childProfileId, sessionId, scenarioId, choiceId,
      choiceQuality: choice.quality, insightStarEarned: outcome.insightStarAwarded,
      patternLabel: outcome.patternLabel,
    })
    await saveSessionStep(sessionId, 'outcome', { selectedChoiceId: choiceId })

    if (outcome.insightStarAwarded) {
      await awardInsightStar({
        childProfileId, sessionId, scenarioId, choiceId,
        label: scenario.reflection.insightLabel, isDouble: !!scenario.doubleInsightStar,
      })
    }

    const progress = await getChildProgressFromDb(childProfileId)
    if (progress) {
      const negUpdate = updateNegativeChoiceCounter(progress, scenario, choice.quality)
      await updateChildProgress(childProfileId, { ...negUpdate })
      const updated = { ...progress, ...negUpdate }
      const safe = checkSafeSpace(updated, scenario)
      if (safe.shouldTrigger && safe.reason) {
        await logSafeSpaceCheck({ childProfileId, sessionId, triggerReason: safe.reason })
        await saveSessionStep(sessionId, 'outcome', { safeSpaceCheckTriggered: true })
        return NextResponse.json({ outcome, safeSpaceTriggered: true })
      }
    }
    return NextResponse.json({ outcome, safeSpaceTriggered: false })
  }

  if (action === 'emotion-checkin') {
    const emotion = String(body.emotion ?? '')
    if (!(VALID_EMOTIONS as readonly string[]).includes(emotion)) {
      return NextResponse.json({ error: 'Invalid emotion' }, { status: 400 })
    }
    await persistEmotionCheckin({
      childProfileId, sessionId, scenarioId,
      emotion: emotion as (typeof VALID_EMOTIONS)[number],
    })
    const progress = await getChildProgressFromDb(childProfileId)
    if (progress) {
      const sadUpdate = updateSadCheckinCounter(progress, emotion)
      await updateChildProgress(childProfileId, { ...sadUpdate })
    }
    await saveSessionStep(sessionId, 'replay-prompt')
    return NextResponse.json({ ok: true })
  }

  if (action === 'complete') {
    await saveSessionStep(sessionId, 'complete', { completedAt: new Date().toISOString() })
    const progress = await getChildProgressFromDb(childProfileId)
    if (progress && !progress.scenariosCompleted.includes(scenarioId)) {
      await updateChildProgress(childProfileId, {
        scenariosCompleted: [...progress.scenariosCompleted, scenarioId],
        lastScenarioId: scenarioId, lastStep: 'complete',
      })
    }
    return NextResponse.json({ ok: true })
  }

  // save-step
  const step = String(body.step ?? '')
  const investigationCluesViewed = Array.isArray(body.investigationCluesViewed)
    ? (body.investigationCluesViewed as string[])
    : undefined
  await saveSessionStep(sessionId, step as never, { investigationCluesViewed })
  return NextResponse.json({ ok: true })
}
