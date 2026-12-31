import type { DashboardEmotion } from '@/lib/dashboard/queries'
import { Card } from '@/components/ui/Card'
import { EmotionFace } from '@/components/ui/EmotionFace'

export function EmotionalPatternView({ emotions }: { emotions: DashboardEmotion[] }) {
  if (emotions.length === 0) return null
  const counts = emotions.reduce<Record<string, number>>((acc, e) => {
    acc[e.emotion] = (acc[e.emotion] ?? 0) + 1
    return acc
  }, {})
  return (
    <Card className="space-y-3">
      <h2 className="text-lg font-bold text-[var(--color-text)]">How LJ has been feeling</h2>
      <p className="text-sm text-[var(--color-text-soft)]">
        Emotion check-ins are always about LJ — a gentle way for your explorer to name feelings.
      </p>
      <div className="flex flex-wrap gap-4">
        {Object.entries(counts).map(([emotion, count]) => (
          <div key={emotion} className="flex flex-col items-center gap-1">
            <EmotionFace emotion={emotion as never} size={40} />
            <span className="text-xs capitalize text-[var(--color-text-soft)]">{emotion}</span>
            <span className="text-sm font-bold text-[var(--color-text)]">{count}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}
