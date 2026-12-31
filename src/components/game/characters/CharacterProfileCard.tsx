'use client'
import type { Character } from '@/types'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { CharacterAvatar } from './CharacterAvatar'

export function CharacterProfileCard({ character, onClick }: { character: Character; onClick?: () => void }) {
  return (
    <button onClick={onClick} className={`touch-target w-full rounded-[var(--radius-soft)] border-2 p-4 text-left transition-all hover:shadow-[var(--shadow-soft)] ${character.colorScheme}`}>
      <div className="flex items-center gap-3">
        <CharacterAvatar character={character} emotion="happy" size="md" />
        <div>
          <p className="font-bold text-[var(--color-text)]">{character.name}</p>
          <p className="text-sm text-[var(--color-text-soft)]">{character.personality}</p>
        </div>
      </div>
    </button>
  )
}

export function CharacterProfileModal({
  character, onClose, embedded = false,
}: { character: Character; onClose: () => void; embedded?: boolean }) {
  const content = (
    <Card className={`space-y-4 border-2 ${character.colorScheme}`}>
      <div className="flex items-center gap-4">
        <CharacterAvatar character={character} variant="full" size="lg" />
        <div>
          <h3 className="text-xl font-bold text-[var(--color-text)]">{character.name}</h3>
          <p className="text-sm text-[var(--color-text-soft)]">{character.personality}</p>
        </div>
      </div>
      <div className="space-y-2">
        <div>
          <p className="text-xs font-semibold uppercase text-[var(--color-text-soft)]">What they teach</p>
          <p className="text-[var(--color-text)]">{character.teaches}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase text-[var(--color-text-soft)]">Note</p>
          <p className="text-[var(--color-text)]">{character.profileUnlockNote}</p>
        </div>
      </div>
      {!embedded && <div className="flex justify-end"><Button variant="ghost" onClick={onClose}>Close</Button></div>}
    </Card>
  )
  if (embedded) return content
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div className="w-full max-w-md" onClick={(e) => e.stopPropagation()}>{content}</div>
    </div>
  )
}

export function CharacterCollection({ characters }: { characters: Character[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {characters.map((c) => <CharacterProfileCard key={c.id} character={c} />)}
    </div>
  )
}
