import { CharacterCollection } from '@/components/game/characters/CharacterProfileCard'
import { getPlayableCharacters } from '@/data/characters'
import { BackButton } from '@/components/ui/BackButton'

export default function HallOfInsightPage() {
  return (
    <div className="space-y-6">
      <BackButton href="/play" label="Back to LJ" />
      <h1 className="text-2xl font-bold text-[var(--color-text)]">Hall of Insight</h1>
      <p className="text-[var(--color-text-soft)]">Everyone LJ has met along the way.</p>
      <CharacterCollection characters={getPlayableCharacters()} />
    </div>
  )
}
