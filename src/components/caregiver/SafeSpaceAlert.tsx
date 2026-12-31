import type { DashboardSafeSpaceEntry } from '@/lib/dashboard/queries'
import { Card } from '@/components/ui/Card'

const REASON_LABEL: Record<string, string> = {
  consecutive_negative_choices: 'A few tougher choices in a row',
  bully_scenario_replays: 'Replayed some bullying scenarios',
  sad_checkins_pattern: 'A pattern of lower-mood check-ins',
}

export function SafeSpaceAlert({ entries }: { entries: DashboardSafeSpaceEntry[] }) {
  if (entries.length === 0) return null
  return (
    <Card className="space-y-3 border-2 border-[var(--color-sky)]">
      <div className="flex items-center gap-2">
        <span className="text-xl" aria-hidden="true">🌟</span>
        <h2 className="text-lg font-bold text-[var(--color-text)]">Gentle heads-up</h2>
      </div>
      <p className="text-sm text-[var(--color-text-soft)]">
        These moments triggered a warm in-game check-in for your explorer. They may be worth a gentle conversation.
        This is informational — not a diagnosis.
      </p>
      <ul className="space-y-1">
        {entries.map((e, i) => (
          <li key={i} className="text-[var(--color-text)]">
            • {REASON_LABEL[e.triggerReason] ?? e.triggerReason}{' '}
            <span className="text-sm text-[var(--color-text-soft)]">
              ({new Date(e.triggeredAt).toLocaleDateString()})
            </span>
          </li>
        ))}
      </ul>
    </Card>
  )
}
