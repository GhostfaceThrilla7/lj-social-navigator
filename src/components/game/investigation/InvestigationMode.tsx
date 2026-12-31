'use client'
import { useState } from 'react'
import type { Scenario } from '@/types'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

export function InvestigationMode({
  scenario, viewedClues, onViewClue, onContinue,
}: {
  scenario: Scenario
  viewedClues: string[]
  onViewClue: (clueId: string) => void
  onContinue: () => void
}) {
  const [openClue, setOpenClue] = useState<string | null>(null)

  return (
    <Card className="animate-step-enter space-y-4">
      <div>
        <h2 className="text-xl font-bold text-[var(--color-text)]">Take a closer look</h2>
        <p className="text-sm text-[var(--color-text-soft)]">
          Tap anything you want to notice. Or skip ahead whenever you&apos;re ready — it&apos;s up to you.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {scenario.investigationClues.map((clue) => {
          const isOpen = openClue === clue.id
          const isViewed = viewedClues.includes(clue.id)
          return (
            <button
              key={clue.id}
              onClick={() => { setOpenClue(isOpen ? null : clue.id); onViewClue(clue.id) }}
              aria-expanded={isOpen}
              className={`touch-target rounded-[var(--radius-soft)] border-2 p-4 text-left transition-all hover:border-[var(--color-sky)] ${
                isViewed ? 'border-[var(--color-sage)] bg-[var(--color-warm-white)]' : 'border-black/5 bg-[var(--color-cream)]'
              }`}
            >
              <p className="flex items-center justify-between font-semibold text-[var(--color-text)]">
                {clue.description}
                {isViewed && <span aria-label="viewed" className="text-[var(--color-sage)]">✓</span>}
              </p>
              {isOpen && <p className="mt-2 text-sm text-[var(--color-text-soft)]">{clue.hint}</p>}
            </button>
          )
        })}
      </div>

      <div className="flex justify-end">
        <Button onClick={onContinue}>I&apos;m ready to decide</Button>
      </div>
    </Card>
  )
}
