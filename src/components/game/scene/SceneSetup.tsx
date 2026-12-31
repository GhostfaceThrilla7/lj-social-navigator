import type { Scenario } from '@/types'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { getCharacterById } from '@/data/characters'
import { CharacterAvatar } from '@/components/game/characters/CharacterAvatar'
import Image from 'next/image'

const ENV_BG: Record<string, string> = {
  classroom: '/images/scenes/classroom.png',
  lunchroom: '/images/scenes/lunchroom.png',
  playground: '/images/scenes/playground.png',
}

export function SceneSetup({ scenario, onContinue }: { scenario: Scenario; onContinue: () => void }) {
  const bgSrc = ENV_BG[scenario.environment]
  // Show the main characters in this scenario
  const displayCharacters = scenario.characters
    .slice(0, 4)
    .map((id) => getCharacterById(id))
    .filter(Boolean)

  return (
    <Card className="animate-step-enter space-y-4 overflow-hidden">
      {/* Scene background */}
      {bgSrc && (
        <div className="relative -mx-4 -mt-4 h-40 overflow-hidden rounded-t-[var(--radius-soft)]">
          <Image
            src={bgSrc}
            alt={scenario.environment}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white/80 to-transparent" />
        </div>
      )}

      {/* Characters in scene */}
      {displayCharacters.length > 0 && (
        <div className="flex justify-center gap-3 -mt-8 relative z-10">
          {displayCharacters.map((c) => c && (
            <div key={c.id} className="flex flex-col items-center">
              <CharacterAvatar character={c} emotion="happy" size="md" />
              <span className="text-xs font-medium text-[var(--color-text-soft)] mt-1">{c.name}</span>
            </div>
          ))}
        </div>
      )}

      <p className="text-lg leading-relaxed text-[var(--color-text)]">{scenario.sceneSetup}</p>
      <div className="flex justify-end">
        <Button onClick={onContinue}>Continue</Button>
      </div>
    </Card>
  )
}
