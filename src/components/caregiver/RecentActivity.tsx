import type { DashboardSession } from '@/lib/dashboard/queries'
import { Card } from '@/components/ui/Card'
import { InsightStar } from '@/components/ui/InsightStar'

export function RecentActivity({ sessions }: { sessions: DashboardSession[] }) {
  if (sessions.length === 0) {
    return <Card><p className="text-[var(--color-text-soft)]">No activity yet. Adventures will show up here.</p></Card>
  }
  return (
    <Card className="space-y-3">
      <h2 className="text-lg font-bold text-[var(--color-text)]">Recent Activity</h2>
      <ul className="space-y-2">
        {sessions.map((s, i) => (
          <li key={i} className="flex items-center justify-between rounded-[var(--radius-soft)] bg-[var(--color-cream)] p-3">
            <div>
              <p className="font-medium text-[var(--color-text)]">{new Date(s.sessionDate).toLocaleDateString()}</p>
              <p className="text-sm text-[var(--color-text-soft)]">{s.scenariosPlayed.length} scenario(s) played</p>
            </div>
            <div className="flex items-center gap-1">
              <InsightStar size={20} />
              <span className="font-bold">{s.insightStarsEarned}</span>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  )
}
