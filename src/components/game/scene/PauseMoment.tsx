import type { Scenario } from '@/types'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

/**
 * The "pause" beat between scene setup and investigation.
 * Deliberately has NO choices — it teaches the habit of pausing before acting.
 */
export function PauseMoment({ scenario, onContinue }: { scenario: Scenario; onContinue: () => void }) {
  return (
    <Card className="animate-step-enter space-y-4">
      <p className="text-sm font-semibold uppercase tracking-wide text-[var(--color-text-soft)]">
        Pause for a moment
      </p>
      <p className="text-lg font-medium leading-relaxed text-[var(--color-text)]">
        {scenario.pauseMoment}
      </p>
      <div className="flex justify-end">
        <Button onClick={onContinue}>Take a closer look</Button>
      </div>
    </Card>
  )
}
