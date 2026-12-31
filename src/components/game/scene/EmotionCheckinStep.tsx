'use client'
import { useState } from 'react'
import type { Scenario, LJEmotion } from '@/types'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { EmotionCheckinPicker } from '@/components/ui/EmotionFace'

export function EmotionCheckinStep({
  scenario, onSubmit,
}: { scenario: Scenario; onSubmit: (emotion: LJEmotion) => void }) {
  const [selected, setSelected] = useState<LJEmotion | undefined>()
  if (!scenario.emotionCheckin) return null
  return (
    <Card className="animate-step-enter space-y-5 text-center">
      <h2 className="text-xl font-bold text-[var(--color-text)]">{scenario.emotionCheckin.prompt}</h2>
      <p className="text-sm text-[var(--color-text-soft)]">There&apos;s no wrong answer here.</p>
      <EmotionCheckinPicker options={scenario.emotionCheckin.options} selected={selected} onSelect={setSelected} />
      <div className="flex justify-center">
        <Button disabled={!selected} onClick={() => selected && onSubmit(selected)}>Continue</Button>
      </div>
    </Card>
  )
}
