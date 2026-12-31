'use client'

import type { Character, EmotionType } from '@/types'
import Image from 'next/image'

interface CharacterAvatarProps {
  character: Character
  emotion?: EmotionType
  variant?: 'full' | 'waist'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

const SIZE_MAP = {
  sm: { width: 48, height: 64, text: 'text-2xl' },
  md: { width: 80, height: 106, text: 'text-3xl' },
  lg: { width: 120, height: 160, text: 'text-4xl' },
  xl: { width: 200, height: 266, text: 'text-6xl' },
} as const

/**
 * Renders a character's sprite image, falling back to emoji if no images exist.
 * - variant='full': neutral full-body pose (for profile cards, scene intros)
 * - variant='waist': waist-up emotion variant (for dialogue, choices, outcomes)
 */
export function CharacterAvatar({
  character,
  emotion,
  variant = 'waist',
  size = 'md',
  className = '',
}: CharacterAvatarProps) {
  const { width, height, text } = SIZE_MAP[size]

  // Determine which image to show
  const images = character.images
  if (!images) {
    // Fallback to emoji for narrator or if images missing
    return (
      <span className={`${text} ${className}`} aria-hidden="true">
        {character.emoji}
      </span>
    )
  }

  const src =
    variant === 'full'
      ? images.neutralFull
      : images.emotions[emotion ?? 'happy']

  return (
    <Image
      src={src}
      alt={`${character.name}${emotion ? ` feeling ${emotion}` : ''}`}
      width={width}
      height={height}
      className={`object-contain ${className}`}
      priority={character.id === 'lj'}
    />
  )
}
