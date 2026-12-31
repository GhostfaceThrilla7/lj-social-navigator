// =============================================================================
// Scenario Registry — all 20 scenarios, lookup functions
// =============================================================================
import type { Scenario, ScenarioLevel } from '@/types'
import { scenario01 } from './scenario-01'
import { scenario02 } from './scenario-02'
import { scenario03 } from './scenario-03'
import { scenario04 } from './scenario-04'
import { scenario05 } from './scenario-05'
import { scenario06 } from './scenario-06'
import { scenario07 } from './scenario-07'
import { scenario08 } from './scenario-08'
import { scenario09 } from './scenario-09'
import { scenario10 } from './scenario-10'
import { scenario11 } from './scenario-11'
import { scenario12 } from './scenario-12'
import { scenario13 } from './scenario-13'
import { scenario14 } from './scenario-14'
import { scenario15 } from './scenario-15'
import { scenario16 } from './scenario-16'
import { scenario17 } from './scenario-17'
import { scenario18 } from './scenario-18'
import { scenario19 } from './scenario-19'
import { scenario20 } from './scenario-20'

export const ALL_SCENARIOS: Scenario[] = [
  scenario01, scenario02, scenario03, scenario04, scenario05,
  scenario06, scenario07, scenario08, scenario09, scenario10,
  scenario11, scenario12, scenario13, scenario14, scenario15,
  scenario16, scenario17, scenario18, scenario19, scenario20,
]

const byId = new Map<string, Scenario>(ALL_SCENARIOS.map((s) => [s.id, s]))
const byNumber = new Map<number, Scenario>(ALL_SCENARIOS.map((s) => [s.number, s]))

export function getScenarioById(id: string): Scenario | undefined { return byId.get(id) }
export function getScenarioByNumber(n: number): Scenario | undefined { return byNumber.get(n) }
export function getScenariosByLevel(level: ScenarioLevel): Scenario[] {
  return ALL_SCENARIOS.filter((s) => s.level === level)
}
export function getNextScenario(currentNumber: number): Scenario | undefined { return byNumber.get(currentNumber + 1) }
export function getAllScenarioIds(): string[] { return ALL_SCENARIOS.map((s) => s.id) }
export function isValidScenarioId(id: string): boolean { return byId.has(id) }
export function getOutcomeForChoice(scenario: Scenario, choiceId: string) {
  const choice = scenario.choices.find((c) => c.id === choiceId)
  if (!choice) return undefined
  return scenario.outcomes.find((o) => o.id === choice.outcomeId)
}
export function getChoiceById(scenario: Scenario, choiceId: string) {
  return scenario.choices.find((c) => c.id === choiceId)
}
export function scenarioHasEmotionCheckin(scenario: Scenario): boolean {
  return !!scenario.emotionCheckin
}
