'use client'
interface InsightStarProps { size?: number; glow?: boolean; animate?: boolean; label?: string }

export function InsightStar({ size = 32, glow = false, animate = false, label }: InsightStarProps) {
  return (
    <span
      className={`inline-flex items-center justify-center ${animate ? 'animate-star-burst' : ''}`}
      title={label}
      style={{ filter: glow ? 'drop-shadow(0 0 8px var(--color-star-glow))' : undefined }}
    >
      <svg width={size} height={size} viewBox="0 0 24 24" fill="var(--color-star)" aria-hidden="true">
        <path d="M12 2l2.9 6.3 6.9.7-5.1 4.6 1.4 6.8L12 17.8 5.9 20.4l1.4-6.8L2.2 9l6.9-.7L12 2z" />
      </svg>
    </span>
  )
}

export function InsightStarCounter({ count }: { count: number }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-warm-white)] px-4 py-2 shadow-[var(--shadow-soft)]">
      <InsightStar size={24} glow />
      <span className="text-lg font-bold text-[var(--color-text)]">{count}</span>
    </div>
  )
}
