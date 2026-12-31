export function ProgressBar({ current, total, label }: { current: number; total: number; label?: string }) {
  const pct = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0
  return (
    <div className="w-full">
      {label && <div className="mb-1 text-sm text-[var(--color-text-soft)]">{label}</div>}
      <div className="h-3 w-full overflow-hidden rounded-[var(--radius-pill)] bg-black/10">
        <div className="h-full rounded-[var(--radius-pill)] bg-[var(--color-sage)] transition-all duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
