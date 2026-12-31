// =============================================================================
// Game State Machine — pure functions, no side effects, no database calls
// =============================================================================
import type { GameState, GameLoopStep, Scenario, LJEmotion } from '@/types'
import { getOutcomeForChoice, scenarioHasEmotionCheckin } from '@/data/scenarios'

export function createInitialGameState(scenarioId: string): GameState {
  return {
    scenarioId,
    currentStep: 'scene-intro',
    selectedChoiceId: undefined,
    investigationCluesViewed: [],
    emotionCheckinResponse: undefined,
    startedAt: new Date().toISOString(),
    completedAt: undefined,
  }
}

export type TransitionResult =
  | { ok: true; state: GameState }
  | { ok: false; error: string }

export function advanceFromSceneIntro(state: GameState): TransitionResult {
  if (state.currentStep !== 'scene-intro')
    return { ok: false, error: `Cannot advance from scene-intro: at ${state.currentStep}` }
  return { ok: true, state: { ...state, currentStep: 'pause-moment' } }
}

export function advanceFromPauseMoment(state: GameState): TransitionResult {
  if (state.currentStep !== 'pause-moment')
    return { ok: false, error: `Cannot advance from pause-moment: at ${state.currentStep}` }
  return { ok: true, state: { ...state, currentStep: 'investigation' } }
}

export function viewInvestigationClue(state: GameState, clueId: string): TransitionResult {
  if (state.currentStep !== 'investigation')
    return { ok: false, error: 'Cannot view clues outside of investigation step' }
  if (state.investigationCluesViewed.includes(clueId)) return { ok: true, state }
  return {
    ok: true,
    state: { ...state, investigationCluesViewed: [...state.investigationCluesViewed, clueId] },
  }
}

export function advanceFromInvestigation(state: GameState): TransitionResult {
  if (state.currentStep !== 'investigation')
    return { ok: false, error: `Cannot advance from investigation: at ${state.currentStep}` }
  return { ok: true, state: { ...state, currentStep: 'decision' } }
}

export function makeChoice(state: GameState, scenario: Scenario, choiceId: string): TransitionResult {
  if (state.currentStep !== 'decision')
    return { ok: false, error: `Cannot make a choice: at ${state.currentStep}` }
  if (!scenario.choices.map((c) => c.id).includes(choiceId))
    return { ok: false, error: `Invalid choice id: ${choiceId}` }
  const outcome = getOutcomeForChoice(scenario, choiceId)
  if (!outcome) return { ok: false, error: `No outcome found for choice: ${choiceId}` }
  return { ok: true, state: { ...state, currentStep: 'outcome', selectedChoiceId: choiceId } }
}

export function advanceFromOutcome(state: GameState): TransitionResult {
  if (state.currentStep !== 'outcome')
    return { ok: false, error: `Cannot advance from outcome: at ${state.currentStep}` }
  return { ok: true, state: { ...state, currentStep: 'reflection' } }
}

export function advanceFromReflection(state: GameState, scenario: Scenario): TransitionResult {
  if (state.currentStep !== 'reflection')
    return { ok: false, error: `Cannot advance from reflection: at ${state.currentStep}` }
  const nextStep: GameLoopStep = scenarioHasEmotionCheckin(scenario) ? 'emotion-checkin' : 'replay-prompt'
  return { ok: true, state: { ...state, currentStep: nextStep } }
}

export function recordEmotionCheckin(state: GameState, emotion: LJEmotion): TransitionResult {
  if (state.currentStep !== 'emotion-checkin')
    return { ok: false, error: `Cannot record emotion check-in: at ${state.currentStep}` }
  return { ok: true, state: { ...state, currentStep: 'replay-prompt', emotionCheckinResponse: emotion } }
}

export function completeScenario(state: GameState): TransitionResult {
  if (state.currentStep !== 'replay-prompt')
    return { ok: false, error: `Cannot complete: at ${state.currentStep}` }
  return { ok: true, state: { ...state, currentStep: 'complete', completedAt: new Date().toISOString() } }
}

export function resetForImmediateReplay(state: GameState): TransitionResult {
  return {
    ok: true,
    state: {
      ...state,
      currentStep: 'decision',
      selectedChoiceId: undefined,
      emotionCheckinResponse: undefined,
      completedAt: undefined,
    },
  }
}

export function resetForVoluntaryReplay(state: GameState): TransitionResult {
  return { ok: true, state: createInitialGameState(state.scenarioId) }
}

export function isScenarioComplete(state: GameState): boolean {
  return state.currentStep === 'complete'
}

export function getCurrentOutcome(state: GameState, scenario: Scenario) {
  if (!state.selectedChoiceId) return undefined
  return getOutcomeForChoice(scenario, state.selectedChoiceId)
}

export function getCurrentChoice(state: GameState, scenario: Scenario) {
  if (!state.selectedChoiceId) return undefined
  return scenario.choices.find((c) => c.id === state.selectedChoiceId)
}
