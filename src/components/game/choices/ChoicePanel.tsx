'use client'
import type { Scenario } from '@/types'
import { Card } from '@/components/ui/Card'
import { EmotionFace } from '@/components/ui/EmotionFace'

export function ChoicePanel({
  scenario, pauseMoment, onChoose,
}: { scenario: Scenario; pauseMoment?: boolean; onChoose: (choiceId: string) => void }) {
  return (
    <Card className="animate-step-enter space-y-4">
      {pauseMoment && (
        <p className="text-lg font-medium leading-relaxed text-[var(--color-text)]">{scenario.pauseMoment}</p>
      )}
      <div className="flex items-center gap-3">
        <EmotionFace emotion="confused" size={44} />
        <h2 className="text-xl font-bold text-[var(--color-text)]">What should LJ do?</h2>
      </div>
      <div className="space-y-3">
        {scenario.choices.map((choice) => (
          <button
            key={choice.id}
            onClick={() => onChoose(choice.id)}
            className="touch-target w-full rounded-[var(--radius-soft)] border-2 border-black/5 bg-[var(--color-cream)] p-4 text-left text-[var(--color-text)] transition-all hover:border-[var(--color-coral)] hover:shadow-[var(--shadow-soft)]"
          >
            {choice.text}
          </button>
        ))}
      </div>
    </Card>
  )
}
