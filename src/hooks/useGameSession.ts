'use client'
import { useState, useCallback } from 'react'
import type { GameState, Scenario, LJEmotion } from '@/types'
import {
  createInitialGameState, advanceFromSceneIntro, advanceFromPauseMoment,
  advanceFromInvestigation, viewInvestigationClue, makeChoice, advanceFromOutcome,
  advanceFromReflection, recordEmotionCheckin, completeScenario,
  resetForImmediateReplay, resetForVoluntaryReplay, type TransitionResult,
} from '@/lib/game-engine/state-machine'

/**
 * Wraps the pure state machine in React state.
 * All transitions use functional updates, so rapid interactions can never
 * operate on a stale snapshot of the game state.
 */
export function useGameSession(scenario: Scenario, initial?: Partial<GameState>) {
  const [state, setState] = useState<GameState>(() => ({
    ...createInitialGameState(scenario.id),
    ...initial,
  }))

  const apply = useCallback((transition: (prev: GameState) => TransitionResult) => {
    setState((prev) => {
      const result = transition(prev)
      if (result.ok) return result.state
      console.warn('Transition blocked:', result.error)
      return prev
    })
  }, [])

  return {
    state,
    fromSceneIntro: () => apply(advanceFromSceneIntro),
    fromPauseMoment: () => apply(advanceFromPauseMoment),
    fromInvestigation: () => apply(advanceFromInvestigation),
    viewClue: (clueId: string) => apply((prev) => viewInvestigationClue(prev, clueId)),
    choose: (choiceId: string) => apply((prev) => makeChoice(prev, scenario, choiceId)),
    fromOutcome: () => apply(advanceFromOutcome),
    fromReflection: () => apply((prev) => advanceFromReflection(prev, scenario)),
    recordEmotion: (emotion: LJEmotion) => apply((prev) => recordEmotionCheckin(prev, emotion)),
    complete: () => apply(completeScenario),
    replayImmediate: () => apply(resetForImmediateReplay),
    replayVoluntary: () => apply(resetForVoluntaryReplay),
  }
}
