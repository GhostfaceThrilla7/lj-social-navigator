import type { Scenario } from '@/types'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { InsightStar } from '@/components/ui/InsightStar'

export function ReflectionCard({ scenario, onContinue }: { scenario: Scenario; onContinue: () => void }) {
  return (
    <Card className="animate-step-enter space-y-4 border-2 border-[var(--color-sage)]">
      <div className="flex items-center gap-2">
        <InsightStar size={28} glow />
        <h2 className="text-xl font-bold text-[var(--color-text)]">{scenario.reflection.insightLabel}</h2>
      </div>
      <p className="text-lg leading-relaxed text-[var(--color-text)]">{scenario.reflection.text}</p>
      <div className="flex justify-end">
        <Button onClick={onContinue}>Continue</Button>
      </div>
    </Card>
  )
}
