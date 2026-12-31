'use client'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { InsightStar } from '@/components/ui/InsightStar'
import { CharacterProfileModal } from '@/components/game/characters/CharacterProfileCard'
import { getCharacterById } from '@/data/characters'
import { getMilestoneMessage } from '@/lib/game-engine/insight-stars'

export function MilestoneReveal({ starsRequired, onContinue }: { starsRequired: number; onContinue: () => void }) {
  // At 5 stars, reveal the first character card (Kelly — first friend made)
  const showCharacterCard = starsRequired === 5
  const kelly = getCharacterById('kelly')

  return (
    <Card className="animate-step-enter space-y-5 text-center">
      <div className="flex justify-center">
        <InsightStar size={64} glow animate />
      </div>
      <h2 className="text-2xl font-bold text-[var(--color-text)]">{getMilestoneMessage(starsRequired)}</h2>
      {showCharacterCard && kelly && (
        <div className="mx-auto max-w-sm">
          <CharacterProfileModal character={kelly} onClose={() => {}} embedded />
        </div>
      )}
      <Button onClick={onContinue}>Keep Going</Button>
    </Card>
  )
}
