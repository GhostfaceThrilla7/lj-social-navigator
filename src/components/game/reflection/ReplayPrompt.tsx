'use client'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

export function ReplayPrompt({
  onReplay, onNext, onSelect,
}: { onReplay: () => void; onNext: () => void; onSelect: () => void }) {
  return (
    <Card className="animate-step-enter space-y-4 text-center">
      <h2 className="text-xl font-bold text-[var(--color-text)]">Nice work!</h2>
      <p className="text-[var(--color-text-soft)]">Want to try this one a different way, or move on?</p>
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Button variant="secondary" onClick={onReplay}>Try Again</Button>
        <Button onClick={onNext}>Next Adventure</Button>
        <Button variant="ghost" onClick={onSelect}>Choose a Scenario</Button>
      </div>
    </Card>
  )
}
