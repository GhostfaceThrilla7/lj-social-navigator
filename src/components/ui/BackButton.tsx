'use client'
import { useRouter } from 'next/navigation'

export function BackButton({ href, label = 'Back' }: { href?: string; label?: string }) {
  const router = useRouter()
  return (
    <button
      onClick={() => (href ? router.push(href) : router.back())}
      className="touch-target inline-flex items-center gap-1 text-[var(--color-text-soft)] hover:text-[var(--color-text)]"
    >
      <span aria-hidden="true">←</span> {label}
    </button>
  )
}
