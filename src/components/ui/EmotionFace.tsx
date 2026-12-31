'use client'
import type { LJEmotion } from '@/types'
import Image from 'next/image'

const EMOTION_COLOR: Record<LJEmotion, string> = {
  happy: 'var(--emotion-happy)', nervous: 'var(--emotion-nervous)', confused: 'var(--emotion-confused)',
  sad: 'var(--emotion-sad)', frustrated: 'var(--emotion-frustrated)', confident: 'var(--emotion-confident)',
}

/** LJ's waist-up emotion sprites */
const LJ_EMOTION_SRC: Record<LJEmotion, string> = {
  happy: '/images/characters/lj/lj-happy-waist.png',
  nervous: '/images/characters/lj/lj-nervous-waist.png',
  confused: '/images/characters/lj/lj-confused-waist.png',
  sad: '/images/characters/lj/lj-sad-waist.png',
  frustrated: '/images/characters/lj/lj-frustrated-waist.png',
  confident: '/images/characters/lj/lj-confident-waist.png',
}

export function EmotionFace({ emotion, size = 48, selected = false }: { emotion: LJEmotion; size?: number; selected?: boolean }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full overflow-hidden transition-all ${selected ? 'ring-4 scale-110' : ''}`}
      style={{
        width: size, height: size,
        backgroundColor: EMOTION_COLOR[emotion],
        ['--tw-ring-color' as string]: EMOTION_COLOR[emotion],
      }}
      role="img"
      aria-label={emotion}
    >
      <Image
        src={LJ_EMOTION_SRC[emotion]}
        alt={`LJ feeling ${emotion}`}
        width={size}
        height={size}
        className="object-cover object-top"
      />
    </span>
  )
}

export function EmotionCheckinPicker({
  options, selected, onSelect,
}: { options: LJEmotion[]; selected?: LJEmotion; onSelect: (e: LJEmotion) => void }) {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      {options.map((emotion) => (
        <button
          key={emotion}
          onClick={() => onSelect(emotion)}
          className="touch-target flex flex-col items-center gap-1"
          aria-pressed={selected === emotion}
        >
          <EmotionFace emotion={emotion} selected={selected === emotion} />
          <span className="text-sm capitalize text-[var(--color-text-soft)]">{emotion}</span>
        </button>
      ))}
    </div>
  )
}
