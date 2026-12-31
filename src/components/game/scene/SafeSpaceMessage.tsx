import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { SAFE_SPACE_NARRATOR_PROMPT } from '@/lib/safe-space'

export function SafeSpaceMessage({ onContinue }: { onContinue: () => void }) {
  return (
    <Card className="animate-gentle-fade space-y-4 border-2 border-[var(--color-sky)]">
      <div className="flex items-start gap-3">
        <span className="text-2xl" aria-hidden="true">🌟</span>
        <p className="text-lg leading-relaxed text-[var(--color-text)]">{SAFE_SPACE_NARRATOR_PROMPT}</p>
      </div>
      <div className="flex justify-end">
        <Button variant="secondary" onClick={onContinue}>Okay</Button>
      </div>
    </Card>
  )
}
