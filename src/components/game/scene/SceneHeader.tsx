import type { Scenario } from '@/types'
import { InsightStarCounter } from '@/components/ui/InsightStar'

const ENV_LABEL = { classroom: 'Classroom', lunchroom: 'Lunchroom', playground: 'Playground' }

export function SceneHeader({ scenario, starsTotal }: { scenario: Scenario; starsTotal: number }) {
  return (
    <header className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-[var(--color-text-soft)]">
          Level {scenario.level} · {ENV_LABEL[scenario.environment]}
        </p>
        <h1 className="text-2xl font-bold text-[var(--color-text)]">{scenario.title}</h1>
      </div>
      <InsightStarCounter count={starsTotal} />
    </header>
  )
}
