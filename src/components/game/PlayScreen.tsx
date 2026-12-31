'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import type { Scenario, LJEmotion } from '@/types'
import { useGameSession } from '@/hooks/useGameSession'
import { getOutcomeForChoice, getNextScenario } from '@/data/scenarios'
import { SceneHeader } from './scene/SceneHeader'
import { SceneSetup } from './scene/SceneSetup'
import { PauseMoment } from './scene/PauseMoment'
import { InvestigationMode } from './investigation/InvestigationMode'
import { ChoicePanel } from './choices/ChoicePanel'
import { OutcomeDisplay } from './outcome/OutcomeDisplay'
import { ReflectionCard } from './reflection/ReflectionCard'
import { ReplayPrompt } from './reflection/ReplayPrompt'
import { EmotionCheckinStep } from './scene/EmotionCheckinStep'
import { SafeSpaceMessage } from './scene/SafeSpaceMessage'

interface PlayScreenProps {
  scenario: Scenario
  starsTotal: number
  /** When present, all progress persists to this child's profile via the API. */
  childProfileId?: string
}

/**
 * Orchestrates the full game loop.
 * Persistence is fire-and-forget: a network failure never blocks play —
 * the child's experience always comes first, the save catches up.
 */
export function PlayScreen({ scenario, starsTotal, childProfileId }: PlayScreenProps) {
  const router = useRouter()
  const game = useGameSession(scenario)
  const [stars, setStars] = useState(starsTotal)
  const [starAwardedThisRun, setStarAwardedThisRun] = useState(false)
  const [showSafeSpace, setShowSafeSpace] = useState(false)
  const sessionIdRef = useRef<string | null>(null)
  const { state } = game

  const selectedOutcome = state.selectedChoiceId
    ? getOutcomeForChoice(scenario, state.selectedChoiceId)
    : undefined

  // --- Persistence (fire-and-forget; play never blocks on the network) ---

  const persist = useCallback(
    (body: Record<string, unknown>) => {
      if (!childProfileId || !sessionIdRef.current) return Promise.resolve(null)
      return fetch('/api/scenarios/action', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          childProfileId,
          sessionId: sessionIdRef.current,
          scenarioId: scenario.id,
          ...body,
        }),
      })
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null)
    },
    [childProfileId, scenario.id]
  )

  useEffect(() => {
    if (!childProfileId) return
    let cancelled = false
    fetch('/api/scenarios/start', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ childProfileId, scenarioId: scenario.id }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!cancelled && data?.sessionId) sessionIdRef.current = data.sessionId
      })
      .catch(() => null)
    return () => {
      cancelled = true
    }
  }, [childProfileId, scenario.id])

  // --- Handlers ---

  function handleChoose(choiceId: string) {
    const outcome = getOutcomeForChoice(scenario, choiceId)
    if (outcome?.insightStarAwarded && !starAwardedThisRun) {
      setStars((s) => s + (scenario.doubleInsightStar ? 2 : 1))
      setStarAwardedThisRun(true)
    }
    game.choose(choiceId)
    persist({ action: 'choice', choiceId }).then((data) => {
      if (data?.safeSpaceTriggered) setShowSafeSpace(true)
    })
  }

  function handleEmotion(emotion: LJEmotion) {
    game.recordEmotion(emotion)
    void persist({ action: 'emotion-checkin', emotion })
  }

  function handleReplay() {
    setStarAwardedThisRun(false)
    game.replayVoluntary()
  }

  function finishAndGo(path: string) {
    game.complete()
    void persist({ action: 'complete' })
    router.push(path)
  }

  function goNext() {
    const next = getNextScenario(scenario.number)
    const childParam = childProfileId ? `&child=${childProfileId}` : ''
    finishAndGo(next ? `/play?scenario=${next.id}${childParam}` : '/play/select')
  }

  return (
    <div className="space-y-6">
      <SceneHeader scenario={scenario} starsTotal={stars} />

      {state.currentStep === 'scene-intro' && (
        <SceneSetup scenario={scenario} onContinue={game.fromSceneIntro} />
      )}

      {state.currentStep === 'pause-moment' && (
        <PauseMoment scenario={scenario} onContinue={game.fromPauseMoment} />
      )}

      {state.currentStep === 'investigation' && (
        <InvestigationMode
          scenario={scenario}
          viewedClues={state.investigationCluesViewed}
          onViewClue={game.viewClue}
          onContinue={game.fromInvestigation}
        />
      )}

      {state.currentStep === 'decision' && (
        <ChoicePanel scenario={scenario} onChoose={handleChoose} />
      )}

      {state.currentStep === 'outcome' && selectedOutcome && !showSafeSpace && (
        <OutcomeDisplay scenario={scenario} outcome={selectedOutcome} onContinue={game.fromOutcome} />
      )}

      {state.currentStep === 'outcome' && showSafeSpace && (
        <SafeSpaceMessage onContinue={() => setShowSafeSpace(false)} />
      )}

      {state.currentStep === 'reflection' && (
        <ReflectionCard scenario={scenario} onContinue={game.fromReflection} />
      )}

      {state.currentStep === 'emotion-checkin' && (
        <EmotionCheckinStep scenario={scenario} onSubmit={handleEmotion} />
      )}

      {state.currentStep === 'replay-prompt' && (
        <ReplayPrompt
          onReplay={handleReplay}
          onNext={goNext}
          onSelect={() => finishAndGo('/play/select')}
        />
      )}
    </div>
  )
}
