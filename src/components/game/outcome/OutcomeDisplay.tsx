'use client'
import type { Scenario, Outcome } from '@/types'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { EmotionFace } from '@/components/ui/EmotionFace'
import { InsightStar } from '@/components/ui/InsightStar'

export function OutcomeDisplay({
  scenario, outcome, onContinue,
}: { scenario: Scenario; outcome: Outcome; onContinue: () => void }) {
  return (
    <Card className="animate-step-enter space-y-4">
      <div className="flex items-start gap-3">
        <EmotionFace emotion={outcome.ljEmotion} size={56} />
        <p className="flex-1 text-lg leading-relaxed text-[var(--color-text)]">{outcome.narratorText}</p>
      </div>

      {outcome.insightStarAwarded && (
        <div role="status" className="flex items-center gap-2 rounded-[var(--radius-soft)] bg-[var(--color-star-glow)]/30 p-3">
          <InsightStar size={32} glow animate />
          <span className="font-semibold text-[var(--color-text)]">
            Insight Star earned{scenario.doubleInsightStar ? ' ×2!' : '!'}
          </span>
        </div>
      )}

      {outcome.patternLabel && (
        <div className="rounded-[var(--radius-soft)] border-2 border-[var(--color-lavender)] p-3">
          <p className="text-sm font-medium text-[var(--color-text-soft)]">Pattern spotted</p>
          <p className="font-bold text-[var(--color-text)]">{outcome.patternLabel}</p>
        </div>
      )}

      <div className="flex justify-end">
        <Button onClick={onContinue}>Continue</Button>
      </div>
    </Card>
  )
}
