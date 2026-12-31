'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { InsightStar } from '@/components/ui/InsightStar'
import { getCharacterById } from '@/data/characters'

const STEPS = [
  { title: 'Meet LJ', body: "This is LJ. You'll help LJ make choices in everyday moments — at school, at lunch, on the playground." },
  { title: 'Insight Stars', body: 'When you help LJ handle a moment well, you earn an Insight Star. Collect them to unlock new adventures!' },
  { title: 'No wrong feelings', body: "Sometimes we'll ask how LJ is feeling. There are no wrong answers — feelings are just feelings." },
  { title: 'Take your time', body: "You can look closely at each scene before deciding, or jump right in. It's always up to you." },
]

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const kelly = getCharacterById('kelly')
  const isLast = step === STEPS.length - 1

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center">
      <Card className="w-full max-w-md space-y-5 text-center">
        <div className="flex justify-center"><InsightStar size={48} glow /></div>
        <h1 className="text-2xl font-bold text-[var(--color-text)]">{STEPS[step].title}</h1>
        <p className="text-[var(--color-text-soft)]">{STEPS[step].body}</p>
        {step === 0 && kelly && (
          <p className="text-sm text-[var(--color-text-soft)]">
            LJ&apos;s first friend might just be {kelly.name} — you&apos;ll see.
          </p>
        )}
        <div className="flex justify-center gap-2">
          {STEPS.map((_, i) => (
            <span key={i} className={`h-2 w-2 rounded-full ${i === step ? 'bg-[var(--color-coral)]' : 'bg-black/15'}`} />
          ))}
        </div>
        <Button onClick={() => (isLast ? router.push('/play') : setStep(step + 1))}>
          {isLast ? "Let's Go!" : 'Next'}
        </Button>
      </Card>
    </div>
  )
}
